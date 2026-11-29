// Darstellung einzelner Lern-Elemente: Karteikarte, Verständnisfrage, Rechenaufgabe.
import { setHtml, esc, levelTag, shuffle, renderMath } from './ui.js';
import { makeRng, fmt } from './gen-utils.js';
import { unitOptions, unitLabel, checkAnswer, UNITS, DIM_NAMES } from './units.js';

/**
 * @param el Container
 * @param item {id,type,topic,l,data}
 * @param opts { mode: 'practice'|'test', onGrade(grade, result), onNext(result), nextLabel, showTopic }
 */
export function renderItem(el, item, opts) {
  const o = { mode: 'practice', onGrade() {}, onNext() {}, nextLabel: 'Weiter', ...opts };
  if (item.type === 'card') return renderCard(el, item, o);
  if (item.type === 'q') return renderQuestion(el, item, o);
  return renderGen(el, item, o);
}

function head(item, o, label) {
  const topic = o.showTopic ? `<a href="#/thema/${item.topic.id}" class="small">${esc(item.topic.short || item.topic.title)}</a> · ` : '';
  return `<div class="row between small muted" style="margin-bottom:10px"><span>${topic}${label}</span>${levelTag(item.l)}</div>`;
}

// ---------- Karteikarte ----------
function renderCard(el, item, o) {
  const c = item.data;
  setHtml(el, `
    ${head(item, o, 'Karteikarte')}
    <div class="flash" tabindex="0" role="button" aria-label="Karte umdrehen">
      <div class="flash-inner">
        <div class="flash-face front"><div>${c.f}</div><span class="hint">Tippen zum Umdrehen</span></div>
        <div class="flash-face back"><div>${c.b}</div></div>
      </div>
    </div>
    <div class="rate" hidden>
      <button class="btn bad" data-g="bad">Wusste ich nicht</button>
      <button class="btn unsure" data-g="unsure">Unsicher</button>
      <button class="btn good" data-g="good">Wusste ich</button>
    </div>
    <button class="btn primary block flip-btn">Umdrehen</button>`);
  const flash = el.querySelector('.flash');
  const rate = el.querySelector('.rate');
  const flipBtn = el.querySelector('.flip-btn');
  // Höhe an den längeren Inhalt anpassen
  requestAnimationFrame(() => {
    const faces = el.querySelectorAll('.flash-face > div');
    const h = Math.max(...[...faces].map((f) => f.scrollHeight)) + 60;
    el.querySelector('.flash-inner').style.minHeight = Math.max(220, h) + 'px';
  });
  const flip = () => {
    flash.classList.toggle('flipped');
    rate.hidden = false;
    flipBtn.hidden = true;
  };
  flash.addEventListener('click', flip);
  flash.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
  flipBtn.addEventListener('click', flip);
  rate.addEventListener('click', (e) => {
    const g = e.target.closest('[data-g]')?.dataset.g;
    if (!g) return;
    o.onGrade(g, { ok: g === 'good' });
    o.onNext({ ok: g === 'good' });
  });
}

