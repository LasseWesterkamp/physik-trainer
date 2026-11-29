import { T, F, Q } from '../src/gen-utils.js';

const STOFFE = [['Wasser', 1.33], ['Glas', 1.5], ['Flintglas', 1.62], ['Plexiglas', 1.49], ['Diamant', 2.42], ['Ethanol', 1.36]];
const deg = (x) => (x * Math.PI) / 180;
const rad2deg = (x) => (x * 180) / Math.PI;

export default [
  {
    level: 1,
    title: 'Lichtgeschwindigkeit in einem Stoff',
    range: [1e5, 3e5],
    positive: ['n'],
    make(r) {
      const [name, n] = r.pick(STOFFE);
      const c = 300000 / n;
      return {
        params: { n },
        text: T`Wie schnell breitet sich Licht in ${name} ($n = ${F(n)}$) aus? ($c = 300\,000\,\mathrm{\tfrac{km}{s}}$)`,
        ask: T`$c_\text{Stoff}$ in $\mathrm{\tfrac{km}{s}}$`,
        answer: c,
        unit: 'km/s',
        steps: [
          ['Ansatz', T`$c_\text{Stoff} = \dfrac{c}{n}$`],
          ['Einsetzen', T`$c_\text{Stoff} = \dfrac{300\,000\,\mathrm{\tfrac{km}{s}}}{${F(n)}}$`],
          ['Ergebnis', T`$c_\text{Stoff} \approx ${Q(c, 'km/s')}$`],
        ],
      };
    },
    verify: ({ n }) => 3e8 / n / 1000,
  },
  {
    level: 2,
    title: 'Brechungswinkel berechnen',
    range: [1, 89],
    positive: ['a', 'n'],
    make(r) {
      const [name, n] = r.pick(STOFFE);
      const a = r.int(10, 80);
      const b = rad2deg(Math.asin(Math.sin(deg(a)) / n));
      return {
        params: { a, n },
        text: T`Ein Lichtstrahl fällt aus Luft ($n_1 = 1{,}00$) unter dem Einfallswinkel $\alpha = ${Q(a, '°')}$ auf ${name} ($n_2 = ${F(n)}$). Berechne den Brechungswinkel.`,
        ask: T`$\beta = \;?$`,
        answer: b,
        unit: '°',
        steps: [
          ['Ansatz', T`$n_1\sin\alpha = n_2\sin\beta$`],
          ['Umstellen', T`$\sin\beta = \dfrac{n_1\sin\alpha}{n_2} = \dfrac{\sin ${F(a)}^\circ}{${F(n)}} \approx ${F(Math.sin(deg(a)) / n, 4)}$`],
          ['Ergebnis', T`$\beta \approx ${Q(b, '°')}$ (kleiner als $\alpha$: zum Lot hin)`],
        ],
      };
    },
    verify: ({ a, n }) => rad2deg(Math.atan2(Math.sin(deg(a)) / n, Math.sqrt(1 - (Math.sin(deg(a)) / n) ** 2))),
  },
  {
    level: 3,
    title: 'Grenzwinkel der Totalreflexion',
    multi: true,
    range: [20, 70],
    positive: ['a', 'b'],
    make(r) {
      // Brechzahl wird erst aus einer Messung bestimmt
      const n = r.step(1.3, 2.0, 0.01);
      const a = r.int(20, 70);
      const b = +rad2deg(Math.asin(Math.sin(deg(a)) / n)).toFixed(1);
      const nm = Math.sin(deg(a)) / Math.sin(deg(b));
      const g = rad2deg(Math.asin(1 / nm));
      return {
        params: { a, b },
        text: T`Ein Lichtstrahl fällt aus Luft unter $\alpha = ${Q(a, '°')}$ auf einen durchsichtigen Kunststoff und wird unter $\beta = ${Q(b, '°', 3)}$ gebrochen. Ab welchem Einfallswinkel tritt beim Übergang vom Kunststoff in Luft Totalreflexion auf?`,
        ask: T`$\alpha_G = \;?$`,
        answer: g,
        unit: '°',
        steps: [
          ['Brechzahl', T`$n = \dfrac{\sin\alpha}{\sin\beta} = \dfrac{\sin ${F(a)}^\circ}{\sin ${F(b)}^\circ} \approx ${F(nm, 4)}$`],
          ['Ansatz', T`Grenzwinkel (Kunststoff → Luft): $\sin\alpha_G = \dfrac{1}{n}$`],
          ['Einsetzen', T`$\sin\alpha_G = \dfrac{1}{${F(nm, 4)}} \approx ${F(1 / nm, 4)}$`],
          ['Ergebnis', T`$\alpha_G \approx ${Q(g, '°')}$`],
        ],
      };
    },
    verify: ({ a, b }) => rad2deg(Math.asin(Math.sin(deg(b)) / Math.sin(deg(a)))),
  },
];
