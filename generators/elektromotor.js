import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Kraft auf einen Leiter im Magnetfeld',
    range: [0.01, 5000],
    positive: ['B', 'I', 'l'],
    make(r) {
      const B = r.step(10, 300, 10); // mT
      const I = r.step(0.5, 10, 0.5);
      const l = r.step(2, 20, 1); // cm
      const Fm = (B / 1000) * I * (l / 100) * 1000; // mN
      return {
        params: { B, I, l },
        text: T`Ein gerader Leiter liegt auf einer Länge von $${Q(l, 'cm')}$ senkrecht zu den Feldlinien eines Magnetfelds mit $B = ${Q(B, 'mT')}$. Es fließt ein Strom von $${Q(I, 'A')}$. Wie groß ist die Kraft auf den Leiter?`,
        ask: T`$F = \;?$`,
        answer: Fm,
        unit: 'mN',
        steps: [
          ['Ansatz', T`$F = B\cdot I\cdot l$`],
          ['Umrechnen', T`$B = ${Q(B / 1000, 'T')}$, $l = ${Q(l / 100, 'm')}$`],
          ['Einsetzen', T`$F = ${Q(B / 1000, 'T')}\cdot ${Q(I, 'A')}\cdot ${Q(l / 100, 'm')} = ${Q(Fm / 1000, 'N')}$`],
          ['Ergebnis', T`$F \approx ${Q(Fm, 'mN')}$`],
        ],
      };
    },
    verify: ({ B, I, l }) => B * I * l / 100,
  },
  {
    level: 2,
    title: 'Stromwaage: Flussdichte bestimmen',
    range: [1, 2000],
    positive: ['Fm', 'I', 'l'],
    make(r) {
      const Fm = r.step(1, 80, 0.5); // mN
      const I = r.step(1, 8, 0.5);
      const l = r.step(3, 10, 1); // cm
      const B = (Fm / 1000) / (I * l / 100) * 1000; // mT
      return {
        params: { Fm, I, l },
        text: T`Mit einer Stromwaage wird auf einen $${Q(l, 'cm')}$ langen Leiterabschnitt, durch den $${Q(I, 'A')}$ fließen, eine Kraft von $${Q(Fm, 'mN')}$ gemessen (Leiter senkrecht zum Feld). Wie groß ist die magnetische Flussdichte?`,
        ask: T`$B = \;?$`,
        answer: B,
        unit: 'mT',
        steps: [
          ['Ansatz', T`$F = B\, I\, l \Rightarrow B = \dfrac{F}{I\, l}$`],
          ['Einsetzen', T`$B = \dfrac{${Q(Fm / 1000, 'N')}}{${Q(I, 'A')}\cdot ${Q(l / 100, 'm')}}$`],
          ['Ergebnis', T`$B \approx ${Q(B / 1000, 'T')} = ${Q(B, 'mT')}$`],
        ],
      };
    },
    verify: ({ Fm, I, l }) => (Fm * 100) / (I * l),
  },
  {
    level: 3,
    title: 'Lorentzkraft auf ein Elektron',
    range: [1e-17, 1e-11],
    positive: ['v', 'B'],
    make(r) {
      const v = r.step(1, 9, 0.1); // ·10^6 m/s
      const B = r.step(1, 50, 1); // mT
      const Fl = 1.602e-19 * v * 1e6 * (B / 1000);
      return {
        params: { v, B },
        text: T`Ein Elektron fliegt mit $v = ${F(v)}\cdot 10^{6}\,\mathrm{\tfrac{m}{s}}$ senkrecht zu den Feldlinien eines Magnetfelds mit $B = ${Q(B, 'mT')}$. Wie groß ist die Lorentzkraft? ($e = 1{,}602\cdot 10^{-19}\,\mathrm{C}$)`,
        ask: T`$F_L$ in N (z. B. 2,4e-15)`,
        answer: Fl,
        unit: 'N',
        steps: [
          ['Ansatz', T`$F_L = e\cdot v\cdot B$`],
          ['Einsetzen', T`$F_L = 1{,}602\cdot 10^{-19}\,\mathrm{C}\cdot ${F(v)}\cdot 10^{6}\,\mathrm{\tfrac{m}{s}}\cdot ${Q(B / 1000, 'T')}$`],
          ['Ergebnis', T`$F_L \approx ${Q(Fl, 'N')}$`],
        ],
      };
    },
    verify: ({ v, B }) => v * B * 1.602e-16,
  },
];
