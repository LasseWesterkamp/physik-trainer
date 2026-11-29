import { T, F, Q } from '../src/gen-utils.js';

const STOFFE = [
  ['Aluminium', 2.7], ['Eisen', 7.9], ['Kupfer', 8.9], ['Blei', 11.3], ['Messing', 8.5], ['Glas', 2.5], ['Zink', 7.1],
];

export default [
  {
    level: 1,
    title: 'Dichte berechnen',
    range: [0.3, 23],
    positive: ['m', 'V'],
    make(r) {
      const [, rho0] = r.pick(STOFFE);
      const V = r.step(10, 250, 5);
      const m = Math.round(rho0 * V * r.float(0.97, 1.03));
      return {
        params: { m, V },
        text: T`Ein Metallstück hat die Masse $${Q(m, 'g', 4)}$ und das Volumen $${Q(V, 'cm³')}$. Berechne seine Dichte.`,
        ask: T`$\rho = \;?$`,
        answer: m / V,
        unit: 'g/cm³',
        steps: [
          ['Ansatz', T`$\rho = \dfrac{m}{V}$`],
          ['Einsetzen', T`$\rho = \dfrac{${Q(m, 'g', 4)}}{${Q(V, 'cm³')}}$`],
          ['Ergebnis', T`$\rho \approx ${Q(m / V, 'g/cm³')} = ${Q((m / V) * 1000, 'kg/m³')}$`],
        ],
      };
    },
    verify: ({ m, V }) => m / V,
  },
  {
    level: 2,
    title: 'Masse eines Quaders',
    range: [0.01, 200],
    positive: ['a', 'b', 'c', 'rho'],
    make(r) {
      const [name, rho] = r.pick(STOFFE);
      const a = r.int(2, 30), b = r.int(2, 20), c = r.int(1, 15);
      const V = a * b * c;
      const m = (rho * V) / 1000;
      return {
        params: { a, b, c, rho },
        text: T`Ein Quader aus ${name} ($\rho = ${Q(rho, 'g/cm³')}$) ist $${Q(a, 'cm')}$ lang, $${Q(b, 'cm')}$ breit und $${Q(c, 'cm')}$ hoch. Wie groß ist seine Masse?`,
        ask: T`$m = \;?$`,
        answer: m,
        unit: 'kg',
        steps: [
          ['Volumen', T`$V = a\cdot b\cdot c = ${F(a)}\cdot ${F(b)}\cdot ${F(c)}\,\mathrm{cm^3} = ${Q(V, 'cm³', 5)}$`],
          ['Ansatz', T`$m = \rho\cdot V$`],
          ['Einsetzen', T`$m = ${Q(rho, 'g/cm³')}\cdot ${Q(V, 'cm³', 5)} = ${Q(rho * V, 'g', 4)}$`],
          ['Ergebnis', T`$m \approx ${Q(m, 'kg')}$`],
        ],
      };
    },
    verify: ({ a, b, c, rho }) => (a * b * c * rho * 1e-6 * 1000), // cm³→m³, g/cm³→kg/m³
  },
  {
    level: 3,
    title: 'Hohlraum in einer Kugel',
    multi: true,
    range: [1, 5000],
    positive: ['m', 'Vges', 'rho'],
    make(r) {
      const [name, rho] = r.pick(STOFFE.slice(0, 5));
      const Vmat = r.step(20, 400, 5);
      const Vhohl = r.step(5, Vmat * 0.8, 5);
      const m = +(rho * Vmat).toFixed(1);
      const Vges = Vmat + Vhohl;
      const ans = Vges - m / rho;
      return {
        params: { m, Vges, rho },
        text: T`Eine Kugel aus ${name} ($\rho = ${Q(rho, 'g/cm³')}$) hat die Masse $${Q(m, 'g', 5)}$. Im Überlaufgefäß verdrängt sie $${Q(Vges, 'cm³', 4)}$ Wasser. Wie groß ist der Hohlraum im Inneren?`,
        ask: T`$V_\text{Hohlraum} = \;?$`,
        answer: ans,
        unit: 'cm³',
        steps: [
          ['Idee', T`Verdrängtes Volumen = Materialvolumen + Hohlraum`],
          ['Materialvolumen', T`$V_\text{Mat} = \dfrac{m}{\rho} = \dfrac{${Q(m, 'g', 5)}}{${Q(rho, 'g/cm³')}} = ${Q(m / rho, 'cm³', 4)}$`],
          ['Hohlraum', T`$V_\text{H} = ${Q(Vges, 'cm³', 4)} - ${Q(m / rho, 'cm³', 4)}$`],
          ['Ergebnis', T`$V_\text{H} \approx ${Q(ans, 'cm³')}$`],
        ],
      };
    },
    verify: ({ m, Vges, rho }) => (Vges * rho - m) / rho,
  },
];
