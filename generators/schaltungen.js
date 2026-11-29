import { T, F, Q } from '../src/gen-utils.js';

const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, 100, 120, 150, 220, 330, 470];

export default [
  {
    level: 1,
    title: 'Ersatzwiderstand in Reihe',
    range: [10, 5000],
    positive: ['R1', 'R2', 'R3'],
    make(r) {
      const R1 = r.pick(E12), R2 = r.pick(E12), R3 = r.pick(E12);
      return {
        params: { R1, R2, R3 },
        text: T`Drei Widerstände $R_1 = ${Q(R1, 'Ω')}$, $R_2 = ${Q(R2, 'Ω')}$ und $R_3 = ${Q(R3, 'Ω')}$ sind in Reihe geschaltet. Wie groß ist der Ersatzwiderstand?`,
        ask: T`$R_\text{ges} = \;?$`,
        answer: R1 + R2 + R3,
        unit: 'Ω',
        steps: [
          ['Ansatz', T`Reihenschaltung: $R_\text{ges} = R_1 + R_2 + R_3$`],
          ['Einsetzen', T`$R_\text{ges} = ${F(R1)} + ${F(R2)} + ${F(R3)}\,\Omega$`],
          ['Ergebnis', T`$R_\text{ges} = ${Q(R1 + R2 + R3, 'Ω', 4)}$`],
        ],
      };
    },
    verify: ({ R1, R2, R3 }) => [R1, R2, R3].reduce((a, b) => a + b, 0),
  },
  {
    level: 2,
    title: 'Parallelschaltung: Ersatzwiderstand und Gesamtstrom',
    range: [0.001, 100],
    positive: ['R1', 'R2', 'U'],
    make(r) {
      const R1 = r.pick(E12), R2 = r.pick(E12);
      const U = r.pick([4.5, 6, 9, 12, 24]);
      const R = (R1 * R2) / (R1 + R2);
      const I = U / R;
      return {
        params: { R1, R2, U },
        text: T`Zwei Widerstände $R_1 = ${Q(R1, 'Ω')}$ und $R_2 = ${Q(R2, 'Ω')}$ sind parallel an $U = ${Q(U, 'V')}$ angeschlossen. Wie groß ist die Gesamtstromstärke?`,
        ask: T`$I_\text{ges} = \;?$`,
        answer: I,
        unit: 'A',
        steps: [
          ['Ersatzwiderstand', T`$R = \dfrac{R_1 R_2}{R_1 + R_2} = \dfrac{${F(R1)}\cdot ${F(R2)}}{${F(R1 + R2)}}\,\Omega \approx ${Q(R, 'Ω', 4)}$`],
          ['Ansatz', T`$I = \dfrac{U}{R}$`],
          ['Ergebnis', T`$I = \dfrac{${Q(U, 'V')}}{${Q(R, 'Ω', 4)}} \approx ${Q(I, 'A')}$`],
          ['Kontrolle', T`Knotenregel: $I = \dfrac{U}{R_1} + \dfrac{U}{R_2} = ${Q(U / R1, 'A')} + ${Q(U / R2, 'A')}$`],
        ],
      };
    },
    // unabhängig über die Knotenregel
    verify: ({ R1, R2, U }) => U / R1 + U / R2,
  },
  {
    level: 3,
    title: 'Gemischte Schaltung',
    multi: true,
    range: [1e-4, 100],
    positive: ['R1', 'R2', 'R3', 'U'],
    make(r) {
      const R1 = r.pick(E12), R2 = r.pick(E12), R3 = r.pick(E12);
      const U = r.pick([6, 9, 12, 24, 30]);
      const R23 = (R2 * R3) / (R2 + R3);
      const R = R1 + R23;
      const I = U / R;
      const U23 = I * R23;
      const I2 = U23 / R2;
      const which = r.pick(['I', 'U1', 'I2']);
      const ans = which === 'I' ? I : which === 'U1' ? I * R1 : I2;
      const askTex = which === 'I' ? T`die Gesamtstromstärke $I$` : which === 'U1' ? T`die Spannung $U_1$ an $R_1$` : T`die Stromstärke $I_2$ durch $R_2$`;
      return {
        params: { R1, R2, R3, U, w: ['I', 'U1', 'I2'].indexOf(which) },
        text: T`$R_1 = ${Q(R1, 'Ω')}$ ist in Reihe geschaltet mit einer Parallelschaltung aus $R_2 = ${Q(R2, 'Ω')}$ und $R_3 = ${Q(R3, 'Ω')}$. Die Gesamtspannung beträgt $U = ${Q(U, 'V')}$. Berechne ${askTex}.`,
        ask: which === 'I' ? T`$I = \;?$` : which === 'U1' ? T`$U_1 = \;?$` : T`$I_2 = \;?$`,
        answer: ans,
        unit: which === 'U1' ? 'V' : 'A',
        steps: [
          ['Parallelteil', T`$R_{23} = \dfrac{R_2 R_3}{R_2 + R_3} \approx ${Q(R23, 'Ω', 4)}$`],
          ['Gesamtwiderstand', T`$R = R_1 + R_{23} \approx ${Q(R, 'Ω', 4)}$`],
          ['Gesamtstrom', T`$I = \dfrac{U}{R} \approx ${Q(I, 'A', 4)}$`],
          ['Teilspannungen', T`$U_1 = I R_1 \approx ${Q(I * R1, 'V', 4)}$, $U_{23} = I R_{23} \approx ${Q(U23, 'V', 4)}$`],
          ['Ergebnis', which === 'I2' ? T`$I_2 = \dfrac{U_{23}}{R_2} \approx ${Q(I2, 'A')}$` : which === 'U1' ? T`$U_1 \approx ${Q(I * R1, 'V')}$` : T`$I \approx ${Q(I, 'A')}$`],
        ],
      };
    },
    verify: ({ R1, R2, R3, U, w }) => {
      // unabhängig über Leitwerte und Stromteiler
      const G23 = 1 / R2 + 1 / R3;
      const I = U / (R1 + 1 / G23);
      if (w === 0) return I;
      if (w === 1) return U - I / G23;
      return I * (1 / R2) / G23;
    },
  },
];
