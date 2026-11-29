import { T, F, Q } from '../src/gen-utils.js';

const MU0 = 1.257e-6;

export default [
  {
    level: 1,
    title: 'Stärke von Elektromagneten vergleichen',
    range: [0.005, 200],
    positive: ['N1', 'I1', 'N2', 'I2'],
    make(r) {
      const N1 = r.step(100, 1000, 50), I1 = r.step(0.5, 5, 0.5);
      const N2 = r.step(100, 1000, 50), I2 = r.step(0.5, 5, 0.5);
      const ratio = (N2 * I2) / (N1 * I1);
      return {
        params: { N1, I1, N2, I2 },
        text: T`Zwei gleich lange Spulen ohne Eisenkern: Spule 1 hat $${F(N1)}$ Windungen bei $${Q(I1, 'A')}$, Spule 2 hat $${F(N2)}$ Windungen bei $${Q(I2, 'A')}$. Wievielmal so stark ist das Feld von Spule 2 im Vergleich zu Spule 1?`,
        ask: T`Faktor $B_2/B_1$ (ohne Einheit)`,
        answer: ratio,
        unit: '1',
        steps: [
          ['Idee', T`Bei gleicher Länge gilt $B \sim N\cdot I$`],
          ['Spule 1', T`$N_1 I_1 = ${F(N1)}\cdot ${Q(I1, 'A')} = ${Q(N1 * I1, 'A', 4)}$`],
          ['Spule 2', T`$N_2 I_2 = ${F(N2)}\cdot ${Q(I2, 'A')} = ${Q(N2 * I2, 'A', 4)}$`],
          ['Ergebnis', T`$\dfrac{B_2}{B_1} = ${F(ratio)}$`],
        ],
      };
    },
    verify: ({ N1, I1, N2, I2 }) => (N2 / N1) * (I2 / I1),
  },
  {
    level: 2,
    title: 'Magnetfeld einer langen Spule',
    range: [0.01, 200],
    positive: ['N', 'I', 'l'],
    make(r) {
      const N = r.step(100, 2000, 50);
      const I = r.step(0.1, 5, 0.1);
      const l = r.step(10, 50, 1); // cm
      const B = (MU0 * N * I) / (l / 100) * 1000; // mT
      return {
        params: { N, I, l },
        text: T`Eine lange Spule (ohne Eisenkern) hat $${F(N)}$ Windungen, ist $${Q(l, 'cm')}$ lang und wird von $${Q(I, 'A')}$ durchflossen. Berechne die magnetische Flussdichte im Inneren. ($\mu_0 = 1{,}257\cdot 10^{-6}\,\mathrm{\tfrac{V\,s}{A\,m}}$)`,
        ask: T`$B = \;?$`,
        answer: B,
        unit: 'mT',
        steps: [
          ['Ansatz', T`$B = \mu_0\,\dfrac{N\, I}{l}$`],
          ['Einsetzen', T`$B = 1{,}257\cdot 10^{-6}\,\mathrm{\tfrac{V\,s}{A\,m}}\cdot\dfrac{${F(N)}\cdot ${Q(I, 'A')}}{${Q(l / 100, 'm')}}$`],
          ['Ergebnis', T`$B \approx ${Q(B / 1000, 'T')} = ${Q(B, 'mT')}$`],
        ],
      };
    },
    verify: ({ N, I, l }) => (4e-7 * Math.PI * N * I * 100) / l * 1000 * (1.257e-6 / (4e-7 * Math.PI)),
  },
  {
    level: 3,
    title: 'Erdmagnetfeld: Gesamtfeld und Inklination',
    range: [10, 90],
    positive: ['Bh', 'Bv'],
    make(r) {
      const Bh = r.step(15, 35, 0.5); // µT
      const Bv = r.step(20, 55, 0.5);
      const which = r.pick(['B', 'i']);
      const B = Math.hypot(Bh, Bv);
      const inc = (Math.atan(Bv / Bh) * 180) / Math.PI;
      return {
        params: { Bh, Bv, w: which === 'B' ? 1 : 2 },
        text: T`An einem Ort hat das Erdmagnetfeld die waagerechte Komponente $B_h = ${Q(Bh, 'µT')}$ und die senkrechte Komponente $B_v = ${Q(Bv, 'µT')}$. ${which === 'B' ? 'Wie groß ist die gesamte Flussdichte?' : 'Unter welchem Winkel zur Waagerechten (Inklination) zeigen die Feldlinien in den Boden?'}`,
        ask: which === 'B' ? T`$B = \;?$` : T`$\varphi = \;?$`,
        answer: which === 'B' ? B : inc,
        unit: which === 'B' ? 'µT' : '°',
        steps: [
          ['Idee', T`Die beiden Komponenten stehen senkrecht aufeinander (rechtwinkliges Dreieck)`],
          which === 'B' ? ['Pythagoras', T`$B = \sqrt{B_h^2 + B_v^2}$`] : ['Tangens', T`$\tan\varphi = \dfrac{B_v}{B_h}$`],
          which === 'B'
            ? ['Ergebnis', T`$B = \sqrt{(${F(Bh)})^2 + (${F(Bv)})^2}\,\mu\mathrm{T} \approx ${Q(B, 'µT')}$`]
            : ['Ergebnis', T`$\varphi = \arctan\dfrac{${F(Bv)}}{${F(Bh)}} \approx ${Q(inc, '°')}$`],
        ],
      };
    },
    verify: ({ Bh, Bv, w }) => (w === 1 ? Math.sqrt(Bh * Bh + Bv * Bv) : (Math.atan2(Bv, Bh) * 180) / Math.PI),
  },
];
