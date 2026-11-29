// Node-Testlauf: node tests/run.mjs
import { runChecks } from './checks.js';
import { parseNumber, checkAnswer } from '../src/units.js';
import { review, isDue } from '../src/srs.js';
import { fmt, F } from '../src/gen-utils.js';

const errors = [];
const eq = (name, got, exp) => { if (got !== exp) errors.push(`${name}: erwartet ${exp}, erhalten ${got}`); };
const near = (name, got, exp) => { if (!(Math.abs(got - exp) <= Math.abs(exp) * 1e-9)) errors.push(`${name}: erwartet ${exp}, erhalten ${got}`); };

// Zahlen einlesen
near('parse 1,5', parseNumber('1,5'), 1.5);
near('parse 1.5', parseNumber('1.5'), 1.5);
near('parse 1,6e-19', parseNumber('1,6e-19'), 1.6e-19);
near('parse 3·10^8', parseNumber('3·10^8'), 3e8);
near('parse 3*10^-2', parseNumber('3*10^-2'), 3e-2);
near('parse 6,02·10²³', parseNumber('6,02·10²³'), 6.02e23);
near('parse -4', parseNumber('−4'), -4);
eq('parse abc', Number.isNaN(parseNumber('abc')), true);
// Antwortprüfung
eq('km/h als m/s', checkAnswer({ value: '20', unit: 'm/s' }, { answer: 72, unit: 'km/h' }).ok, true);
eq('Einheitenfehler', checkAnswer({ value: '20', unit: 'm/s²' }, { answer: 20, unit: 'm/s' }).unitError, true);
eq('°C ↔ K', checkAnswer({ value: '20', unit: '°C' }, { answer: 293.15, unit: 'K' }).ok, true);
eq('ΔT in °C', checkAnswer({ value: '15', unit: '°C' }, { answer: 15, unit: 'K', delta: true }).ok, true);
eq('11 °C statt 10 °C falsch', checkAnswer({ value: '11', unit: '°C' }, { answer: 10, unit: '°C' }).ok, false);
eq('Lock: falsche Einheit', checkAnswer({ value: '2.5', unit: 'km' }, { answer: 2500, unit: 'm', lockUnit: true }).ok, false);
eq('winzige Größe: 10 % falsch', checkAnswer({ value: 2.2e-15, unit: 'N' }, { answer: 2e-15, unit: 'N' }).ok, false);
// Formatierung
eq('fmt 1.5', fmt(1.5), '1,5');
eq('fmt sci', fmt(1.602e-19, 4), '1,602·10⁻¹⁹');
eq('F sci', F(3e8), '3\\cdot 10^{8}');
// SRS
const s1 = review(undefined, 'good', Date.now());
eq('srs Fach', s1.b, 1);
eq('srs nicht sofort fällig', isDue(s1), false);
eq('srs falsch → fällig', isDue(review(s1, 'bad')), true);

const res = runChecks(console.log);
const all = [...errors, ...res.errors];

// Formeln mit KaTeX prüfen (nur wenn das Paket installiert ist, z. B. in GitHub Actions)
try {
  const katex = (await import('katex')).default;
  const { TOPICS } = await import('../content/index.js');
  const { makeRng } = await import('../src/gen-utils.js');
  let n = 0;
  const mathOf = (s) => {
    const out = [];
    const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
    let m;
    while ((m = re.exec(s))) out.push(m[1] ?? m[2]);
    return out;
  };
  const check = (where, html) => {
    for (const tex of mathOf(html)) {
      n++;
      try { katex.renderToString(tex, { throwOnError: true, strict: false }); } catch (e) { all.push(`${where}: KaTeX-Fehler in „${tex.slice(0, 60)}“: ${e.message.slice(0, 80)}`); }
    }
  };
  for (const t of TOPICS) {
    check(`${t.id} Erklärung`, t.explain);
    t.cards.forEach((c, i) => check(`${t.id} Karte ${i + 1}`, c.f + ' ' + c.b));
    t.questions.forEach((q, i) => check(`${t.id} Frage ${i + 1}`, [q.q, q.e || '', ...(q.o || []).flatMap((o) => [o[0], o[2]])].join(' ')));
    t.generators.forEach((g, i) => {
      for (let k = 0; k < 30; k++) {
        const inst = g.make(makeRng(900 + k * 13));
        check(`${t.id} Generator ${i + 1}`, [inst.text, inst.ask || '', ...inst.steps.map((s) => s[1])].join(' '));
      }
    });
  }
  console.log(`${n} Formeln mit KaTeX geprüft`);
} catch (e) {
  if (e.code === 'ERR_MODULE_NOT_FOUND') console.log('(KaTeX nicht installiert – Formelprüfung übersprungen)');
  else throw e;
}
console.log('\nThema'.padEnd(34) + 'Kl.'.padEnd(6) + 'Karten  Fragen  Generatoren');
for (const s of res.stats) {
  console.log(s.id.padEnd(33) + s.grade.padEnd(6) + String(s.cards).padEnd(8) + String(s.questions).padEnd(8) + s.generators);
}
if (all.length) {
  console.error(`\n✗ ${all.length} Fehler:`);
  all.slice(0, 80).forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log('\n✓ Alle Prüfungen bestanden');
