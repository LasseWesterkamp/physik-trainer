// Prüfungen für Inhalte und Generatoren. Läuft in Node (tests/run.mjs) und im Browser (tests/index.html).
import { TOPICS, AREAS, GRADES } from '../content/index.js';
import { makeRng } from '../src/gen-utils.js';
import { UNITS, checkAnswer, unitOptions } from '../src/units.js';

const RUNS = 400;
const BAD_TEXT = /NaN|undefined|Infinity|\[object Object\]|\?\\,/;

export function runChecks(log = () => {}) {
  const errors = [];
  const err = (where, msg) => errors.push(`${where}: ${msg}`);
  const stats = [];
  let genRuns = 0;

  const ids = new Set();
  for (const t of TOPICS) {
    const w = `Thema ${t.id}`;
    if (ids.has(t.id)) err(w, 'doppelte ID');
    ids.add(t.id);
    if (!AREAS.find((a) => a.id === t.area)) err(w, `unbekannter Bereich ${t.area}`);
    if (!GRADES.includes(t.grade)) err(w, `unbekannte Klassenstufe ${t.grade}`);
    if (!t.title || !t.explain || t.explain.length < 400) err(w, 'Erklärseite fehlt oder ist zu kurz');
    if (!/<svg/.test(t.explain)) err(w, 'Erklärseite ohne SVG-Skizze');
    if (!/Typische Fehler/i.test(t.explain)) err(w, 'Abschnitt „Typische Fehler“ fehlt');
    if (t.cards.length < 8) err(w, `nur ${t.cards.length} Karteikarten (mind. 8)`);
    if (t.questions.length < 10) err(w, `nur ${t.questions.length} Verständnisfragen (mind. 10)`);
    if (t.generators.length < 3) err(w, `nur ${t.generators.length} Generatoren (mind. 3)`);
    const genLevels = new Set(t.generators.map((g) => g.level));
    if (t.generators.length && !genLevels.has(1)) err(w, 'kein Generator auf Stufe 1');

    t.cards.forEach((c, i) => {
      if (![1, 2, 3].includes(c.l)) err(`${w} Karte ${i + 1}`, 'Stufe fehlt');
      if (!c.f || !c.b) err(`${w} Karte ${i + 1}`, 'Vorder- oder Rückseite fehlt');
    });
    t.questions.forEach((q, i) => {
      const qw = `${w} Frage ${i + 1}`;
      if (![1, 2, 3].includes(q.l)) err(qw, 'Stufe fehlt');
      if (!q.q) err(qw, 'Fragetext fehlt');
      if (q.tf) {
        if (typeof q.a !== 'boolean') err(qw, 'Wahr/Falsch ohne Lösung');
        if (!q.e) err(qw, 'Wahr/Falsch ohne Erklärung');
      } else {
        if (!Array.isArray(q.o) || q.o.length < 3) err(qw, 'zu wenige Antwortoptionen');
        else {
          const right = q.o.filter((o) => o[1] === true).length;
          if (right !== 1) err(qw, `${right} richtige Optionen (genau 1 erwartet)`);
          q.o.forEach((o, j) => { if (!o[2]) err(qw, `Option ${j + 1} ohne Erklärung`); });
        }
      }
    });

    // Generatoren
    t.generators.forEach((g, gi) => {
      const gw = `${w} Generator ${gi + 1} „${g.title}“`;
      if (![1, 2, 3].includes(g.level)) err(gw, 'Stufe fehlt');
      if (typeof g.make !== 'function' || typeof g.verify !== 'function') { err(gw, 'make/verify fehlt'); return; }
      if (!Array.isArray(g.range)) err(gw, 'range fehlt');
      let failures = 0;
      for (let k = 0; k < RUNS && failures < 3; k++) {
        const seed = 1000 + k * 7919 + gi;
        let inst;
        try { inst = g.make(makeRng(seed)); } catch (e) { err(gw, `Absturz bei Seed ${seed}: ${e.message}`); failures++; continue; }
        genRuns++;
        const fail = (m) => { err(gw, `Seed ${seed}: ${m}`); failures++; };
        if (!UNITS[inst.unit]) { fail(`unbekannte Einheit ${inst.unit}`); continue; }
        const a = inst.answer;
        if (typeof a !== 'number' || !isFinite(a)) { fail(`Antwort ist keine endliche Zahl (${a})`); continue; }
        if (a === 0 && !g.allowZero) fail('Antwort ist 0');
        if (a < 0 && !g.allowNegative) fail(`negative Antwort ${a}`);
        for (const [k2, v] of Object.entries(inst.params || {})) {
          if (typeof v === 'number' && !isFinite(v)) fail(`Parameter ${k2} = ${v}`);
        }
        for (const p of g.positive || []) {
          if (!(inst.params[p] > 0)) fail(`Parameter ${p} muss positiv sein (ist ${inst.params[p]})`);
        }
        const ref = g.verify(inst.params);
        const rel = Math.abs(a - ref) / Math.max(Math.abs(ref), 1e-30);
        if (!(rel < 1e-6)) fail(`Nachrechnung weicht ab: ${a} vs. ${ref}`);
        if (g.range && (Math.abs(a) < g.range[0] || Math.abs(a) > g.range[1])) fail(`Antwort ${a} außerhalb des realistischen Bereichs [${g.range}]`);
        const text = [inst.text, inst.ask || '', ...inst.steps.flat()].join(' ');
        if (BAD_TEXT.test(text)) fail('Text enthält NaN/undefined/Infinity');
        if (!inst.steps || inst.steps.length < 3) fail('weniger als 3 Lösungsschritte');
        // Die eigene Antwort muss als richtig erkannt werden, ±1,5 % auch noch
        if (!checkAnswer({ value: a, unit: inst.unit }, inst).ok) fail('Selbstprüfung der Antwort schlägt fehl');
        if (!inst.exact && !checkAnswer({ value: a * 1.015, unit: inst.unit }, inst).ok) fail('Toleranz 2 % greift nicht');
        if (!inst.exact && Math.abs(a) > 1 && checkAnswer({ value: a * 1.1, unit: inst.unit }, inst).ok) fail('10 % Abweichung wird fälschlich akzeptiert');
        if (!inst.exact && Math.abs(a) <= 1 && a !== 0 && checkAnswer({ value: a * 1.1, unit: inst.unit }, inst).ok && UNITS[inst.unit].dim !== 'temp') fail('10 % Abweichung wird fälschlich akzeptiert');
        if (!unitOptions(inst.unit).includes(inst.unit)) fail('Einheit fehlt im Auswahlmenü');
      }
    });

    stats.push({ id: t.id, title: t.title, grade: t.grade, area: t.area, cards: t.cards.length, questions: t.questions.length, generators: t.generators.length });
  }
  log(`${TOPICS.length} Themen, ${genRuns} Generator-Läufe geprüft`);
  return { errors, stats, genRuns };
}
