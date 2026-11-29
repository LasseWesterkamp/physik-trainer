// Seiten: Start, Themen, Thema, Üben, Wiederholen, Fortschritt
import { TOPICS, AREAS, GRADES, ITEMS, topicById, areaById } from '../../content/index.js';
import { store, streak } from '../store.js';
import { setHtml, esc, bar, pct, levelTag, LEVEL_NAMES, ICONS } from '../ui.js';
import { topicStats, areaStats, dueItems, totals, weakTopics } from '../stats.js';
import { runSession, prioritize } from '../session.js';
import { renderItem } from '../items.js';
import { dayKey } from '../srs.js';

const levelOk = (it) => it.l <= store.level();
const SESSION = 10;

function levelPicker() {
  const s = store.settings;
  const opts = [['auto', `Automatisch (gerade Stufe ${s.autoLevel})`], ['1', '1 · Grundlagen'], ['2', '2 · Standard'], ['3', '3 · LK']];
  return `<div class="chips level-chips" role="group" aria-label="Niveau">${opts
    .map(([v, l]) => `<button class="chip" data-level="${v}" aria-pressed="${String(s.level) === v}">${l}</button>`)
    .join('')}</div>`;
}
function bindLevelPicker(el, rerender) {
  el.querySelectorAll('[data-level]').forEach((b) =>
    b.addEventListener('click', () => {
      store.setSetting('level', b.dataset.level === 'auto' ? 'auto' : Number(b.dataset.level));
      rerender();
    })
  );
}

// ---------- Start ----------
export function home(el) {
  const due = dueItems();
  const tot = totals();
  const st = streak(store.state.days);
  const weak = weakTopics(3);
  const fresh = TOPICS.find((t) => topicStats(t).seen === 0);
  const today = store.state.days[dayKey()]?.n || 0;
  setHtml(el, `
    <h1>Hallo! 👋</h1>
    <div class="card">
      <div class="row between">
        <div>
          <div class="muted small">Heute fällig</div>
          <div class="hero"><span class="big">${due.length}</span></div>
        </div>
        <div style="text-align:right">
          <div class="muted small">Lernserie</div>
          <div><b style="font-size:1.4rem">${st}</b> ${st === 1 ? 'Tag' : 'Tage'} 🔥</div>
          <div class="muted small">heute ${today} beantwortet</div>
        </div>
      </div>
      <div class="spacer"></div>
      ${due.length
        ? `<a class="btn primary block" href="#/wiederholen">Jetzt wiederholen</a>`
        : `<p class="muted small">Nichts fällig. Lerne Neues oder mach einen Test.</p>
           <a class="btn primary block" href="#/ueben/neu">Neue Inhalte lernen</a>`}
    </div>

    <div class="card">
      <h2>Niveau</h2>
      ${levelPicker()}
      <p class="small muted" style="margin:.6em 0 0">Es werden Inhalte bis zur gewählten Stufe gezeigt. „Automatisch“ steigt bei sicheren Antworten und sinkt bei vielen Fehlern.</p>
    </div>

    <h2>Schnellstart</h2>
    <div class="grid quick">
      <a class="card tight topic-card" href="#/ueben/gen"><b>🧮 Rechenaufgaben</b><div class="small muted">${SESSION} zufällige Aufgaben aus allen Themen</div></a>
      <a class="card tight topic-card" href="#/ueben/q"><b>💡 Verständnisfragen</b><div class="small muted">${SESSION} gemischte Fragen</div></a>
      <a class="card tight topic-card" href="#/ueben/card"><b>🗂️ Formel-Karteikarten</b><div class="small muted">Formeln und Definitionen abfragen</div></a>
      <a class="card tight topic-card" href="#/test"><b>📝 Gemischter Test</b><div class="small muted">mit Zeitlimit und Auswertung</div></a>
      ${weak[0] ? `<a class="card tight topic-card" href="#/thema/${weak[0].t.id}"><b>🎯 Schwäche üben</b><div class="small muted">${esc(weak[0].t.title)} (${pct(weak[0].s.accuracy)} richtig)</div></a>` : ''}
      ${fresh ? `<a class="card tight topic-card" href="#/thema/${fresh.id}"><b>✨ Neues Thema</b><div class="small muted">${esc(fresh.title)}</div></a>` : ''}
    </div>

    <h2 style="margin-top:18px">Fortschritt</h2>
    <div class="card">
      <div class="row between small muted" style="margin-bottom:8px"><span>${tot.mastered} von ${tot.total} Elementen sicher</span><a href="#/fortschritt">Details</a></div>
      ${AREAS.map((a) => {
        const s = areaStats(a.id);
        if (!s.topics) return '';
        return `<div style="margin:10px 0"><div class="row between small"><span>${a.icon} ${esc(a.title)}</span><b>${pct(s.mastery)}</b></div>${bar(s.mastery)}</div>`;
      }).join('')}
    </div>`);
  bindLevelPicker(el, () => home(el));
}

