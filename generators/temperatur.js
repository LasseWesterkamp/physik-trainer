import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Celsius in Kelvin umrechnen',
    range: [0, 2000],
    positive: ['x'],
    make(r) {
      const toK = r.chance(0.6);
      const c = r.int(-200, 900);
      const k = c + 273.15;
      return toK
        ? {
          params: { x: c + 1000, dir: 1 },
          text: T`Rechne $${Q(c, '°C', 4)}$ in Kelvin um.`,
          ask: T`$T$ in $\mathrm{K}$`,
          answer: k,
          unit: 'K',
          lockUnit: true,
          steps: [
            ['Zusammenhang', T`$T/\mathrm{K} = \vartheta/{}^\circ\mathrm{C} + 273{,}15$`],
            ['Rechnung', T`$${F(c, 4)} + 273{,}15 = ${F(k, 5)}$`],
            ['Ergebnis', T`$T = ${Q(k, 'K', 5)}$`],
          ],
        }
        : {
          params: { x: k + 1000, dir: 2 },
          text: T`Rechne $${Q(k, 'K', 5)}$ in Grad Celsius um.`,
          ask: T`$\vartheta$ in ${'°C'}`,
          answer: c,
          unit: '°C',
          lockUnit: true,
          allowZero: true,
          steps: [
            ['Zusammenhang', T`$\vartheta/{}^\circ\mathrm{C} = T/\mathrm{K} - 273{,}15$`],
            ['Rechnung', T`$${F(k, 5)} - 273{,}15 = ${F(c, 4)}$`],
            ['Ergebnis', T`$\vartheta = ${Q(c, '°C', 4)}$`],
          ],
        };
    },
    verify: ({ x, dir }) => (dir === 1 ? x - 1000 + 273.15 : x - 1000 - 273.15),
    allowNegative: true,
    allowZero: true,
  },
  {
    level: 2,
    title: 'Längenausdehnung',
    range: [0.01, 1000],
    positive: ['l0', 'dT', 'a'],
    make(r) {
      const [name, a] = r.pick([['Stahl', 12], ['Aluminium', 23], ['Kupfer', 17], ['Beton', 12], ['Glas', 9]]); // ·10^-6 1/K
      const l0 = r.step(1, 500, 1); // m
      const dT = r.step(10, 60, 5);
      const dl = a * 1e-6 * l0 * dT * 1000; // mm
      return {
        params: { l0, dT, a },
        text: T`Ein Bauteil aus ${name} ($\alpha = ${F(a)}\cdot 10^{-6}\,\mathrm{\tfrac{1}{K}}$) ist $${Q(l0, 'm')}$ lang. Um wie viel Millimeter dehnt es sich aus, wenn die Temperatur um $${Q(dT, 'K')}$ steigt?`,
        ask: T`$\Delta l$ in $\mathrm{mm}$`,
        answer: dl,
        unit: 'mm',
        steps: [
          ['Ansatz', T`$\Delta l = \alpha\cdot l_0\cdot\Delta T$`],
          ['Einsetzen', T`$\Delta l = ${F(a)}\cdot 10^{-6}\,\mathrm{\tfrac1K}\cdot ${Q(l0, 'm')}\cdot ${Q(dT, 'K')} = ${Q(dl / 1000, 'm')}$`],
          ['Ergebnis', T`$\Delta l \approx ${Q(dl, 'mm')}$`],
        ],
      };
    },
    verify: ({ l0, dT, a }) => l0 * 1000 * dT * a * 1e-6,
  },
  {
    level: 3,
    title: 'Gasvolumen bei Erwärmung (konstanter Druck)',
    multi: true,
    range: [0.01, 1000],
    positive: ['V1', 'T1', 'T2'],
    make(r) {
      const V1 = r.step(0.5, 20, 0.5); // l
      const c1 = r.int(-20, 40);
      const c2 = c1 + r.int(20, 200);
      const T1 = c1 + 273.15, T2 = c2 + 273.15;
      const V2 = (V1 * T2) / T1;
      return {
        params: { V1, T1, T2 },
        text: T`Ein Gas nimmt bei $${Q(c1, '°C')}$ das Volumen $${Q(V1, 'l')}$ ein. Es wird bei konstantem Druck auf $${Q(c2, '°C')}$ erwärmt. Welches Volumen hat es dann?`,
        ask: T`$V_2 = \;?$`,
        answer: V2,
        unit: 'l',
        steps: [
          ['In Kelvin', T`$T_1 = ${Q(T1, 'K', 5)}$, $T_2 = ${Q(T2, 'K', 5)}$`],
          ['Ansatz', T`$\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2} \Rightarrow V_2 = V_1\cdot\dfrac{T_2}{T_1}$`],
          ['Einsetzen', T`$V_2 = ${Q(V1, 'l')}\cdot\dfrac{${F(T2, 5)}}{${F(T1, 5)}}$`],
          ['Ergebnis', T`$V_2 \approx ${Q(V2, 'l')}$`],
        ],
      };
    },
    verify: ({ V1, T1, T2 }) => V1 + V1 * (T2 - T1) / T1,
  },
];
