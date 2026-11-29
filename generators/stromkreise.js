import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Ladung aus Stromstärke und Zeit',
    range: [0.1, 1e5],
    positive: ['I', 't'],
    make(r) {
      const I = r.step(0.1, 5, 0.1);
      const tmin = r.int(1, 30);
      const Qc = I * tmin * 60;
      return {
        params: { I, t: tmin },
        text: T`Durch einen Verbraucher fließt $${Q(tmin, 'min')}$ lang ein Strom der Stärke $I = ${Q(I, 'A')}$. Welche Ladung fließt dabei durch den Leiterquerschnitt?`,
        ask: T`$Q = \;?$`,
        answer: Qc,
        unit: 'C',
        steps: [
          ['Ansatz', T`$I = \dfrac{Q}{t} \Rightarrow Q = I\cdot t$`],
          ['Umrechnen', T`$t = ${Q(tmin, 'min')} = ${Q(tmin * 60, 's')}$`],
          ['Ergebnis', T`$Q = ${Q(I, 'A')}\cdot ${Q(tmin * 60, 's')} = ${Q(Qc, 'C', 4)}$`],
        ],
      };
    },
    verify: ({ I, t }) => 60 * t * I,
  },
  {
    level: 2,
    title: 'Laufzeit eines Akkus',
    range: [0.1, 500],
    positive: ['C', 'I'],
    make(r) {
      const C = r.step(500, 5000, 100); // mAh
      const I = r.step(20, 800, 10); // mA
      const t = C / I;
      return {
        params: { C, I },
        text: T`Ein Akku hat die Kapazität $${Q(C, 'mAh')}$. Ein Gerät entnimmt ihm einen konstanten Strom von $${Q(I, 'mA')}$. Wie lange hält der Akku?`,
        ask: T`$t$ in Stunden`,
        answer: t,
        unit: 'h',
        steps: [
          ['Idee', T`Die Kapazität ist eine Ladung: $Q = I\cdot t$`],
          ['Umstellen', T`$t = \dfrac{Q}{I}$`],
          ['Ergebnis', T`$t = \dfrac{${Q(C, 'mAh')}}{${Q(I, 'mA')}} \approx ${Q(t, 'h')}$`],
        ],
      };
    },
    verify: ({ C, I }) => (C * 3.6) / (I / 1000) / 3600,
  },
  {
    level: 3,
    title: 'Anzahl der Elektronen',
    range: [1e15, 1e24],
    positive: ['I', 't'],
    make(r) {
      const I = r.step(0.01, 3, 0.01);
      const t = r.int(1, 120);
      const N = (I * t) / 1.602e-19;
      return {
        params: { I, t },
        text: T`Durch eine Glühlampe fließt ein Strom von $${Q(I, 'A')}$. Wie viele Elektronen fließen in $${Q(t, 's')}$ durch den Glühfaden? ($e = 1{,}602\cdot 10^{-19}\,\mathrm{C}$)`,
        ask: T`Anzahl $N$ (ohne Einheit, z. B. 3,1e19)`,
        answer: N,
        unit: '1',
        steps: [
          ['Ladung', T`$Q = I\cdot t = ${Q(I, 'A')}\cdot ${Q(t, 's')} = ${Q(I * t, 'C', 4)}$`],
          ['Ansatz', T`Jedes Elektron trägt $e$: $N = \dfrac{Q}{e}$`],
          ['Ergebnis', T`$N = \dfrac{${Q(I * t, 'C', 4)}}{1{,}602\cdot 10^{-19}\,\mathrm{C}} \approx ${F(N)}$`],
        ],
      };
    },
    verify: ({ I, t }) => (I / 1.602e-19) * t,
  },
];
