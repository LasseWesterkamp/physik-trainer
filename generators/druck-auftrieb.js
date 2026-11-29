import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Druck aus Kraft und Fläche',
    range: [0.1, 1e5],
    positive: ['F', 'Acm'],
    make(r) {
      const Fk = r.step(50, 2000, 10);
      const Acm = r.step(2, 200, 2);
      const p = Fk / (Acm * 1e-4) / 1000; // kPa
      return {
        params: { F: Fk, Acm },
        text: T`Ein Kolben mit der Fläche $A = ${Q(Acm, 'cm²')}$ wird mit $F = ${Q(Fk, 'N')}$ in einen Zylinder gedrückt. Welcher Druck entsteht? Gib das Ergebnis in kPa an.`,
        ask: T`$p$ in $\mathrm{kPa}$`,
        answer: p,
        unit: 'kPa',
        steps: [
          ['Ansatz', T`$p = \dfrac{F}{A}$`],
          ['Umrechnen', T`$A = ${Q(Acm, 'cm²')} = ${Q(Acm * 1e-4, 'm²')}$`],
          ['Einsetzen', T`$p = \dfrac{${Q(Fk, 'N')}}{${Q(Acm * 1e-4, 'm²')}} = ${Q(p * 1000, 'Pa')}$`],
          ['Ergebnis', T`$p \approx ${Q(p, 'kPa')}$`],
        ],
      };
    },
    verify: ({ F, Acm }) => (F * 10) / Acm,
  },
  {
    level: 2,
    title: 'Schweredruck in einer Flüssigkeit',
    range: [0.05, 200],
    positive: ['h', 'rho'],
    make(r) {
      const [name, rho] = r.pick([['Wasser', 1000], ['Wasser', 1000], ['Meerwasser', 1030], ['Öl', 900], ['Quecksilber', 13600]]);
      const h = name === 'Quecksilber' ? r.step(0.1, 1, 0.05) : r.step(1, 80, 0.5);
      const p = (rho * 9.81 * h) / 1e5;
      return {
        params: { h, rho },
        text: T`Wie groß ist der Schweredruck in $${Q(h, 'm')}$ Tiefe in ${name} ($\rho = ${Q(rho, 'kg/m³')}$)? Gib das Ergebnis in bar an (ohne Luftdruck).`,
        ask: T`$p$ in $\mathrm{bar}$`,
        answer: p,
        unit: 'bar',
        steps: [
          ['Ansatz', T`$p = \rho\, g\, h$`],
          ['Einsetzen', T`$p = ${Q(rho, 'kg/m³')}\cdot ${Q(9.81, 'N/kg')}\cdot ${Q(h, 'm')} = ${Q(p * 1e5, 'Pa')}$`],
          ['Ergebnis', T`$p \approx ${Q(p, 'bar')}$ (mit $1\,\mathrm{bar} = 10^5\,\mathrm{Pa}$)`],
        ],
      };
    },
    verify: ({ h, rho }) => (h * rho * 9.81) * 1e-5,
  },
  {
    level: 3,
    title: 'Scheinbares Gewicht unter Wasser',
    multi: true,
    range: [0.05, 5000],
    positive: ['m', 'rhoK'],
    make(r) {
      const [name, rhoK] = r.pick([['Aluminium', 2700], ['Eisen', 7900], ['Granit', 2700], ['Kupfer', 8900], ['Beton', 2400]]);
      const m = r.step(0.5, 50, 0.5);
      const V = m / rhoK;
      const FG = m * 9.81;
      const FA = 1000 * 9.81 * V;
      return {
        params: { m, rhoK },
        text: T`Ein Körper aus ${name} ($\rho = ${Q(rhoK, 'kg/m³')}$) mit der Masse $${Q(m, 'kg')}$ hängt vollständig untergetaucht in Wasser an einem Kraftmesser. Welche Kraft zeigt der Kraftmesser an?`,
        ask: T`$F = \;?$`,
        answer: FG - FA,
        unit: 'N',
        steps: [
          ['Volumen', T`$V = \dfrac{m}{\rho_K} = ${Q(V, 'm³')}$`],
          ['Gewichtskraft', T`$F_G = m\,g = ${Q(FG, 'N', 4)}$`],
          ['Auftrieb', T`$F_A = \rho_W\, g\, V = 1000\,\mathrm{\tfrac{kg}{m^3}}\cdot ${Q(9.81, 'N/kg')}\cdot ${Q(V, 'm³')} = ${Q(FA, 'N', 4)}$`],
          ['Ergebnis', T`$F = F_G - F_A \approx ${Q(FG - FA, 'N')}$`],
        ],
      };
    },
    verify: ({ m, rhoK }) => m * 9.81 * (1 - 1000 / rhoK),
  },
];
