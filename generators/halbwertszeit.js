import { T, F, Q } from '../src/gen-utils.js';

const NUKLIDE = [['Iod-131', 8, 'd'], ['Technetium-99m', 6, 'h'], ['Radon-222', 3.8, 'd'], ['Caesium-137', 30, 'a'], ['Cobalt-60', 5.3, 'a'], ['Strontium-90', 29, 'a'], ['Phosphor-32', 14, 'd']];

export default [
  {
    level: 1,
    title: 'Aktivität nach ganzen Halbwertszeiten',
    range: [1, 1e7],
    positive: ['A0', 'n'],
    make(r) {
      const [name, Th, u] = r.pick(NUKLIDE);
      const n = r.int(1, 5);
      const A0 = r.pick([800, 1600, 3200, 6400, 12800, 2000, 5000, 10000, 64000]);
      const t = n * Th;
      const A = A0 / 2 ** n;
      return {
        params: { A0, n },
        text: T`Eine Probe ${name} ($T_{1/2} = ${Q(Th, u)}$) hat anfangs die Aktivität $${Q(A0, 'Bq', 5)}$. Wie groß ist die Aktivität nach $${Q(t, u, 4)}$?`,
        ask: T`$A = \;?$`,
        answer: A,
        unit: 'Bq',
        steps: [
          ['Anzahl Halbwertszeiten', T`$n = \dfrac{t}{T_{1/2}} = \dfrac{${F(t, 4)}}{${F(Th)}} = ${n}$`],
          ['Ansatz', T`$A = A_0\cdot\left(\tfrac12\right)^{n}$`],
          ['Ergebnis', T`$A = ${F(A0, 5)}\,\mathrm{Bq}\cdot\tfrac{1}{${2 ** n}} = ${Q(A, 'Bq', 4)}$`],
        ],
      };
    },
    verify: ({ A0, n }) => { let a = A0; for (let i = 0; i < n; i++) a /= 2; return a; },
  },
  {
    level: 2,
    title: 'Zerfallsgesetz mit beliebiger Zeit',
    range: [0.001, 1e9],
    positive: ['N0', 't', 'Th'],
    make(r) {
      const [name, Th, u] = r.pick(NUKLIDE);
      const t = +(Th * r.float(0.3, 4.5)).toPrecision(2);
      const N0 = r.pick([1e6, 5e6, 1e8, 2e9]);
      const N = N0 * 0.5 ** (t / Th);
      const p = (N / N0) * 100;
      return {
        params: { N0, t, Th },
        text: T`Von $${F(N0)}$ Kernen ${name} ($T_{1/2} = ${Q(Th, u)}$): Wie viel Prozent sind nach $${Q(t, u)}$ noch nicht zerfallen?`,
        ask: T`Anteil in $\%$`,
        answer: p,
        unit: '%',
        steps: [
          ['Ansatz', T`$\dfrac{N}{N_0} = \left(\tfrac12\right)^{t/T_{1/2}}$`],
          ['Exponent', T`$\dfrac{t}{T_{1/2}} = \dfrac{${F(t)}}{${F(Th)}} \approx ${F(t / Th, 4)}$`],
          ['Einsetzen', T`$\dfrac{N}{N_0} = 0{,}5^{${F(t / Th, 4)}} \approx ${F(N / N0, 4)}$`],
          ['Ergebnis', T`Noch etwa $${F(p)}\,\%$ vorhanden`],
        ],
      };
    },
    verify: ({ t, Th }) => 100 * Math.exp((-Math.LN2 * t) / Th),
  },
  {
    level: 3,
    title: 'Altersbestimmung mit C-14',
    multi: true,
    range: [100, 60000],
    positive: ['p'],
    make(r) {
      const p = r.step(5, 95, 1); // Restanteil in %
      const t = 5730 * Math.log2(100 / p);
      return {
        params: { p },
        text: T`In einem Holzstück aus einer Ausgrabung ist die C-14-Aktivität pro Gramm Kohlenstoff auf $${F(p)}\,\%$ des Wertes in lebendem Holz gesunken ($T_{1/2} = 5730\,\mathrm{a}$). Wie alt ist das Holz?`,
        ask: T`$t$ in Jahren`,
        answer: t,
        unit: 'a',
        steps: [
          ['Ansatz', T`$\dfrac{A}{A_0} = \left(\tfrac12\right)^{t/T_{1/2}}$`],
          ['Logarithmieren', T`$t = T_{1/2}\cdot\dfrac{\ln(A_0/A)}{\ln 2}$`],
          ['Einsetzen', T`$t = 5730\,\mathrm{a}\cdot\dfrac{\ln(${F(100 / p, 4)})}{\ln 2}$`],
          ['Ergebnis', T`$t \approx ${Q(t, 'a')}$`],
        ],
      };
    },
    verify: ({ p }) => (-5730 * Math.log(p / 100)) / Math.log(2),
  },
];
