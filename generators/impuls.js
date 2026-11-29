import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Impuls berechnen',
    range: [0.01, 1e6],
    positive: ['m', 'v'],
    make(r) {
      const [obj, mlo, mhi, ms, vlo, vhi] = r.pick([
        ['Ein Tennisball', 0.057, 0.06, 0.001, 20, 60], ['Ein Fußball', 0.43, 0.45, 0.01, 5, 30], ['Ein Radfahrer mit Rad', 70, 100, 1, 4, 12], ['Ein Pkw', 900, 2000, 50, 5, 35], ['Ein Lkw', 7000, 30000, 500, 5, 25],
      ]);
      const m = r.step(mlo, mhi, ms);
      const v = r.step(vlo, vhi, 0.5);
      return {
        params: { m, v },
        text: T`${obj} ($m = ${Q(m, 'kg', 3)}$) bewegt sich mit $${Q(v, 'm/s')}$. Wie groß ist sein Impuls?`,
        ask: T`$p = \;?$`,
        answer: m * v,
        unit: 'kg·m/s',
        steps: [
          ['Ansatz', T`$p = m\cdot v$`],
          ['Einsetzen', T`$p = ${Q(m, 'kg', 3)}\cdot ${Q(v, 'm/s')}$`],
          ['Ergebnis', T`$p \approx ${Q(m * v, 'kg·m/s')}$`],
        ],
      };
    },
    verify: ({ m, v }) => v * m,
  },
  {
    level: 2,
    title: 'Unelastischer Stoß',
    range: [0.01, 100],
    positive: ['m1', 'm2', 'v1'],
    make(r) {
      const m1 = r.step(0.2, 5, 0.1);
      const m2 = r.step(0.2, 5, 0.1);
      const v1 = r.step(0.5, 8, 0.5);
      let opposite = r.chance(0.35);
      let v2 = opposite ? -r.step(0.5, Math.max(0.5, (m1 * v1) / m2 * 0.8), 0.5) : 0;
      // Gesamtimpuls soll deutlich von null verschieden bleiben
      if (m1 * v1 + m2 * v2 < 0.15 * m1 * v1) { opposite = false; v2 = 0; }
      const vp = (m1 * v1 + m2 * v2) / (m1 + m2);
      return {
        params: { m1, m2, v1, v2 },
        text: opposite
          ? T`Zwei Wagen bewegen sich auf einer Schiene aufeinander zu: Wagen 1 ($${Q(m1, 'kg')}$) mit $${Q(v1, 'm/s')}$ nach rechts, Wagen 2 ($${Q(m2, 'kg')}$) mit $${Q(-v2, 'm/s')}$ nach links. Sie stoßen vollkommen unelastisch. Mit welcher Geschwindigkeit bewegen sie sich danach (nach rechts positiv)?`
          : T`Ein Wagen ($${Q(m1, 'kg')}$) fährt mit $${Q(v1, 'm/s')}$ auf einen ruhenden Wagen ($${Q(m2, 'kg')}$) und koppelt an (vollkommen unelastischer Stoß). Wie schnell bewegen sich beide danach?`,
        ask: T`$v' = \;?$`,
        answer: vp,
        unit: 'm/s',
        steps: [
          ['Ansatz', T`Impulserhaltung: $m_1 v_1 + m_2 v_2 = (m_1 + m_2)\,v'$`],
          ['Impuls vorher', T`$p = ${F(m1)}\cdot ${F(v1)} + ${F(m2)}\cdot (${F(v2)})\,\mathrm{kg\tfrac{m}{s}} = ${Q(m1 * v1 + m2 * v2, 'kg·m/s', 4)}$`],
          ['Umstellen', T`$v' = \dfrac{p}{m_1 + m_2} = \dfrac{${F(m1 * v1 + m2 * v2, 4)}}{${F(m1 + m2)}}\,\mathrm{\tfrac{m}{s}}$`],
          ['Ergebnis', T`$v' \approx ${Q(vp, 'm/s')}$`],
        ],
      };
    },
    verify: ({ m1, m2, v1, v2 }) => v1 * (m1 / (m1 + m2)) + v2 * (m2 / (m1 + m2)),
  },
  {
    level: 3,
    title: 'Elastischer Stoß gegen einen ruhenden Körper',
    multi: true,
    allowNegative: true,
    range: [0.01, 100],
    positive: ['m1', 'm2', 'v1'],
    make(r) {
      let m1, m2;
      do { m1 = r.step(0.1, 3, 0.1); m2 = r.step(0.1, 3, 0.1); } while (Math.abs(m1 - m2) < 0.15);
      const v1 = r.step(1, 8, 0.5);
      const which = r.pick([1, 2]);
      const v1p = ((m1 - m2) / (m1 + m2)) * v1;
      const v2p = ((2 * m1) / (m1 + m2)) * v1;
      return {
        params: { m1, m2, v1, k: which },
        text: T`Eine Kugel ($m_1 = ${Q(m1, 'kg')}$, $v_1 = ${Q(v1, 'm/s')}$) stößt gerade, zentral und vollkommen elastisch auf eine ruhende Kugel ($m_2 = ${Q(m2, 'kg')}$). Welche Geschwindigkeit hat ${which === 1 ? 'die erste Kugel' : 'die zweite Kugel'} nach dem Stoß? (Ursprüngliche Bewegungsrichtung positiv; ein negatives Vorzeichen heißt Rückprall.)`,
        ask: which === 1 ? T`$v_1' = \;?$` : T`$v_2' = \;?$`,
        answer: which === 1 ? v1p : v2p,
        unit: 'm/s',
        steps: [
          ['Ansätze', T`Impuls: $m_1 v_1 = m_1 v_1' + m_2 v_2'$; Energie: $\tfrac12 m_1 v_1^2 = \tfrac12 m_1 v_1'^2 + \tfrac12 m_2 v_2'^2$`],
          ['Lösung', which === 1 ? T`$v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$` : T`$v_2' = \dfrac{2m_1}{m_1 + m_2}\,v_1$`],
          ['Einsetzen', which === 1 ? T`$v_1' = \dfrac{${F(m1)} - ${F(m2)}}{${F(m1 + m2)}}\cdot ${Q(v1, 'm/s')}$` : T`$v_2' = \dfrac{2\cdot ${F(m1)}}{${F(m1 + m2)}}\cdot ${Q(v1, 'm/s')}$`],
          ['Ergebnis', which === 1 ? T`$v_1' \approx ${Q(v1p, 'm/s')}$` : T`$v_2' \approx ${Q(v2p, 'm/s')}$`],
        ],
      };
    },
    // unabhängig: im Schwerpunktsystem werden Geschwindigkeiten gespiegelt
    verify: ({ m1, m2, v1, k }) => {
      const vs = (m1 * v1) / (m1 + m2);
      return k === 1 ? 2 * vs - v1 : 2 * vs - 0;
    },
  },
];
