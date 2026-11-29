// Gemischter Test: Einrichtung → Durchführung ohne Feedback → Auswertung
import { TOPICS, AREAS } from '../../content/index.js';
import { store } from '../store.js';
import { setHtml, esc, bar, pct, shuffle } from '../ui.js';
import { renderItem } from '../items.js';

const cfg = { topics: null, count: 10, minutes: 15, level: null, types: { q: true, gen: true } };
let timer = null;

export function testView(el) {
  clearInterval(timer);
  if (!cfg.topics) cfg.topics = new Set(TOPICS.map((t) => t.id));
  const lvl = cfg.level ?? store.level();
  setHtml(el, `
    <h1>Gemischter Test</h1>
    <p class="muted">Während des Tests gibt es kein Feedback. Am Ende bekommst du Punktzahl, Lösungen und Empfehlungen.</p>
    <div class="card">
      <h2>Themen</h2>
      <div class="row" style="margin-bottom:8px"><button class="btn small all">Alle</button><button class="btn small none">Keine</button></div>
      ${AREAS.map((a) => {
        const ts = TOPICS.filter((t) => t.area === a.id);
        if (!ts.length) return '';
        const allOn = ts.every((t) => cfg.topics.has(t.id));
        return `<details ${allOn ? '' : 'open'} style="margin:6px 0">
          <summary class="check"><input type="checkbox" data-area="${a.id}" ${allOn ? 'checked' : ''}> <b>${a.icon} ${esc(a.title)}</b></summary>
          <div style="padding-left:28px">${ts.map((t) => `<label class="check"><input type="checkbox" data-topic="${t.id}" ${cfg.topics.has(t.id) ? 'checked' : ''}> ${esc(t.title)} <span class="tag">Kl. ${t.grade}</span></label>`).join('')}</div>
        </details>`;
      }).join('')}
    </div>
    <div class="card">
      <div class="grid three">
        <div class="field"><label for="t-count">Anzahl Aufgaben</label>
          <select id="t-count">${[5, 10, 15, 20, 30].map((n) => `<option ${n === cfg.count ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="field"><label for="t-min">Zeitlimit</label>
          <select id="t-min">${[[0, 'ohne'], [5, '5 min'], [10, '10 min'], [15, '15 min'], [20, '20 min'], [30, '30 min'], [45, '45 min'], [60, '60 min']]
            .map(([v, l]) => `<option value="${v}" ${v === cfg.minutes ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label for="t-lvl">Niveau bis</label>
          <select id="t-lvl">${[1, 2, 3].map((v) => `<option value="${v}" ${v === lvl ? 'selected' : ''}>Stufe ${v}</option>`).join('')}</select></div>
      </div>
      <label class="check"><input type="checkbox" id="t-q" ${cfg.types.q ? 'checked' : ''}> Verständnisfragen</label>
      <label class="check"><input type="checkbox" id="t-gen" ${cfg.types.gen ? 'checked' : ''}> Rechenaufgaben</label>
      <div class="spacer"></div>
      <button class="btn primary block start">Test starten</button>
      <p class="small muted info" style="margin-top:8px"></p>
    </div>`);

  const info = el.querySelector('.info');
  const pool = () => {
    const l = Number(el.querySelector('#t-lvl').value);
    return TOPICS.filter((t) => cfg.topics.has(t.id)).flatMap((t) => t.items)
      .filter((it) => it.type !== 'card' && cfg.types[it.type] && it.l <= l);
  };
  const upd = () => { info.textContent = `${pool().length} passende Elemente verfügbar`; };
  upd();
  el.addEventListener('change', (e) => {
    const x = e.target;
    if (x.dataset.topic) x.checked ? cfg.topics.add(x.dataset.topic) : cfg.topics.delete(x.dataset.topic);
    if (x.dataset.area) {
      TOPICS.filter((t) => t.area === x.dataset.area).forEach((t) => (x.checked ? cfg.topics.add(t.id) : cfg.topics.delete(t.id)));
      x.closest('details').querySelectorAll('[data-topic]').forEach((c) => (c.checked = x.checked));
    }
    if (x.id === 't-q') cfg.types.q = x.checked;
    if (x.id === 't-gen') cfg.types.gen = x.checked;
    if (x.id === 't-count') cfg.count = Number(x.value);
    if (x.id === 't-min') cfg.minutes = Number(x.value);
    if (x.id === 't-lvl') cfg.level = Number(x.value);
    upd();
  });
  el.querySelector('.all').addEventListener('click', () => { cfg.topics = new Set(TOPICS.map((t) => t.id)); testView(el); });
  el.querySelector('.none').addEventListener('click', () => { cfg.topics = new Set(); testView(el); });
  el.querySelector('.start').addEventListener('click', () => {
    const p = pool();
    if (!p.length) { info.textContent = 'Bitte mindestens ein Thema und eine Aufgabenart wählen.'; return; }
    // Möglichst über Themen verteilen; Generatoren dürfen sich wiederholen (neue Zahlen)
    const byTopic = new Map();
    shuffle(p).forEach((it) => { if (!byTopic.has(it.topic.id)) byTopic.set(it.topic.id, []); byTopic.get(it.topic.id).push(it); });
    const lists = shuffle([...byTopic.values()]);
    const chosen = [];
    let k = 0;
    while (chosen.length < cfg.count && lists.some((l) => l.length)) {
      const l = lists[k % lists.length];
      if (l.length) chosen.push(l.shift());
      k++;
    }
    while (chosen.length < cfg.count) chosen.push(p[Math.floor(Math.random() * p.length)]);
    run(el, chosen);
  });
}

function run(el, items) {
  const answers = [];
  const deadline = cfg.minutes ? Date.now() + cfg.minutes * 60000 : null;
  let i = 0;
  let done = false;
  el.innerHTML = `
    <div class="row between" style="margin-bottom:10px"><h1 style="margin:0">Test</h1><span class="timer"></span></div>
    <div class="progress-line"><span class="small muted nowrap count"></span><div class="bar" style="flex:1"><span class="pb" style="width:0"></span></div></div>
    <div class="card item"></div>
    <button class="btn ghost small abort">Test abbrechen und auswerten</button>`;
  const tEl = el.querySelector('.timer');
  const finish = () => {
    if (done) return;
    done = true;
    clearInterval(timer);
    // nicht beantwortete Aufgaben zählen als falsch
    for (let j = answers.length; j < items.length; j++) answers.push({ it: items[j], res: { ok: false, given: '— (nicht bearbeitet)', correct: '', question: '', explain: '' }, skipped: true });
    evaluate(el, answers);
  };
  if (deadline) {
    const tick = () => {
      const left = Math.max(0, deadline - Date.now());
      const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
      tEl.textContent = `⏱ ${m}:${String(s).padStart(2, '0')}`;
      tEl.classList.toggle('low', left < 60000);
      if (!left) finish();
    };
    tick();
    timer = setInterval(tick, 500);
  }
  el.querySelector('.abort').addEventListener('click', () => { if (confirm('Test jetzt beenden und auswerten?')) finish(); });
  const step = () => {
    if (done) return;
    if (i >= items.length) return finish();
    el.querySelector('.count').textContent = `${i + 1} / ${items.length}`;
    el.querySelector('.pb').style.width = `${(i / items.length) * 100}%`;
    const it = items[i];
    renderItem(el.querySelector('.item'), it, {
      mode: 'test',
      showTopic: true,
      nextLabel: i + 1 < items.length ? 'Weiter' : 'Abgeben',
      onNext(res) {
        answers.push({ it, res });
        store.record(it.id, res.ok ? 'good' : 'bad');
        i++;
        step();
        window.scrollTo({ top: 0, behavior: 'instant' });
      },
    });
  };
  step();
}

function evaluate(el, answers) {
  const ok = answers.filter((a) => a.res.ok).length;
  const n = answers.length;
  const frac = ok / n;
  const per = new Map();
  for (const a of answers) {
    const t = a.it.topic;
    const p = per.get(t.id) || { t, ok: 0, n: 0 };
    p.n++; if (a.res.ok) p.ok++;
    per.set(t.id, p);
  }
  const perList = [...per.values()].sort((a, b) => a.ok / a.n - b.ok / b.n);
  const rec = perList.filter((p) => p.ok / p.n < 0.7);
  const grade = frac >= 0.95 ? 15 : frac >= 0.9 ? 14 : frac >= 0.85 ? 13 : frac >= 0.8 ? 12 : frac >= 0.75 ? 11 : frac >= 0.7 ? 10 : frac >= 0.65 ? 9 : frac >= 0.6 ? 8 : frac >= 0.55 ? 7 : frac >= 0.5 ? 6 : frac >= 0.45 ? 5 : frac >= 0.4 ? 4 : frac >= 0.33 ? 3 : frac >= 0.27 ? 2 : frac >= 0.2 ? 1 : 0;
  setHtml(el, `
    <h1>Auswertung</h1>
    <div class="card">
      <div class="row between">
        <div class="hero"><span class="big">${ok} / ${n}</span><span class="muted">richtig (${pct(frac)})</span></div>
        <div style="text-align:right"><div class="muted small">entspricht etwa</div><b style="font-size:1.6rem">${grade} Punkte</b></div>
      </div>
      <div class="spacer"></div>${bar(frac)}
    </div>
    <div class="card">
      <h2>Empfehlung</h2>
      ${rec.length ? `<p>Diese Themen solltest du wiederholen:</p><div class="stack">${rec.map((p) => `<a class="btn block" style="justify-content:space-between" href="#/thema/${p.t.id}"><span>${esc(p.t.title)}</span><span class="tag l3">${p.ok}/${p.n}</span></a>`).join('')}</div>`
        : '<p>Stark! In keinem Thema lagst du unter 70 %. Probier als Nächstes ein höheres Niveau.</p>'}
    </div>
    <div class="card">
      <h2>Alle Aufgaben</h2>
      ${answers.map((a, j) => `
        <details class="result-item" ${a.res.ok ? '' : 'open'}>
          <summary><span class="icon ${a.res.ok ? 'ok' : 'bad'}">${a.res.ok ? '✓' : '✗'}</span>
            <span><b>${j + 1}.</b> ${esc(a.it.topic.short || a.it.topic.title)} · ${a.it.type === 'gen' ? esc(a.it.data.title) : 'Verständnisfrage'}</span></summary>
          ${a.skipped ? '<p class="muted small">Nicht bearbeitet.</p>' : `
          <div class="small" style="margin-top:8px">${a.res.question}</div>
          <p class="small"><b>Deine Antwort:</b> ${a.res.given}<br><b>Richtig:</b> ${a.res.correct}</p>
          <div class="small">${a.res.explain}</div>`}
        </details>`).join('')}
    </div>
    <div class="row"><a class="btn primary" href="#/test" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')))">Neuer Test</a><a class="btn" href="#/">Start</a></div>`);
}
