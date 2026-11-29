import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Hebelgesetz an der Wippe',
    range: [0.3, 5],
    positive: ['F1', 'a1', 'F2'],
    make(r) {
      const F1 = r.step(200, 600, 10);
      const F2 = Math.round((F1 * r.float(0.6, 1.6)) / 10) * 10;
      const a1 = r.step(0.8, 2.5, 0.1);
      const a2 = (F1 * a1) / F2;
      return {
        params: { F1, a1, F2 },
        text: T`Auf einer Wippe sitzt links ein Kind (Gewichtskraft $${Q(F1, 'N')}$) im Abstand $${Q(a1, 'm')}$ von der Drehachse. In welchem Abstand muss rechts ein Kind mit $${Q(F2, 'N')}$ sitzen, damit Gleichgewicht herrscht?`,
        ask: T`$a_2 = \;?$`,
        answer: a2,
        unit: 'm',
        steps: [
          ['Ansatz', T`Hebelgesetz: $F_1\, a_1 = F_2\, a_2$`],
          ['Umstellen', T`$a_2 = \dfrac{F_1\, a_1}{F_2}$`],
          ['Einsetzen', T`$a_2 = \dfrac{${Q(F1, 'N')}\cdot ${Q(a1, 'm')}}{${Q(F2, 'N')}}$`],
          ['Ergebnis', T`$a_2 \approx ${Q(a2, 'm')}$`],
        ],
      };
    },
    verify: ({ F1, a1, F2 }) => a1 * (F1 / F2),
  },
  {
    level: 2,
    title: 'Flaschenzug: Kraft und Seilweg',
    multi: true,
    range: [1, 5000],
    positive: ['m', 'n'],
    make(r) {
      const m = r.step(20, 300, 5);
      const n = r.pick([2, 3, 4, 6]);
      const h = r.step(0.5, 4, 0.5);
      const ask = r.pick(['F', 's']);
      const F = (m * 9.81) / n;
      return {
        params: { m, n, h, which: ask === 'F' ? 1 : 2 },
        text: T`Mit einem Flaschenzug mit $${n}$ tragenden Seilstücken wird eine Last der Masse $${Q(m, 'kg')}$ um $${Q(h, 'm')}$ angehoben (ohne Reibung und Rollenmasse). ${ask === 'F' ? 'Mit welcher Kraft muss man am Seil ziehen?' : 'Wie viel Seil muss man dafür ziehen?'}`,
        ask: ask === 'F' ? T`$F = \;?$` : T`$s = \;?$`,
        answer: ask === 'F' ? F : n * h,
        unit: ask === 'F' ? 'N' : 'm',
        steps: ask === 'F'
          ? [
            ['Gewichtskraft', T`$F_G = m\,g = ${Q(m, 'kg')}\cdot ${Q(9.81, 'N/kg')} = ${Q(m * 9.81, 'N', 4)}$`],
            ['Ansatz', T`$F = \dfrac{F_G}{n}$`],
            ['Ergebnis', T`$F = \dfrac{${Q(m * 9.81, 'N', 4)}}{${n}} \approx ${Q(F, 'N')}$`],
          ]
          : [
            ['Ansatz', T`Jedes der $n$ tragenden Seilstücke muss um $h$ kürzer werden: $s = n\cdot h$`],
            ['Einsetzen', T`$s = ${n}\cdot ${Q(h, 'm')}$`],
            ['Ergebnis', T`$s = ${Q(n * h, 'm')}$ (goldene Regel: $F\cdot s = F_G\cdot h$)`],
          ],
      };
    },
    verify: ({ m, n, h, which }) => (which === 1 ? (m * 9.81) / n : (m * 9.81 * h) / ((m * 9.81) / n)),
  },
  {
    level: 3,
    title: 'Schubkarre (einseitiger Hebel)',
    range: [10, 2000],
    positive: ['m', 'aL', 'aK'],
    make(r) {
      const m = r.step(30, 120, 5);
      const aL = r.step(0.2, 0.6, 0.05);
      const aK = r.step(1.1, 1.6, 0.05);
      const F = (m * 9.81 * aL) / aK;
      return {
        params: { m, aL, aK },
        text: T`In einer Schubkarre liegt Sand der Masse $${Q(m, 'kg')}$. Sein Schwerpunkt liegt $${Q(aL, 'm')}$ waagerecht von der Radachse entfernt, die Griffe $${Q(aK, 'm')}$. Mit welcher Kraft muss man an den Griffen nach oben ziehen, um die Schubkarre waagerecht zu halten?`,
        ask: T`$F = \;?$`,
        answer: F,
        unit: 'N',
        steps: [
          ['Gewichtskraft', T`$F_G = m\, g = ${Q(m * 9.81, 'N', 4)}$`],
          ['Hebelgesetz', T`$F\cdot a_K = F_G\cdot a_L$ (Drehachse = Rad)`],
          ['Umstellen', T`$F = F_G\cdot\dfrac{a_L}{a_K} = ${Q(m * 9.81, 'N', 4)}\cdot\dfrac{${Q(aL, 'm')}}{${Q(aK, 'm')}}$`],
          ['Ergebnis', T`$F \approx ${Q(F, 'N')}$`],
        ],
      };
    },
    verify: ({ m, aL, aK }) => 9.81 * m * (aL / aK),
  },
];