// ---------- Themenübersicht ----------
const filters = { area: 'alle', grade: 'alle', type: 'erklaerung' };
const TYPE_TABS = [['erklaerung', 'Erklärung'], ['karten', 'Karten'], ['fragen', 'Verständnis'], ['rechnen', 'Rechnen']];
const TAB_TYPE = { karten: 'card', fragen: 'q', rechnen: 'gen' };

export function topics(el) {
  const chip = (group, v, label) => `<button class="chip" data-f="${group}" data-v="${v}" aria-pressed="${filters[group] === v}">${label}</button>`;
  const list = TOPICS.filter((t) => (filters.area === 'alle' || t.area === filters.area) && (filters.grade === 'alle' || t.grade === filters.grade));
  const byArea = AREAS.map((a) => [a, list.filter((t) => t.area === a.id)]).filter(([, ts]) => ts.length);
  setHtml(el, `
    <h1>Themen</h1>
    <div class="card stack">
      <div><div class="small muted" style="margin-bottom:6px">Bereich</div><div class="chips scroll">${chip('area', 'alle', 'Alle')}${AREAS.map((a) => chip('area', a.id, `${a.icon} ${a.title}`)).join('')}</div></div>
      <div><div class="small muted" style="margin-bottom:6px">Klassenstufe</div><div class="chips scroll">${chip('grade', 'alle', 'Alle')}${GRADES.map((g) => chip('grade', g, `Kl. ${g}`)).join('')}</div></div>
      <div><div class="small muted" style="margin-bottom:6px">Übungsart</div><div class="chips scroll">${TYPE_TABS.map(([v, l]) => chip('type', v, l)).join('')}</div></div>
      ${filters.type !== 'erklaerung' ? `<button class="btn primary block practice-sel">Auswahl üben (${TYPE_TABS.find((x) => x[0] === filters.type)[1]}, ${list.length} Themen)</button>` : ''}
    </div>
    ${byArea.length ? byArea.map(([a, ts]) => `
      <div class="area-head"><span style="font-size:1.4rem">${a.icon}</span><h2>${esc(a.title)}</h2></div>
      <div class="grid two">${ts.map((t) => {
        const s = topicStats(t);
        return `<a class="card tight topic-card" href="#/thema/${t.id}/${filters.type}">
          <div class="row between"><span class="tag">Kl. ${t.grade}</span>${s.due ? `<span class="badge" title="fällig">${s.due}</span>` : ''}</div>
          <h3>${esc(t.title)}</h3>
          <div class="small muted">${esc(t.summary || '')}</div>
          ${bar(s.mastery)}
          <div class="small muted" style="margin-top:4px">${pct(s.mastery)} beherrscht · ${s.seen}/${s.total} geübt</div>
        </a>`;
      }).join('')}</div>`).join('') : '<div class="card empty">Keine Themen für diese Auswahl.</div>'}`);
  el.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { filters[b.dataset.f] = b.dataset.v; topics(el); }));
  el.querySelector('.practice-sel')?.addEventListener('click', () => {
    const type = TAB_TYPE[filters.type];
    const ids = new Set(list.map((t) => t.id));
    location.hash = `#/ueben/${type}?themen=${[...ids].join(',')}`;
  });
}

