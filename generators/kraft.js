import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Gewichtskraft berechnen',
    range: [0.02, 2000],
    positive: ['m', 'g'],
    make(r) {
      const [ort, g] = r.pick([['der Erde', 9.81], ['der Erde', 9.81], ['dem Mond', 1.62], ['dem Mars', 3.71]]);
      const unit = r.pick(['kg', 'g', 'kg']);
      const m = unit === 'kg' ? r.step(0.5, 120, 0.5) : r.step(20, 900, 10);
      const mkg = unit === 'kg' ? m : m / 1000;
      return {
        params: { mkg, g, m },
        text: T`Welche Gewichtskraft wirkt auf ${ort} ($g = ${Q(g, 'N/kg')}$) auf einen Körper der Masse $${Q(m, unit)}$?`,
        ask: T`$F_G = \;?$`,
        answer: mkg * g,
        unit: 'N',
        steps: [
          ['Ansatz', T`$F_G = m\cdot g$`],
          ['Einsetzen', T`$F_G = ${Q(mkg, 'kg', 4)}\cdot ${Q(g, 'N/kg')}$`],
          ['Ergebnis', T`$F_G \approx ${Q(mkg * g, 'N')}$`],
        ],
      };
    },
    verify: ({ m, g, mkg }) => (mkg === m ? m : m / 1000) * g,
  },
  {
    level: 2,
    title: 'Hookesches Gesetz',
    range: [0.1, 5000],
    positive: ['D', 'F'],
    make(r) {
      const D = r.step(10, 500, 10);
      const F = r.step(0.5, 30, 0.5);
      const s = (F / D) * 100; // cm
      return {
        params: { D, F },
        text: T`Eine Schraubenfeder hat die Federkonstante $D = ${Q(D, 'N/m')}$. Um wie viel verlängert sie sich, wenn man mit $${Q(F, 'N')}$ an ihr zieht? Gib das Ergebnis in cm an.`,
        ask: T`$s$ in $\mathrm{cm}$`,
        answer: s,
        unit: 'cm',
        steps: [
          ['Ansatz', T`$F = D\cdot s \;\Rightarrow\; s = \dfrac{F}{D}$`],
          ['Einsetzen', T`$s = \dfrac{${Q(F, 'N')}}{${Q(D, 'N/m')}} = ${Q(F / D, 'm', 4)}$`],
          ['Ergebnis', T`$s \approx ${Q(s, 'cm')}$`],
        ],
      };
    },
    verify: ({ D, F }) => (100 * F) / D,
  },
  {
    level: 3,
    title: 'Federkraftmesser auf dem Mond',
    multi: true,
    range: [0.05, 100],
    positive: ['sE', 'm'],
    make(r) {
      const m = r.step(100, 1000, 50); // g
      const sE = r.step(2, 20, 0.5); // cm Verlängerung auf der Erde
      const D = (m / 1000) * 9.81 / (sE / 100);
      const sM = ((m / 1000) * 1.62) / D * 100;
      return {
        params: { m, sE },
        text: T`Hängt man ein Wägestück mit $m = ${Q(m, 'g')}$ auf der Erde an eine Feder, verlängert sie sich um $${Q(sE, 'cm')}$. Um wie viel verlängert sich dieselbe Feder mit demselben Wägestück auf dem Mond ($g_M = ${Q(1.62, 'N/kg')}$)?`,
        ask: T`$s_M = \;?$`,
        answer: sM,
        unit: 'cm',
        steps: [
          ['Federkonstante', T`$D = \dfrac{m\,g_E}{s_E} = \dfrac{${Q(m / 1000, 'kg')}\cdot ${Q(9.81, 'N/kg')}}{${Q(sE / 100, 'm')}} \approx ${Q(D, 'N/m')}$`],
          ['Kraft auf dem Mond', T`$F_M = m\, g_M = ${Q(m / 1000, 'kg')}\cdot ${Q(1.62, 'N/kg')} \approx ${Q((m / 1000) * 1.62, 'N')}$`],
          ['Verlängerung', T`$s_M = \dfrac{F_M}{D} \approx ${Q(sM / 100, 'm')}$`],
          ['Ergebnis', T`$s_M \approx ${Q(sM, 'cm')}$ (kürzer: $s_M = s_E\cdot \tfrac{g_M}{g_E}$)`],
        ],
      };
    },
    verify: ({ sE }) => (sE * 1.62) / 9.81,
  },
];
