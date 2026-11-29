import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Brechkraft einer Linse',
    range: [0.5, 100],
    positive: ['f'],
    make(r) {
      const f = r.pick([2, 4, 5, 8, 10, 12.5, 20, 25, 40, 50, 80, 100, 200]); // cm
      const D = 100 / f;
      return {
        params: { f },
        text: T`Eine Sammellinse hat die Brennweite $f = ${Q(f, 'cm')}$. Welche Brechkraft hat sie?`,
        ask: T`$D = \;?$`,
        answer: D,
        unit: 'dpt',
        steps: [
          ['Ansatz', T`$D = \dfrac{1}{f}$ mit $f$ in Metern`],
          ['Umrechnen', T`$f = ${Q(f / 100, 'm')}$`],
          ['Ergebnis', T`$D = \dfrac{1}{${Q(f / 100, 'm')}} = ${Q(D, 'dpt')}$`],
        ],
      };
    },
    verify: ({ f }) => 1 / (f / 100),
  },
  {
    level: 2,
    title: 'Bildweite mit der Linsengleichung',
    range: [1, 1000],
    positive: ['f', 'g'],
    make(r) {
      const f = r.step(5, 30, 1);
      const g = r.step(f * 1.2, f * 5, 1);
      const b = 1 / (1 / f - 1 / g);
      return {
        params: { f, g },
        text: T`Ein Gegenstand steht $g = ${Q(g, 'cm')}$ vor einer Sammellinse mit der Brennweite $f = ${Q(f, 'cm')}$. In welchem Abstand hinter der Linse entsteht ein scharfes Bild?`,
        ask: T`$b = \;?$`,
        answer: b,
        unit: 'cm',
        steps: [
          ['Ansatz', T`$\dfrac1f = \dfrac1g + \dfrac1b \Rightarrow \dfrac1b = \dfrac1f - \dfrac1g$`],
          ['Einsetzen', T`$\dfrac1b = \dfrac{1}{${F(f)}\,\mathrm{cm}} - \dfrac{1}{${F(g)}\,\mathrm{cm}} \approx ${F(1 / f - 1 / g, 4)}\,\mathrm{cm^{-1}}$`],
          ['Kehrwert', T`$b \approx ${Q(b, 'cm')}$`],
        ],
      };
    },
    verify: ({ f, g }) => (f * g) / (g - f),
  },
  {
    level: 3,
    title: 'Bildgröße beim Projektor',
    multi: true,
    range: [1, 1000],
    positive: ['f', 'G', 'b'],
    make(r) {
      const f = r.step(5, 15, 0.5); // cm
      const bm = r.step(1.5, 6, 0.5); // m Abstand Linse–Leinwand
      const G = r.step(2, 4, 0.2); // cm Bildchengröße
      const b = bm * 100;
      const g = 1 / (1 / f - 1 / b);
      const B = (G * b) / g; // cm
      return {
        params: { f, G, b },
        text: T`Ein Projektor hat ein Objektiv mit $f = ${Q(f, 'cm')}$. Die Leinwand ist $${Q(bm, 'm')}$ vom Objektiv entfernt. Das Bild auf dem Display im Projektor ist $${Q(G, 'cm')}$ hoch. Wie hoch wird das scharfe Bild auf der Leinwand?`,
        ask: T`$B = \;?$`,
        answer: B,
        unit: 'cm',
        steps: [
          ['Gegenstandsweite', T`$\dfrac1g = \dfrac1f - \dfrac1b \Rightarrow g = \left(\dfrac{1}{${F(f)}} - \dfrac{1}{${F(b)}}\right)^{-1}\mathrm{cm} \approx ${Q(g, 'cm', 4)}$`],
          ['Abbildungsmaßstab', T`$\dfrac{B}{G} = \dfrac{b}{g} \approx ${F(b / g, 4)}$`],
          ['Ergebnis', T`$B = G\cdot\dfrac{b}{g} \approx ${Q(B, 'cm')}$`],
        ],
      };
    },
    // unabhängig: B/G = b/g = b/f − 1
    verify: ({ f, G, b }) => G * (b / f - 1),
  },
];
