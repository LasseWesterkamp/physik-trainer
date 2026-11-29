import { T, F, Q } from '../src/gen-utils.js';

// [Symbol, Z, A, Name]
export const NUKLIDE = [
  ['H', 1, 3, 'Tritium'], ['He', 2, 4, 'Helium'], ['C', 6, 14, 'Kohlenstoff'], ['N', 7, 14, 'Stickstoff'], ['O', 8, 16, 'Sauerstoff'],
  ['Na', 11, 23, 'Natrium'], ['K', 19, 40, 'Kalium'], ['Fe', 26, 56, 'Eisen'], ['Co', 27, 60, 'Cobalt'], ['Sr', 38, 90, 'Strontium'],
  ['I', 53, 131, 'Iod'], ['Cs', 55, 137, 'Caesium'], ['Pb', 82, 208, 'Blei'], ['Ra', 88, 226, 'Radium'], ['Rn', 86, 222, 'Radon'],
  ['U', 92, 235, 'Uran'], ['U', 92, 238, 'Uran'], ['Pu', 94, 239, 'Plutonium'], ['Am', 95, 241, 'Americium'], ['Po', 84, 210, 'Polonium'],
];
const nuc = (s, z, a) => `{}^{${a}}_{${z}}\\mathrm{${s}}`;

export default [
  {
    level: 1,
    title: 'Neutronenzahl bestimmen',
    range: [1, 200],
    positive: ['A', 'Z'],
    make(r) {
      const [s, Z, A, name] = r.pick(NUKLIDE);
      return {
        params: { A, Z },
        text: T`Wie viele Neutronen enthält der Kern von $${nuc(s, Z, A)}$ (${name}-${A})?`,
        ask: T`$N$ (Anzahl)`,
        answer: A - Z,
        unit: '1',
        exact: true,
        steps: [
          ['Ablesen', T`Massenzahl $A = ${A}$ (oben), Ordnungszahl $Z = ${Z}$ (unten)`],
          ['Ansatz', T`$A = Z + N \Rightarrow N = A - Z$`],
          ['Ergebnis', T`$N = ${A} - ${Z} = ${A - Z}$`],
        ],
      };
    },
    verify: ({ A, Z }) => -(Z - A),
  },
  {
    level: 2,
    title: 'Größenverhältnis Atom und Kern',
    range: [0.05, 100],
    positive: ['d'],
    make(r) {
      const [obj, d] = r.pick([['ein Stecknadelkopf', 1], ['eine Erbse', 6], ['eine Kirsche', 15], ['ein Tischtennisball', 40], ['ein Fußball', 220]]); // mm
      const factor = 1e5;
      const D = (d * factor) / 1e6; // km
      return {
        params: { d },
        text: T`Ein Atom ist etwa $10^5$-mal so groß wie sein Kern. Stell dir vor, der Kern wäre so groß wie ${obj} ($${Q(d, 'mm')}$). Welchen Durchmesser hätte dann das Atom? Gib das Ergebnis in km an.`,
        ask: T`$D$ in $\mathrm{km}$`,
        answer: D,
        unit: 'km',
        steps: [
          ['Ansatz', T`$D = 10^5\cdot d$`],
          ['Einsetzen', T`$D = 10^5\cdot ${Q(d, 'mm')} = ${Q(d * 1e5, 'mm')}$`],
          ['Ergebnis', T`$D = ${Q(D, 'km')}$ ($1\,\mathrm{km} = 10^6\,\mathrm{mm}$)`],
        ],
      };
    },
    verify: ({ d }) => (d / 10),
  },
  {
    level: 3,
    title: 'Anzahl der Atome in einer Probe',
    multi: true,
    range: [1e18, 1e26],
    positive: ['m', 'A'],
    make(r) {
      const [s, Z, A, name] = r.pick(NUKLIDE.filter((n) => ['C', 'Fe', 'Pb', 'U', 'Na', 'O'].includes(n[0])));
      const m = r.step(0.5, 100, 0.5); // g
      const u = 1.66e-27;
      const N = m / 1000 / (A * u);
      return {
        params: { m, A },
        text: T`Wie viele Atome sind in $${Q(m, 'g')}$ reinem $${nuc(s, Z, A)}$ (${name}) enthalten? Nimm an, dass ein Atom die Masse $A\cdot u$ hat ($u = 1{,}66\cdot 10^{-27}\,\mathrm{kg}$).`,
        ask: T`Anzahl $N$ (z. B. 3,0e23)`,
        answer: N,
        unit: '1',
        steps: [
          ['Masse eines Atoms', T`$m_A = ${A}\cdot 1{,}66\cdot 10^{-27}\,\mathrm{kg} = ${Q(A * u, 'kg')}$`],
          ['Ansatz', T`$N = \dfrac{m}{m_A}$`],
          ['Einsetzen', T`$N = \dfrac{${Q(m / 1000, 'kg')}}{${Q(A * u, 'kg')}}$`],
          ['Ergebnis', T`$N \approx ${F(N)}$`],
        ],
      };
    },
    // unabhängig über die Avogadro-Konstante: N = m/(A g/mol) · N_A, mit N_A = 1/(u in g)
    verify: ({ m, A }) => (m / A) * (1 / 1.66e-24),
  },
];
