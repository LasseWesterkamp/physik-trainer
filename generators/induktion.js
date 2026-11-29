import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Transformator: Sekundärspannung',
    range: [0.5, 50000],
    positive: ['N1', 'N2', 'U1'],
    make(r) {
      const U1 = r.pick([230, 230, 12, 24, 400]);
      const N1 = r.step(100, 2400, 100);
      const N2 = r.step(20, 4000, 20);
      const U2 = (U1 * N2) / N1;
      return {
        params: { N1, N2, U1 },
        text: T`Ein idealer Transformator hat $N_1 = ${F(N1, 4)}$ Windungen auf der Primär- und $N_2 = ${F(N2, 4)}$ auf der Sekundärseite. Primär liegen $${Q(U1, 'V')}$ Wechselspannung an. Wie groß ist die Sekundärspannung?`,
        ask: T`$U_2 = \;?$`,
        answer: U2,
        unit: 'V',
        steps: [
          ['Ansatz', T`$\dfrac{U_2}{U_1} = \dfrac{N_2}{N_1}$`],
          ['Umstellen', T`$U_2 = U_1\cdot\dfrac{N_2}{N_1}$`],
          ['Ergebnis', T`$U_2 = ${Q(U1, 'V')}\cdot\dfrac{${F(N2, 4)}}{${F(N1, 4)}} \approx ${Q(U2, 'V')}$`],
        ],
      };
    },
    verify: ({ N1, N2, U1 }) => U1 / (N1 / N2),
  },
  {
    level: 2,
    title: 'Transformator: Primärstrom',
    range: [0.001, 100],
    positive: ['P', 'U1'],
    make(r) {
      const [dev, U2, P] = r.pick([['Ladegerät', 5, r.step(5, 30, 1)], ['Halogenlampe', 12, r.step(20, 100, 5)], ['Modelleisenbahn', 16, r.step(20, 60, 5)], ['Schweißgerät', 40, r.step(1000, 3000, 100)]]);
      const U1 = 230;
      const I2 = P / U2;
      const I1 = (I2 * U2) / U1;
      return {
        params: { P, U1, U2 },
        text: T`Ein idealer Transformator versorgt aus dem Netz ($${Q(U1, 'V')}$) ein ${dev} mit $U_2 = ${Q(U2, 'V')}$ und $P = ${Q(P, 'W')}$. Welcher Strom fließt in der Primärspule?`,
        ask: T`$I_1 = \;?$`,
        answer: I1,
        unit: 'A',
        steps: [
          ['Sekundärstrom', T`$I_2 = \dfrac{P}{U_2} = ${Q(I2, 'A', 4)}$`],
          ['Ansatz', T`Idealer Trafo: $P_1 = P_2$, also $U_1 I_1 = U_2 I_2$`],
          ['Ergebnis', T`$I_1 = \dfrac{U_2\, I_2}{U_1} = \dfrac{${Q(P, 'W')}}{${Q(U1, 'V')}} \approx ${Q(I1, 'A')}$`],
        ],
      };
    },
    verify: ({ P, U1 }) => P / U1,
  },
  {
    level: 3,
    title: 'Verluste in der Fernleitung',
    multi: true,
    range: [0.0001, 1e5],
    positive: ['P', 'U', 'R'],
    make(r) {
      const U = r.pick([110, 220, 380]); // kV
      const P = U === 110 ? r.step(10, 150, 10) : U === 220 ? r.step(50, 400, 10) : r.step(100, 1000, 50); // MW
      const R = r.step(2, 10, 0.5); // Ω
      const I = (P * 1e6) / (U * 1e3);
      const PV = (I * I * R) / 1e6; // MW
      return {
        params: { P, U, R },
        text: T`Ein Kraftwerk überträgt $${Q(P, 'MW')}$ bei $${Q(U, 'kV')}$ über eine Leitung mit dem Gesamtwiderstand $${Q(R, 'Ω')}$. Wie groß ist die Verlustleistung in der Leitung?`,
        ask: T`$P_V = \;?$`,
        answer: PV,
        unit: 'MW',
        steps: [
          ['Stromstärke', T`$I = \dfrac{P}{U} = \dfrac{${F(P)}\cdot 10^{6}\,\mathrm{W}}{${F(U)}\cdot 10^{3}\,\mathrm{V}} \approx ${Q(I, 'A', 4)}$`],
          ['Ansatz', T`$P_V = I^2\cdot R$`],
          ['Einsetzen', T`$P_V = (${Q(I, 'A', 4)})^2\cdot ${Q(R, 'Ω')} \approx ${Q(PV * 1e6, 'W')}$`],
          ['Ergebnis', T`$P_V \approx ${Q(PV, 'MW')}$ (das sind $${F((PV / P) * 100)}\,\%$ der Leistung)`],
        ],
      };
    },
    verify: ({ P, U, R }) => (R * (P / U) ** 2 * 1e6) / 1e6,
  },
];