// ---------- Verständnisfrage ----------
function renderQuestion(el, item, o) {
  const q = item.data;
  const opts = q.tf
    ? [[ 'Wahr', q.a === true, q.e ], [ 'Falsch', q.a === false, q.e ]]
    : shuffle(q.o);
  const label = q.tf ? 'Wahr oder falsch?' : 'Verständnisfrage';
  setHtml(el, `
    ${head(item, o, label)}
    <div class="qtext">${q.q}</div>
    <div class="options ${q.tf ? 'tf' : ''}">
      ${opts.map((op, i) => `<button class="opt" data-i="${i}"><span class="txt">${op[0]}</span></button>`).join('')}
    </div>
    <div class="fb"></div>
    <div class="spacer"></div>
    <button class="btn primary block next" ${o.mode === 'test' ? 'disabled' : 'hidden'}>${o.nextLabel}</button>`);
  const buttons = [...el.querySelectorAll('.opt')];
  const next = el.querySelector('.next');
  let chosen = null;

  const correctText = () => opts.find((x) => x[1])[0];
  const summary = () => ({
    ok: chosen !== null && opts[chosen][1],
    given: chosen === null ? '—' : opts[chosen][0],
    correct: correctText(),
    question: q.q,
    explain: q.tf ? q.e : opts.map((x) => `<p><b>${x[1] ? '✓' : '✗'}</b> ${x[0]}: ${x[2]}</p>`).join(''),
  });

  el.querySelector('.options').addEventListener('click', (e) => {
    const b = e.target.closest('.opt');
    if (!b || b.disabled) return;
    chosen = Number(b.dataset.i);
    if (o.mode === 'test') {
      buttons.forEach((x) => x.classList.toggle('selected', x === b));
      next.disabled = false;
      return;
    }
    // Übungsmodus: sofort auflösen
    const ok = opts[chosen][1];
    buttons.forEach((x, i) => {
      x.disabled = true;
      const [, right, why] = opts[i];
      if (right) x.classList.add('right');
      else if (i === chosen) x.classList.add('wrong');
      if (!q.tf) {
        x.insertAdjacentHTML('beforeend', `<span class="why">${why}</span>`);
        x.querySelector('.txt').insertAdjacentHTML('beforebegin', `<span class="mark">${right ? '✓' : '✗'}</span>`);
      }
    });
    renderMath(el.querySelector('.options'));
    const fb = el.querySelector('.fb');
    setHtml(fb, `<div class="feedback ${ok ? 'ok' : 'bad'}">${ok ? 'Richtig!' : 'Leider falsch.'}${q.tf ? `<div class="body">${q.e}</div>` : ''}</div>`);
    o.onGrade(ok ? 'good' : 'bad', summary());
    next.hidden = false;
    next.focus({ preventScroll: true });
  });
  next.addEventListener('click', () => o.onNext(summary()));
}

