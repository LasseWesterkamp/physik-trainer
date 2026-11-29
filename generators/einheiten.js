import { T, F, Q, U } from '../src/gen-utils.js';
import { UNITS } from '../src/units.js';

// Unabhängige Faktortabelle für die Nachrechnung im Test
const SI = { km: 1000, m: 1, cm: 0.01, mm: 0.001, g: 0.001, kg: 1, t: 1000, min: 60, h: 3600, s: 1, ms: 0.001,
  'm²': 1, 'cm²': 1e-4, 'mm²': 1e-6, 'km²': 1e6, l: 1e-3, 'm³': 1, 'cm³': 1e-6, ml: 1e-6, 'km/h': 1 / 3.6, 'm/s': 1 };

// Umrechnungsaufgabe: Wert in Einheit a → Einheit b (Ergebnis nur in b gültig)
function conv(r, pairs, digits = 3) {
  const [a, b, lo, hi, step] = r.pick(pairs);
  const x = r.step(lo, hi, step);
  const y = (x * UNITS[a].f) / UNITS[b].f;
  const factor = UNITS[a].f / UNITS[b].f;
  return { a, b, x, y, factor, digits };
}

export default [
  {
    level: 1,
    title: 'Längen, Massen und Zeiten umrechnen',
    range: [1e-4, 1e7],
    positive: ['x'],
    make(r) {
      const c = conv(r, [
        ['km', 'm', 0.5, 25, 0.1], ['m', 'cm', 0.2, 9, 0.05], ['mm', 'm', 5, 900, 5], ['cm', 'm', 3, 950, 1],
        ['g', 'kg', 50, 5000, 10], ['kg', 'g', 0.1, 5, 0.05], ['t', 'kg', 0.2, 40, 0.1],
        ['min', 's', 1.5, 45, 0.5], ['h', 'min', 0.25, 6, 0.25], ['h', 's', 0.5, 5, 0.25], ['ms', 's', 20, 900, 10],
      ]);
      return {
        params: { x: c.x, a: c.a, b: c.b },
        text: T`Rechne $${Q(c.x, c.a, 4)}$ in $${U(c.b)}$ um.`,
        ask: T`Ergebnis in $${U(c.b)}$`,
        answer: c.y,
        unit: c.b,
        lockUnit: true,
        steps: [
          ['Zusammenhang', T`$1\,${U(c.a)} = ${F(c.factor, 4)}\,${U(c.b)}$`],
          ['Rechnung', T`$${F(c.x, 4)}\cdot ${F(c.factor, 4)}$`],
          ['Ergebnis', T`$${Q(c.x, c.a, 4)} = ${Q(c.y, c.b, 4)}$`],
        ],
      };
    },
    verify: ({ x, a, b }) => (x * SI[a]) / SI[b],
  },
  {
    level: 2,
    title: 'Flächen, Volumen und Geschwindigkeiten umrechnen',
    range: [1e-6, 2e7],
    positive: ['x'],
    make(r) {
      const c = conv(r, [
        ['m²', 'cm²', 0.02, 3, 0.01], ['cm²', 'm²', 20, 900, 10], ['mm²', 'cm²', 50, 900, 10], ['km²', 'm²', 0.5, 12, 0.5],
        ['l', 'm³', 0.5, 900, 0.5], ['m³', 'l', 0.2, 30, 0.1], ['cm³', 'l', 50, 2000, 50], ['ml', 'm³', 50, 900, 10],
        ['km/h', 'm/s', 18, 180, 9], ['m/s', 'km/h', 2, 40, 0.5],
      ]);
      return {
        params: { x: c.x, a: c.a, b: c.b },
        text: T`Rechne $${Q(c.x, c.a, 4)}$ in $${U(c.b)}$ um.`,
        ask: T`Ergebnis in $${U(c.b)}$`,
        answer: c.y,
        unit: c.b,
        lockUnit: true,
        steps: [
          ['Zusammenhang', T`$1\,${U(c.a)} = ${F(c.factor, 4)}\,${U(c.b)}$ (bei Flächen Faktor², bei Volumen Faktor³; $1\,\mathrm{\tfrac{m}{s}} = 3{,}6\,\mathrm{\tfrac{km}{h}}$)`],
          ['Rechnung', T`$${F(c.x, 4)}\cdot ${F(c.factor, 4)}$`],
          ['Ergebnis', T`$${Q(c.x, c.a, 4)} = ${Q(c.y, c.b, 4)}$`],
        ],
      };
    },
    verify: ({ x, a, b }) => (x * SI[a]) / SI[b],
  },
  {
    level: 3,
    title: 'Rechnen mit Zehnerpotenzen: Lichtweg',
    range: [1e5, 1e14],
    positive: ['t'],
    make(r) {
      const unit = r.pick(['min', 'h', 'd']);
      const t = unit === 'min' ? r.int(2, 59) : unit === 'h' ? r.int(2, 23) : r.int(2, 300);
      const ts = t * UNITS[unit].f;
      const s = (3e8 * ts) / 1000; // km
      return {
        params: { t, ts },
        text: T`Licht breitet sich mit $c = 3{,}0\cdot 10^{8}\,\mathrm{\tfrac{m}{s}}$ aus. Welche Strecke legt es in $${Q(t, unit)}$ zurück? Gib das Ergebnis in km an.`,
        ask: T`$s$ in $\mathrm{km}$ (z. B. als 1,8e7)`,
        answer: s,
        unit: 'km',
        lockUnit: true,
        steps: [
          ['Ansatz', T`$s = c\cdot t$`],
          ['Umrechnen', T`$t = ${Q(t, unit)} = ${Q(ts, 's')}$`],
          ['Einsetzen', T`$s = 3{,}0\cdot 10^{8}\,\mathrm{\tfrac{m}{s}}\cdot ${Q(ts, 's')} = ${Q(s * 1000, 'm')}$`],
          ['Ergebnis', T`$s = ${Q(s, 'km')}$ (durch $10^3$ teilen)`],
        ],
      };
    },
    verify: ({ ts }) => 3e5 * ts,
  },
];
