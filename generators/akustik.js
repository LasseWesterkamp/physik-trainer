import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Wellenlänge eines Tons',
    range: [0.01, 25],
    positive: ['f'],
    make(r) {
      const f = r.pick([20, 50, 100, 220, 262, 330, 440, 523, 880, 1000, 2000, 5000, 10000, 15000]);
      const lam = 343 / f;
      return {
        params: { f },
        text: T`Ein Lautsprecher erzeugt einen Ton mit $f = ${Q(f, 'Hz', 5)}$. Wie groß ist die Wellenlänge in Luft ($c = 343\,\mathrm{\tfrac{m}{s}}$)?`,
        ask: T`$\lambda = \;?$`,
        answer: lam,
        unit: 'm',
        steps: [
          ['Ansatz', T`$c = \lambda\cdot f \Rightarrow \lambda = \dfrac{c}{f}$`],
          ['Einsetzen', T`$\lambda = \dfrac{343\,\mathrm{\tfrac{m}{s}}}{${Q(f, 'Hz', 5)}}$`],
          ['Ergebnis', T`$\lambda \approx ${Q(lam, 'm')}$`],
        ],
      };
    },
    verify: ({ f }) => 343 * (1 / f),
  },
  {
    level: 2,
    title: 'Entfernung aus Echo oder Echolot',
    range: [5, 12000],
    positive: ['t', 'c'],
    make(r) {
      const [ctx, c, lo, hi, st] = r.pick([
        ['Ein Wanderer ruft gegen eine Felswand und hört das Echo', 343, 0.4, 4, 0.1],
        ['Ein Echolot sendet einen Ultraschallimpuls zum Meeresboden; das Echo kommt', 1480, 0.02, 8, 0.01],
      ]);
      const t = r.step(lo, hi, st);
      const s = (c * t) / 2;
      return {
        params: { t, c },
        text: T`${ctx} nach $${Q(t, 's')}$ (${c === 343 ? 'in Luft' : 'in Wasser'}: $c = ${Q(c, 'm/s')}$). Wie groß ist die Entfernung?`,
        ask: T`$s = \;?$`,
        answer: s,
        unit: 'm',
        steps: [
          ['Idee', T`Der Schall läuft hin und zurück: Weg $2s$`],
          ['Ansatz', T`$2s = c\cdot t \Rightarrow s = \dfrac{c\, t}{2}$`],
          ['Ergebnis', T`$s = \dfrac{${Q(c, 'm/s')}\cdot ${Q(t, 's')}}{2} \approx ${Q(s, 'm')}$`],
        ],
      };
    },
    verify: ({ t, c }) => c * (t / 2),
  },
  {
    level: 3,
    title: 'Schall in Schiene und Luft',
    multi: true,
    range: [50, 20000],
    positive: ['dt'],
    make(r) {
      const cS = 5100;
      const cL = 343;
      const dt = r.step(0.3, 5, 0.1);
      const s = dt / (1 / cL - 1 / cS);
      return {
        params: { dt },
        text: T`Am Ende einer langen Stahlschiene schlägt jemand mit einem Hammer darauf. Am anderen Ende hört man den Schall durch die Schiene ($c_S = 5100\,\mathrm{\tfrac{m}{s}}$) $${Q(dt, 's')}$ früher als durch die Luft ($c_L = 343\,\mathrm{\tfrac{m}{s}}$). Wie lang ist die Schiene?`,
        ask: T`$s = \;?$`,
        answer: s,
        unit: 'm',
        steps: [
          ['Laufzeiten', T`$t_L = \dfrac{s}{c_L}$, $t_S = \dfrac{s}{c_S}$`],
          ['Ansatz', T`$\Delta t = t_L - t_S = s\left(\dfrac{1}{c_L} - \dfrac{1}{c_S}\right)$`],
          ['Umstellen', T`$s = \dfrac{\Delta t}{\frac{1}{c_L} - \frac{1}{c_S}} = \dfrac{${Q(dt, 's')}}{${F(1 / cL - 1 / cS, 4)}\,\mathrm{\tfrac{s}{m}}}$`],
          ['Ergebnis', T`$s \approx ${Q(s, 'm')}$`],
        ],
      };
    },
    verify: ({ dt }) => (dt * 343 * 5100) / (5100 - 343),
  },
];