// ---------- Einzelnes Thema ----------
export function topic(el, [id, tab = 'erklaerung']) {
  const t = topicById(id);
  if (!t) { setHtml(el, '<div class="card empty">Thema nicht gefunden.</div>'); return; }
  const s = topicStats(t);
  const area = areaById(t.area);
  setHtml(el, `
    <a href="#/themen" class="btn ghost small" style="margin-left:-10px">${ICONS.back} Alle Themen</a>
    <div class="row" style="gap:8px;margin-top:6px"><span class="tag">${area.icon} ${esc(area.title)}</span><span class="tag">Kl. ${t.grade}</span></div>
    <h1 style="margin-top:8px">${esc(t.title)}</h1>
    <div class="row small muted" style="gap:14px"><span>${pct(s.mastery)} beherrscht</span><span>${s.due} fällig</span><span>${t.cards.length} Karten · ${t.questions.length} Fragen · ${t.generators.length} Aufgabentypen</span></div>
    <div style="margin-top:8px">${bar(s.mastery)}</div>
    <nav class="tabs">${TYPE_TABS.map(([v, l]) => `<a href="#/thema/${t.id}/${v}" class="${tab === v ? 'active' : ''}">${l}</a>`).join('')}</nav>
    <div class="tab-body"></div>`);
  const body = el.querySelector('.tab-body');

  if (tab === 'erklaerung') {
    setHtml(body, `<article class="card explain">${t.explain}</article>
      <div class="grid three">
        <a class="btn" href="#/thema/${t.id}/karten">Karteikarten</a>
        <a class="btn" href="#/thema/${t.id}/fragen">Verständnisfragen</a>
        <a class="btn primary" href="#/thema/${t.id}/rechnen">Rechnen</a>
      </div>`);
    return;
  }
  if (tab === 'rechnen') return topicCalc(body, t);

  const type = TAB_TYPE[tab];
  const all = t.items.filter((it) => it.type === type);
  const startSession = (allLevels) => {
    let pool = all.filter((it) => allLevels || levelOk(it));
    if (!pool.length) pool = all;
    const lvl = store.level();
    body.innerHTML = `<div class="row between small muted" style="margin-bottom:10px">
        <span>${allLevels ? 'Alle Stufen' : `Bis Stufe ${lvl} (${LEVEL_NAMES[lvl]})`} · ${pool.length} Elemente</span>
        <button class="btn ghost small toggle">${allLevels ? 'Nur mein Niveau' : 'Alle Stufen'}</button>
      </div><div class="sess"></div>`;
    body.querySelector('.toggle').addEventListener('click', () => startSession(!allLevels));
    runSession(body.querySelector('.sess'), prioritize(pool).slice(0, SESSION), { onAgain: () => startSession(allLevels) });
  };
  startSession(false);
}

function topicCalc(body, t) {
  const gens = t.items.filter((it) => it.type === 'gen');
  const lvl = store.level();
  setHtml(body, `
    <div class="card">
      <h2>Aufgabentypen</h2>
      <p class="small muted">Jede Aufgabe wird mit neuen Zufallszahlen erzeugt. Wähle einen Typ oder starte eine gemischte Runde bis Stufe ${lvl}.</p>
      <div class="gen-list">${gens.map((g, i) => `<button class="btn gen-pick" data-i="${i}" style="justify-content:space-between"><span>${esc(g.data.title)}${g.data.multi ? ' <span class="tag">mehrschrittig</span>' : ''}</span>${levelTag(g.l)}</button>`).join('')}</div>
      <div class="spacer"></div>
      <button class="btn primary block mix">Gemischte Runde (5 Aufgaben)</button>
    </div>`);
  body.querySelectorAll('.gen-pick').forEach((b) => b.addEventListener('click', () => singleGen(body, t, gens[Number(b.dataset.i)])));
  body.querySelector('.mix').addEventListener('click', () => {
    let pool = gens.filter(levelOk);
    if (!pool.length) pool = gens;
    const list = Array.from({ length: 5 }, (_, i) => prioritize(pool)[i % pool.length]);
    body.innerHTML = '<div class="sess"></div>';
    runSession(body.querySelector('.sess'), list, { onAgain: () => topicCalc(body, t) });
  });
}

function singleGen(body, t, it) {
  body.innerHTML = `<div class="row between" style="margin-bottom:10px"><button class="btn ghost small back">${ICONS.back} Aufgabentypen</button></div><div class="card item"></div>`;
  body.querySelector('.back').addEventListener('click', () => topicCalc(body, t));
  renderItem(body.querySelector('.item'), it, {
    nextLabel: 'Neue Aufgabe',
    onGrade: (g) => store.record(it.id, g),
    onNext: () => singleGen(body, t, it),
  });
}

// ---------- Freies Üben (Schnellstart / Auswahl) ----------
export function practice(el, [type], query) {
  const themen = query.get('themen')?.split(',');
  const names = { gen: 'Rechenaufgaben', q: 'Verständnisfragen', card: 'Karteikarten', neu: 'Neue Inhalte' };
  let pool = [...ITEMS.values()].filter((it) => (!themen || themen.includes(it.topic.id)) && levelOk(it));
  if (type === 'neu') pool = pool.filter((it) => !store.item(it.id) && it.type !== 'gen');
  else pool = pool.filter((it) => it.type === type);
  setHtml(el, `<h1>${names[type] || 'Üben'}</h1><p class="small muted">${themen ? `${themen.length} ausgewählte Themen` : 'Alle Themen'} · bis Stufe ${store.level()}</p><div class="sess"></div>`);
  const list = type === 'neu' ? pool.sort((a, b) => a.l - b.l || Math.random() - 0.5).slice(0, SESSION) : prioritize(pool).slice(0, SESSION);
  runSession(el.querySelector('.sess'), list, { showTopic: true, onAgain: () => practice(el, [type], query) });
}

