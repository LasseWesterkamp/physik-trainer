import { T, F, Q } from '../src/gen-utils.js';

const STOFFE = [['Wasser', 4190], ['Aluminium', 900], ['Eisen', 450], ['Kupfer', 385], ['Öl', 1970], ['Glas', 800]];

export default [
  {
    level: 1,
    title: 'Benötigte Wärme berechnen',
    range: [0.05, 1e5],
    positive: ['m', 'dT', 'c'],
    make(r) {
      const [name, c] = r.pick(STOFFE);
      const m = r.step(0.1, 10, 0.1);
      const dT = r.step(5, 80, 1);
      const Qk = (c * m * dT) / 1000;
      return {
        params: { m, dT, c },
        text: T`Wie viel Wärme braucht man, um $${Q(m, 'kg')}$ ${name} ($c = ${Q(c, 'J/(kg·K)', 4)}$) um $${Q(dT, 'K')}$ zu erwärmen? Gib das Ergebnis in kJ an.`,
        ask: T`$Q$ in $\mathrm{kJ}$`,
        answer: Qk,
        unit: 'kJ',
        steps: [
          ['Ansatz', T`$Q = c\cdot m\cdot\Delta T$`],
          ['Einsetzen', T`$Q = ${Q(c, 'J/(kg·K)', 4)}\cdot ${Q(m, 'kg')}\cdot ${Q(dT, 'K')} = ${Q(Qk * 1000, 'J', 4)}$`],
          ['Ergebnis', T`$Q \approx ${Q(Qk, 'kJ')}$`],
        ],
      };
    },
    verify: ({ m, dT, c }) => (m * c * dT) * 1e-3,
  },
  {
    level: 2,
    title: 'Temperaturerhöhung durch zugeführte Wärme',
    range: [0.5, 500],
    positive: ['Qk', 'm', 'c'],
    make(r) {
      const [name, c] = r.pick(STOFFE);
      const m = r.step(0.2, 5, 0.1);
      const dT0 = r.step(5, 60, 1);
      const Qk = Math.round((c * m * dT0) / 1000);
      const dT = (Qk * 1000) / (c * m);
      return {
        params: { Qk, m, c },
        text: T`Einem Körper aus ${name} ($m = ${Q(m, 'kg')}$, $c = ${Q(c, 'J/(kg·K)', 4)}$) wird die Wärme $Q = ${Q(Qk, 'kJ', 4)}$ zugeführt. Um wie viel steigt seine Temperatur?`,
        ask: T`$\Delta T = \;?$`,
        answer: dT,
        unit: 'K',
        delta: true,
        steps: [
          ['Ansatz', T`$Q = c\, m\,\Delta T \Rightarrow \Delta T = \dfrac{Q}{c\, m}$`],
          ['Einsetzen', T`$\Delta T = \dfrac{${Q(Qk * 1000, 'J', 4)}}{${Q(c, 'J/(kg·K)', 4)}\cdot ${Q(m, 'kg')}}$`],
          ['Ergebnis', T`$\Delta T \approx ${Q(dT, 'K')}$`],
        ],
      };
    },
    verify: ({ Qk, m, c }) => Qk / ((c / 1000) * m),
  },
  {
    level: 3,
    title: 'Mischungstemperatur',
    multi: true,
    range: [1, 100],
    positive: ['m1', 'm2', 'c2'],
    make(r) {
      const hot = r.pick([['ein Eisenstück', 450], ['ein Kupferstück', 385], ['ein Aluminiumstück', 900], ['heißes Wasser', 4190]]);
      const m1 = r.step(0.1, 2, 0.05); // heißer Körper
      const t1 = hot[1] === 4190 ? r.int(50, 95) : r.int(60, 300);
      let m2 = r.step(0.2, 3, 0.1); // Wasser
      const t2 = r.int(10, 25);
      const c1 = hot[1];
      const c2 = 4190;
      // Das Wasser darf nicht sieden: notfalls mehr Wasser nehmen (Mischung ≤ 85 °C)
      const need = (c1 * m1 * (t1 - 85)) / (c2 * (85 - t2));
      if (m2 < need) m2 = Math.ceil(need * 10) / 10;
      const tm = (c1 * m1 * t1 + c2 * m2 * t2) / (c1 * m1 + c2 * m2);
      return {
        params: { m1, t1, c1, m2, t2, c2 },
        text: T`In ein Gefäß mit $${Q(m2, 'kg')}$ Wasser von $${Q(t2, '°C')}$ wird ${hot[0]} ($m = ${Q(m1, 'kg')}$, $c = ${Q(c1, 'J/(kg·K)', 4)}$) mit der Temperatur $${Q(t1, '°C')}$ gegeben. Welche Mischungstemperatur stellt sich ein (ohne Wärmeverluste)?`,
        ask: T`$\vartheta_M = \;?$`,
        answer: tm,
        unit: '°C',
        steps: [
          ['Energiebilanz', T`$c_1 m_1 (\vartheta_1 - \vartheta_M) = c_2 m_2 (\vartheta_M - \vartheta_2)$`],
          ['Umstellen', T`$\vartheta_M = \dfrac{c_1 m_1 \vartheta_1 + c_2 m_2 \vartheta_2}{c_1 m_1 + c_2 m_2}$`],
          ['Einsetzen', T`$\vartheta_M = \dfrac{${F(c1 * m1, 4)}\cdot ${F(t1)} + ${F(c2 * m2, 4)}\cdot ${F(t2)}}{${F(c1 * m1, 4)} + ${F(c2 * m2, 4)}}\,{}^\circ\mathrm{C}$`],
          ['Ergebnis', T`$\vartheta_M \approx ${Q(tm, '°C')}$`],
        ],
      };
    },
    // unabhängig: Bisektion der Energiebilanz
    verify: ({ m1, t1, c1, m2, t2, c2 }) => {
      let lo = t2, hi = t1;
      const f = (t) => c1 * m1 * (t1 - t) - c2 * m2 * (t - t2);
      for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; (f(m) > 0 ? (lo = m) : (hi = m)); }
      return (lo + hi) / 2;
    },
  },
];
