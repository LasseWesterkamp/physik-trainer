import { T, F, Q } from '../src/gen-utils.js';

const g = 9.81;
const rad = (d) => (d * Math.PI) / 180;

export default [
  {
    level: 1,
    title: 'Grundgleichung F = m · a',
    range: [0.01, 1e5],
    positive: ['m', 'x'],
    make(r) {
      const kind = r.pick(['a', 'F']);
      const m = r.pick([r.step(0.5, 20, 0.5), r.step(500, 2000, 50)]);
      if (kind === 'a') {
        const Fk = r.step(1, m > 100 ? 8000 : 100, 1);
        return {
          params: { m, x: Fk, k: 1 },
          text: T`Auf einen Körper der Masse $${Q(m, 'kg', 4)}$ wirkt die resultierende Kraft $${Q(Fk, 'N', 4)}$. Wie groß ist seine Beschleunigung?`,
          ask: T`$a = \;?$`,
          answer: Fk / m,
          unit: 'm/s²',
          steps: [
            ['Ansatz', T`$F = m\cdot a \Rightarrow a = \dfrac{F}{m}$`],
            ['Einsetzen', T`$a = \dfrac{${Q(Fk, 'N', 4)}}{${Q(m, 'kg', 4)}}$`],
            ['Ergebnis', T`$a \approx ${Q(Fk / m, 'm/s²')}$`],
          ],
        };
      }
      const a = r.step(0.5, 8, 0.5);
      return {
        params: { m, x: a, k: 2 },
        text: T`Welche resultierende Kraft ist nötig, um einen Körper der Masse $${Q(m, 'kg', 4)}$ mit $${Q(a, 'm/s²')}$ zu beschleunigen?`,
        ask: T`$F = \;?$`,
        answer: m * a,
        unit: 'N',
        steps: [
          ['Ansatz', T`$F = m\cdot a$`],
          ['Einsetzen', T`$F = ${Q(m, 'kg', 4)}\cdot ${Q(a, 'm/s²')}$`],
          ['Ergebnis', T`$F = ${Q(m * a, 'N', 4)}$`],
        ],
      };
    },
    verify: ({ m, x, k }) => (k === 1 ? x / m : x * m),
  },
  {
    level: 2,
    title: 'Hangabtriebs- und Normalkraft',
    range: [0.1, 1e5],
    positive: ['m', 'a'],
    make(r) {
      const m = r.step(1, 200, 1);
      const a = r.step(5, 60, 1);
      const which = r.pick(['H', 'N']);
      const FG = m * g;
      const ans = which === 'H' ? FG * Math.sin(rad(a)) : FG * Math.cos(rad(a));
      return {
        params: { m, a, k: which === 'H' ? 1 : 2 },
        text: T`Ein Körper der Masse $${Q(m, 'kg')}$ liegt auf einer schiefen Ebene mit dem Neigungswinkel $\alpha = ${Q(a, '°')}$. Wie groß ist die ${which === 'H' ? 'Hangabtriebskraft' : 'Normalkraft'}?`,
        ask: which === 'H' ? T`$F_H = \;?$` : T`$F_N = \;?$`,
        answer: ans,
        unit: 'N',
        steps: [
          ['Gewichtskraft', T`$F_G = m g = ${Q(FG, 'N', 4)}$`],
          ['Zerlegung', which === 'H' ? T`$F_H = F_G\sin\alpha$ (parallel zur Ebene)` : T`$F_N = F_G\cos\alpha$ (senkrecht zur Ebene)`],
          ['Ergebnis', T`$${which === 'H' ? 'F_H' : 'F_N'} = ${Q(FG, 'N', 4)}\cdot ${which === 'H' ? '\\sin' : '\\cos'} ${F(a)}^\circ \approx ${Q(ans, 'N')}$`],
        ],
      };
    },
    // unabhängig über tan: F_H = F_G·tan/√(1+tan²), F_N = F_G/√(1+tan²)
    verify: ({ m, a, k }) => {
      const t = Math.tan(rad(a));
      const n = Math.sqrt(1 + t * t);
      return k === 1 ? (m * g * t) / n : (m * g) / n;
    },
  },
  {
    level: 3,
    title: 'Rutschen mit Gleitreibung',
    multi: true,
    range: [0.05, 10],
    positive: ['a', 'mu'],
    make(r) {
      let a, mu;
      do {
        a = r.step(15, 50, 1);
        mu = r.step(0.05, 0.6, 0.01);
      } while (Math.tan(rad(a)) - mu < 0.08);
      const acc = g * (Math.sin(rad(a)) - mu * Math.cos(rad(a)));
      return {
        params: { a, mu },
        text: T`Ein Schlitten rutscht eine Piste mit $\alpha = ${Q(a, '°')}$ Gefälle hinunter. Die Gleitreibungszahl beträgt $\mu_G = ${F(mu)}$. Mit welcher Beschleunigung rutscht er?`,
        ask: T`$a = \;?$`,
        answer: acc,
        unit: 'm/s²',
        steps: [
          ['Kräfte', T`$F_H = mg\sin\alpha$ (abwärts), $F_R = \mu_G mg\cos\alpha$ (bremsend)`],
          ['Grundgleichung', T`$m a = mg\sin\alpha - \mu_G mg\cos\alpha$`],
          ['Masse kürzen', T`$a = g(\sin\alpha - \mu_G\cos\alpha)$`],
          ['Ergebnis', T`$a = ${Q(g, 'm/s²')}\cdot(\sin ${F(a)}^\circ - ${F(mu)}\cdot\cos ${F(a)}^\circ) \approx ${Q(acc, 'm/s²')}$`],
        ],
      };
    },
    verify: ({ a, mu }) => g * Math.cos(rad(a)) * (Math.tan(rad(a)) - mu),
  },
];