// ---------- Wiederholen ----------
let reviewArea = 'alle';
export function review(el) {
  const due = dueItems((it) => reviewArea === 'alle' || it.topic.area === reviewArea);
  const count = (tp) => due.filter((it) => it.type === tp).length;
  const chip = (v, l) => `<button class="chip" data-a="${v}" aria-pressed="${reviewArea === v}">${l}</button>`;
  setHtml(el, `
    <h1>Wiederholen</h1>
    <div class="card">
      <p>Spaced Repetition: Was du gut kannst, kommt seltener; Fehler kommen schnell wieder.</p>
      <div class="chips" style="margin-bottom:12px">${chip('alle', 'Alle Bereiche')}${AREAS.map((a) => chip(a.id, `${a.icon} ${a.title}`)).join('')}</div>
      <div class="grid three">
        <div class="stat"><b>${count('card')}</b><span>Karten fällig</span></div>
        <div class="stat"><b>${count('q')}</b><span>Fragen fällig</span></div>
        <div class="stat"><b>${count('gen')}</b><span>Aufgaben fällig</span></div>
      </div>
      <div class="spacer"></div>
      ${due.length ? `<button class="btn primary block start">${Math.min(due.length, 20)} Elemente wiederholen</button>`
        : `<div class="empty"><div class="big">✅</div><p>Alles erledigt für heute.</p><a class="btn primary" href="#/ueben/neu">Neue Inhalte lernen</a></div>`}
    </div>
    <div class="sess"></div>`);
  el.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => { reviewArea = b.dataset.a; review(el); }));
  el.querySelector('.start')?.addEventListener('click', () => {
    const list = prioritize(due).slice(0, 20).sort(() => Math.random() - 0.5);
    el.innerHTML = '<h1>Wiederholen</h1><div class="sess"></div>';
    runSession(el.querySelector('.sess'), list, { showTopic: true, onAgain: () => review(el) });
  });
}

// ---------- Fortschritt ----------
export function progress(el) {
  const tot = totals();
  const st = streak(store.state.days);
  const days = [];
  for (let k = 13; k >= 0; k--) {
    const key = dayKey(Date.now() - k * 86400000);
    days.push({ key, n: store.state.days[key]?.n || 0 });
  }
  const maxN = Math.max(1, ...days.map((d) => d.n));
  const weak = weakTopics(6);
  setHtml(el, `
    <h1>Fortschritt</h1>
    <div class="grid three">
      <div class="stat"><b>${st} 🔥</b><span>Tage Lernserie</span></div>
      <div class="stat"><b>${tot.answered}</b><span>Antworten insgesamt</span></div>
      <div class="stat"><b>${tot.mastered}/${tot.total}</b><span>Elemente sicher (Fach ≥ 4)</span></div>
    </div>
    <div class="card" style="margin-top:14px">
      <h2>Letzte 14 Tage</h2>
      <div class="days">${days.map((d) => `<span class="${d.n ? '' : 'zero'}" style="height:${Math.max(4, (d.n / maxN) * 100)}%" title="${d.key}: ${d.n} Antworten"></span>`).join('')}</div>
    </div>
    ${weak.length ? `<div class="card"><h2>🎯 Schwachstellen</h2>${weak.map(({ t, s }) => `
      <a class="row between topic-card" href="#/thema/${t.id}" style="display:flex;flex-wrap:nowrap;padding:10px 0;border-top:1px solid var(--border)">
        <span>${esc(t.title)}</span><b class="nowrap" style="color:var(--bad)">${pct(s.accuracy)} richtig</b></a>`).join('')}</div>` : ''}
    ${AREAS.map((a) => {
      const ts = TOPICS.filter((t) => t.area === a.id);
      if (!ts.length) return '';
      const as = areaStats(a.id);
      return `<div class="card">
        <div class="row between"><h2 style="margin:0">${a.icon} ${esc(a.title)}</h2><b>${pct(as.mastery)}</b></div>
        ${bar(as.mastery)}
        <div class="spacer"></div>
        ${ts.map((t) => {
          const s = topicStats(t);
          return `<a href="#/thema/${t.id}" class="topic-card" style="display:block;padding:8px 0">
            <div class="row between small"><span>${esc(t.title)} <span class="tag">Kl. ${t.grade}</span></span><span>${pct(s.mastery)}${s.accuracy !== null ? ` · ${pct(s.accuracy)} richtig` : ''}</span></div>
            ${bar(s.mastery)}</a>`;
        }).join('')}
      </div>`;
    }).join('')}`);
}
