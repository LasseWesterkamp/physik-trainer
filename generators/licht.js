import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Reflexionswinkel bestimmen',
    range: [1, 89],
    positive: ['eps'],
    make(r) {
      const eps = r.int(5, 85);
      const alpha = 90 - eps;
      return {
        params: { eps },
        text: T`Ein Lichtstrahl trifft auf einen ebenen Spiegel. Er schließt mit der <b>Spiegelfläche</b> einen Winkel von $${Q(eps, '°')}$ ein. Wie groß ist der Reflexionswinkel?`,
        ask: T`$\alpha' = \;?$`,
        answer: alpha,
        unit: '°',
        steps: [
          ['Achtung', T`Winkel werden zum Lot gemessen, und das Lot steht senkrecht auf dem Spiegel`],
          ['Einfallswinkel', T`$\alpha = 90^\circ - ${Q(eps, '°')} = ${Q(alpha, '°')}$`],
          ['Ergebnis', T`Reflexionsgesetz: $\alpha' = \alpha = ${Q(alpha, '°')}$`],
        ],
      };
    },
    verify: ({ eps }) => 180 - 90 - eps,
  },
  {
    level: 2,
    title: 'Schattengröße mit dem Strahlensatz',
    range: [1, 1000],
    positive: ['G', 'g', 'b'],
    make(r) {
      const G = r.step(5, 40, 1); // cm
      const g = r.step(0.2, 1.5, 0.1); // m
      const b = r.step(g + 0.5, 5, 0.1);
      const S = (G * b) / g;
      return {
        params: { G, g, b },
        text: T`Eine punktförmige Lampe beleuchtet eine $${Q(G, 'cm')}$ hohe Figur, die $${Q(g, 'm')}$ von der Lampe entfernt steht. Die Wand ist $${Q(b, 'm')}$ von der Lampe entfernt. Wie hoch ist der Schatten an der Wand?`,
        ask: T`$S = \;?$`,
        answer: S,
        unit: 'cm',
        steps: [
          ['Ansatz', T`Strahlensatz: $\dfrac{S}{G} = \dfrac{b}{g}$`],
          ['Umstellen', T`$S = G\cdot\dfrac{b}{g}$`],
          ['Einsetzen', T`$S = ${Q(G, 'cm')}\cdot\dfrac{${Q(b, 'm')}}{${Q(g, 'm')}}$`],
          ['Ergebnis', T`$S \approx ${Q(S, 'cm')}$`],
        ],
      };
    },
    verify: ({ G, g, b }) => (b / g) * G,
  },
  {
    level: 3,
    title: 'Entfernung zum Mond per Laserecho',
    range: [3e5, 4.2e5],
    positive: ['t'],
    make(r) {
      const t = r.step(2.4, 2.7, 0.01); // s Laufzeit hin und zurück
      const s = (3e8 * t) / 2 / 1000;
      return {
        params: { t },
        text: T`Ein Laserpuls wird zu einem Reflektor auf dem Mond geschickt. Das reflektierte Licht kommt nach $${Q(t, 's')}$ wieder an. Wie weit ist der Mond entfernt? ($c = 3{,}0\cdot 10^8\,\mathrm{\tfrac{m}{s}}$)`,
        ask: T`$s$ in km`,
        answer: s,
        unit: 'km',
        steps: [
          ['Idee', T`Das Licht legt den Weg zweimal zurück (hin und zurück)`],
          ['Ansatz', T`$s = \dfrac{c\cdot t}{2}$`],
          ['Einsetzen', T`$s = \dfrac{3{,}0\cdot 10^8\,\mathrm{\tfrac{m}{s}}\cdot ${Q(t, 's')}}{2} = ${Q(s * 1000, 'm')}$`],
          ['Ergebnis', T`$s \approx ${Q(s, 'km')}$`],
        ],
      };
    },
    verify: ({ t }) => 150000 * t,
  },
];