// ---------- Rechenaufgabe ----------
function renderGen(el, item, o) {
  const g = item.data;
  const inst = g.make(makeRng());
  const options = shuffle(unitOptions(inst.unit, inst.extraUnits || [])).sort((a, b) => a.localeCompare(b, 'de'));
  const expected = `${fmt(inst.answer, 3)} ${inst.unit === '1' ? '' : inst.unit}`.trim();
  let graded = false;
  let lastResult = null;

  setHtml(el, `
    ${head(item, o, `Rechenaufgabe: ${esc(g.title)}${g.multi ? ' · mehrschrittig' : ''}`)}
    <div class="qtext" style="font-weight:500">${inst.text}</div>
    ${inst.ask ? `<div><b>Gesucht:</b> ${inst.ask}</div>` : ''}
    <form class="answer-row" autocomplete="off">
      <input type="text" inputmode="decimal" placeholder="Ergebnis, z. B. 12,5" aria-label="Ergebnis" required>
      <select aria-label="Einheit" required>
        <option value="" disabled selected>Einheit</option>
        ${options.map((u) => `<option value="${esc(u)}">${esc(unitLabel(u))}</option>`).join('')}
      </select>
    </form>
    <div class="small muted">Komma oder Punkt; Zehnerpotenzen z. B. als <code>1,6e-19</code> oder <code>3·10^8</code>. Toleranz ±2 %.</div>
    <div class="fb"></div>
    <div class="spacer"></div>
    <div class="row actions">
      ${o.mode === 'test'
        ? `<button class="btn primary next" style="flex:1">${o.nextLabel}</button>`
        : `<button class="btn primary check" style="flex:1">Prüfen</button>
           <button class="btn ghost giveup">Lösung zeigen</button>`}
    </div>
    <div class="steps-wrap"></div>`);

  const input = el.querySelector('input');
  const select = el.querySelector('select');
  const form = el.querySelector('form');
  const fb = el.querySelector('.fb');
  const steps = el.querySelector('.steps-wrap');

  const evaluate = () => checkAnswer({ value: input.value, unit: select.value }, inst);
  const stepsHtml = () => inst.steps.map(([t, s]) => `<div class="step"><b>${esc(t)}</b>${s}</div>`).join('');
  const summary = (res) => ({
    ok: !!res?.ok,
    given: input.value ? esc(`${input.value} ${select.value === '1' ? '' : select.value || '(keine Einheit)'}`) : '—',
    correct: expected,
    question: inst.text + (inst.ask ? `<p><b>Gesucht:</b> ${inst.ask}</p>` : ''),
    explain: stepsHtml(),
  });

  function showSteps(all) {
    if (all) { setHtml(steps, `<div class="steps">${stepsHtml()}</div>`); return; }
    let shown = 0;
    const render = () => {
      const part = inst.steps.slice(0, shown).map(([t, s]) => `<div class="step"><b>${esc(t)}</b>${s}</div>`).join('');
      const more = shown < inst.steps.length
        ? `<button class="btn small more">${shown === 0 ? 'Lösungsweg anzeigen' : 'Nächster Schritt'} (${shown}/${inst.steps.length})</button>
           ${shown < inst.steps.length - 1 ? '<button class="btn small ghost all">Alle Schritte</button>' : ''}`
        : '';
      setHtml(steps, `<div class="steps">${part}</div><div class="row">${more}</div>`);
      steps.querySelector('.more')?.addEventListener('click', () => { shown++; render(); });
      steps.querySelector('.all')?.addEventListener('click', () => { shown = inst.steps.length; render(); });
    };
    render();
  }

  function afterGrade() {
    const actions = el.querySelector('.actions');
    actions.innerHTML = `<button class="btn primary next" style="flex:1">${o.nextLabel}</button>`;
    if (lastResult && !lastResult.ok) actions.insertAdjacentHTML('afterbegin', '<button class="btn retry">Nochmal versuchen</button>');
    actions.querySelector('.next').addEventListener('click', () => o.onNext(summary(lastResult)));
    actions.querySelector('.retry')?.addEventListener('click', () => {
      input.disabled = false; select.disabled = false; input.select();
      actions.innerHTML = '<button class="btn primary check" style="flex:1">Prüfen</button>';
      actions.querySelector('.check').addEventListener('click', check);
    });
  }

  function check(e) {
    e?.preventDefault();
    if (!input.value.trim()) { input.focus(); return; }
    if (!select.value) { select.focus(); setHtml(fb, '<div class="feedback warn">Bitte wähle eine Einheit.</div>'); return; }
    const res = evaluate();
    if (res.invalid) { setHtml(fb, '<div class="feedback warn">Das konnte ich nicht als Zahl lesen. Beispiel: <code>12,5</code> oder <code>1,6e-19</code></div>'); return; }
    input.disabled = true; select.disabled = true;
    let msg;
    if (res.ok) msg = `<div class="feedback ok">Richtig! <span class="body">Ergebnis: ${esc(expected)}</span></div>`;
    else if (res.lockedUnit) msg = `<div class="feedback bad">Gefragt war das Ergebnis in ${esc(unitLabel(inst.unit))}. <div class="body">Richtig wäre: ${esc(expected)}</div></div>`;
    else if (res.unitError) {
      const ud = UNITS[select.value]?.dim;
      msg = `<div class="feedback bad">Einheitenfehler: „${esc(unitLabel(select.value))}“ ist eine Einheit für ${DIM_NAMES[ud]}, gesucht ist ${DIM_NAMES[UNITS[inst.unit].dim]}.
        <div class="body">${res.numberOk ? 'Die Zahl stimmt, aber die Einheit nicht.' : ''} Richtig wäre: ${esc(expected)}</div></div>`;
    } else msg = `<div class="feedback bad">Leider falsch. <div class="body">Richtig wäre: ${esc(expected)}</div></div>`;
    setHtml(fb, msg);
    if (!graded) {
      graded = true;
      lastResult = res;
      o.onGrade(res.ok ? 'good' : 'bad', summary(res));
    } else lastResult = res;
    if (!res.ok) showSteps(false);
    else showSteps(false);
    afterGrade();
  }

  if (o.mode === 'test') {
    const next = el.querySelector('.next');
    const go = (e) => { e?.preventDefault(); const res = input.value.trim() ? evaluate() : { ok: false }; o.onNext(summary(res)); };
    next.addEventListener('click', go);
    form.addEventListener('submit', go);
  } else {
    el.querySelector('.check').addEventListener('click', check);
    form.addEventListener('submit', check);
    el.querySelector('.giveup').addEventListener('click', () => {
      if (!graded) { graded = true; lastResult = { ok: false }; o.onGrade('bad', summary(lastResult)); }
      input.disabled = true; select.disabled = true;
      setHtml(fb, `<div class="feedback warn">Ergebnis: ${esc(expected)}</div>`);
      showSteps(true);
      afterGrade();
    });
  }
  // Nur am PC automatisch fokussieren (am Handy würde sonst sofort die Tastatur aufgehen)
  if (window.matchMedia('(pointer: fine)').matches) setTimeout(() => input.focus({ preventScroll: true }), 50);
}
