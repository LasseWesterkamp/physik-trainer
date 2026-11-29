import { T, F, Q } from '../src/gen-utils.js';

const MUTTER = [['U', 92, 238], ['Ra', 88, 226], ['Th', 90, 232], ['Po', 84, 210], ['Pu', 94, 239], ['Rn', 86, 222], ['Am', 95, 241], ['U', 92, 235]];
const BETA = [['C', 6, 14], ['Co', 27, 60], ['Sr', 38, 90], ['I', 53, 131], ['Cs', 55, 137], ['K', 19, 40], ['H', 1, 3], ['P', 15, 32]];
const nuc = (s, z, a) => `{}^{${a}}_{${z}}\\mathrm{${s}}`;

export default [
  {
    level: 1,
    title: 'α-Zerfall: Massenzahl des Tochterkerns',
    range: [1, 300],
    positive: ['A', 'Z'],
    make(r) {
      const [s, Z, A] = r.pick(MUTTER);
      const ask = r.pick(['A', 'Z']);
      return {
        params: { A, Z, w: ask === 'A' ? 1 : 2 },
        text: T`Der Kern $${nuc(s, Z, A)}$ zerfällt durch α-Zerfall. Wie groß ist ${ask === 'A' ? 'die Massenzahl' : 'die Ordnungszahl'} des Tochterkerns?`,
        ask: ask === 'A' ? T`$A_\text{Tochter}$` : T`$Z_\text{Tochter}$`,
        answer: ask === 'A' ? A - 4 : Z - 2,
        unit: '1',
        exact: true,
        steps: [
          ['Gleichung', T`$${nuc(s, Z, A)} \to {}^{${A - 4}}_{${Z - 2}}\mathrm{Y} + {}^{4}_{2}\mathrm{He}$`],
          ['Erhaltung', T`Oben: $${A} = ${A - 4} + 4$; unten: $${Z} = ${Z - 2} + 2$`],
          ['Ergebnis', ask === 'A' ? T`$A = ${A - 4}$` : T`$Z = ${Z - 2}$`],
        ],
      };
    },
    verify: ({ A, Z, w }) => (w === 1 ? A + -4 : Z + -2),
  },
  {
    level: 2,
    title: 'β⁻-Zerfall: Ordnungszahl des Tochterkerns',
    range: [1, 300],
    positive: ['A', 'Z'],
    make(r) {
      const [s, Z, A] = r.pick(BETA);
      const ask = r.pick(['A', 'Z', 'N']);
      const ans = ask === 'A' ? A : ask === 'Z' ? Z + 1 : A - Z - 1;
      const label = { A: 'die Massenzahl', Z: 'die Ordnungszahl', N: 'die Neutronenzahl' }[ask];
      return {
        params: { A, Z, w: ['A', 'Z', 'N'].indexOf(ask) },
        text: T`Der Kern $${nuc(s, Z, A)}$ ist ein β⁻-Strahler. Wie groß ist ${label} des Tochterkerns?`,
        ask: T`$${ask}_\text{Tochter}$`,
        answer: ans,
        unit: '1',
        exact: true,
        steps: [
          ['Vorgang', T`Im Kern: $n \to p + e^- + \bar\nu$`],
          ['Gleichung', T`$${nuc(s, Z, A)} \to {}^{${A}}_{${Z + 1}}\mathrm{Y} + {}^{0}_{-1}e$`],
          ['Ergebnis', T`$A = ${A}$, $Z = ${Z + 1}$, $N = ${A - Z - 1}$, gesucht: $${ans}$`],
        ],
      };
    },
    verify: ({ A, Z, w }) => [A, Z + 1, A - (Z + 1)][w],
  },
  {
    level: 3,
    title: 'Zerfallsreihe',
    multi: true,
    range: [50, 300],
    positive: ['A', 'Z', 'na'],
    make(r) {
      const [s, Z, A] = r.pick(MUTTER.slice(0, 4));
      const na = r.int(1, 4);
      const nb = r.int(1, 3);
      const ask = r.pick(['A', 'Z']);
      const A2 = A - 4 * na;
      const Z2 = Z - 2 * na + nb;
      return {
        params: { A, Z, na, nb, w: ask === 'A' ? 1 : 2 },
        text: T`Der Kern $${nuc(s, Z, A)}$ zerfällt nacheinander durch insgesamt $${na}$ α-Zerfälle und $${nb}$ β⁻-Zerfälle. Wie groß ist ${ask === 'A' ? 'die Massenzahl' : 'die Ordnungszahl'} des entstehenden Kerns?`,
        ask: ask === 'A' ? T`$A$` : T`$Z$`,
        answer: ask === 'A' ? A2 : Z2,
        unit: '1',
        exact: true,
        steps: [
          ['Regeln', T`α: $A - 4$, $Z - 2$; β⁻: $A$ gleich, $Z + 1$`],
          ['Massenzahl', T`$A = ${A} - ${na}\cdot 4 = ${A2}$`],
          ['Ordnungszahl', T`$Z = ${Z} - ${na}\cdot 2 + ${nb}\cdot 1 = ${Z2}$`],
        ],
      };
    },
    verify: ({ A, Z, na, nb, w }) => {
      let a = A, z = Z;
      for (let i = 0; i < na; i++) { a -= 4; z -= 2; }
      for (let i = 0; i < nb; i++) z += 1;
      return w === 1 ? a : z;
    },
  },
];
