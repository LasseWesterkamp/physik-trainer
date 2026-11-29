import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Widerstand aus Spannung und Stromstärke',
    range: [1, 1e5],
    positive: ['U', 'I'],
    make(r) {
      const R0 = r.pick([10, 22, 47, 68, 100, 150, 220, 330, 470, 1000]);
      const U = r.pick([1.5, 3, 4.5, 6, 9, 12, 24]);
      const I = +(U / R0).toPrecision(2);
      const R = U / I;
      return {
        params: { U, I },
        text: T`An einem Widerstand liegt die Spannung $${Q(U, 'V')}$; dabei fließt ein Strom von $${Q(I, 'A')}$. Wie groß ist der Widerstand?`,
        ask: T`$R = \;?$`,
        answer: R,
        unit: 'Ω',
        steps: [
          ['Ansatz', T`$R = \dfrac{U}{I}$`],
          ['Einsetzen', T`$R = \dfrac{${Q(U, 'V')}}{${Q(I, 'A')}}$`],
          ['Ergebnis', T`$R \approx ${Q(R, 'Ω')}$`],
        ],
      };
    },
    verify: ({ U, I }) => U / I,
  },
  {
    level: 2,
    title: 'Stromstärke mit kΩ und mA',
    range: [0.01, 1000],
    positive: ['U', 'R'],
    make(r) {
      const R = r.pick([1, 1.5, 2.2, 3.3, 4.7, 6.8, 10, 22, 47]); // kΩ
      const U = r.step(1.5, 30, 0.5);
      const I = U / R; // mA
      return {
        params: { U, R },
        text: T`Ein Widerstand mit $R = ${Q(R, 'kΩ')}$ liegt an $U = ${Q(U, 'V')}$. Welche Stromstärke fließt? Gib das Ergebnis in mA an.`,
        ask: T`$I$ in $\mathrm{mA}$`,
        answer: I,
        unit: 'mA',
        steps: [
          ['Ansatz', T`$I = \dfrac{U}{R}$`],
          ['Umrechnen', T`$R = ${Q(R, 'kΩ')} = ${Q(R * 1000, 'Ω')}$`],
          ['Einsetzen', T`$I = \dfrac{${Q(U, 'V')}}{${Q(R * 1000, 'Ω')}} = ${Q(I / 1000, 'A')}$`],
          ['Ergebnis', T`$I \approx ${Q(I, 'mA')}$ (Merke: V/kΩ = mA)`],
        ],
      };
    },
    verify: ({ U, R }) => (U / (R * 1000)) * 1000,
  },
  {
    level: 3,
    title: 'Widerstand eines Drahtes',
    multi: true,
    range: [0.001, 5000],
    positive: ['l', 'd', 'rho'],
    make(r) {
      const [name, rho] = r.pick([['Kupfer', 0.017], ['Aluminium', 0.028], ['Konstantan', 0.5], ['Eisen', 0.1]]);
      const l = r.step(1, 100, 1);
      const d = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]);
      const A = (Math.PI * d * d) / 4;
      const R = (rho * l) / A;
      return {
        params: { l, d, rho },
        text: T`Ein Draht aus ${name} ($\rho = ${F(rho)}\,\mathrm{\tfrac{\Omega\,mm^2}{m}}$) ist $${Q(l, 'm')}$ lang und hat den Durchmesser $d = ${Q(d, 'mm')}$. Berechne seinen Widerstand.`,
        ask: T`$R = \;?$`,
        answer: R,
        unit: 'Ω',
        steps: [
          ['Querschnitt', T`$A = \pi\dfrac{d^2}{4} = \pi\cdot\dfrac{(${F(d)}\,\mathrm{mm})^2}{4} \approx ${F(A, 4)}\,\mathrm{mm^2}$`],
          ['Ansatz', T`$R = \rho\cdot\dfrac{l}{A}$`],
          ['Einsetzen', T`$R = ${F(rho)}\,\mathrm{\tfrac{\Omega\,mm^2}{m}}\cdot\dfrac{${Q(l, 'm')}}{${F(A, 4)}\,\mathrm{mm^2}}$`],
          ['Ergebnis', T`$R \approx ${Q(R, 'Ω')}$`],
        ],
      };
    },
    // unabhängig in SI-Einheiten: ρ in Ωm, A in m²
    verify: ({ l, d, rho }) => (rho * 1e-6 * l) / (Math.PI * (d * 1e-3 / 2) ** 2),
  },
];
