import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Leistung aus Spannung und Stromstärke',
    range: [0.1, 1e5],
    positive: ['U', 'I'],
    make(r) {
      const [U, Ilo, Ihi, st] = r.pick([[230, 0.1, 12, 0.1], [12, 0.5, 20, 0.5], [5, 0.1, 3, 0.1], [400, 1, 20, 1]]);
      const I = r.step(Ilo, Ihi, st);
      return {
        params: { U, I },
        text: T`Ein Gerät wird an $U = ${Q(U, 'V')}$ betrieben; es fließt ein Strom von $I = ${Q(I, 'A')}$. Welche elektrische Leistung nimmt es auf?`,
        ask: T`$P = \;?$`,
        answer: U * I,
        unit: 'W',
        steps: [
          ['Ansatz', T`$P = U\cdot I$`],
          ['Einsetzen', T`$P = ${Q(U, 'V')}\cdot ${Q(I, 'A')}$`],
          ['Ergebnis', T`$P = ${Q(U * I, 'W', 4)}$`],
        ],
      };
    },
    verify: ({ U, I }) => I * U,
  },
  {
    level: 2,
    title: 'Energiebedarf im Jahr',
    range: [0.1, 20000],
    positive: ['P', 'h', 'd'],
    make(r) {
      const [dev, Plo, Phi, st] = r.pick([['Ein Kühlschrank (Mittelwert)', 30, 120, 5], ['Ein Fernseher', 60, 200, 10], ['Ein PC', 80, 400, 10], ['Eine LED-Lampe', 5, 15, 1], ['Ein Router', 6, 15, 1]]);
      const P = r.step(Plo, Phi, st);
      const h = dev.startsWith('Ein Kühl') || dev.startsWith('Ein Router') ? 24 : r.int(1, 8);
      const d = dev.startsWith('Ein Kühl') || dev.startsWith('Ein Router') ? 365 : r.pick([200, 250, 300, 365]);
      const E = (P * h * d) / 1000;
      return {
        params: { P, h, d },
        text: T`${dev} hat die Leistung $${Q(P, 'W')}$ und läuft $${F(h)}$ Stunden pro Tag an $${F(d)}$ Tagen im Jahr. Wie viel elektrische Energie wird dafür pro Jahr benötigt? Gib das Ergebnis in kWh an.`,
        ask: T`$E$ in $\mathrm{kWh}$`,
        answer: E,
        unit: 'kWh',
        steps: [
          ['Betriebszeit', T`$t = ${F(h)}\,\mathrm{h}\cdot ${F(d)} = ${Q(h * d, 'h', 5)}$`],
          ['Ansatz', T`$E = P\cdot t$`],
          ['Einsetzen', T`$E = ${Q(P / 1000, 'kW')}\cdot ${Q(h * d, 'h', 5)}$`],
          ['Ergebnis', T`$E \approx ${Q(E, 'kWh')}$ (bei $0{,}35\,\text{€/kWh}$ etwa $${F(E * 0.35)}\,\text{€}$)`],
        ],
      };
    },
    verify: ({ P, h, d }) => (P * 3600 * h * d) / 3.6e6,
  },
  {
    level: 3,
    title: 'Wasserkocher: Wie lange dauert es?',
    multi: true,
    range: [10, 3000],
    positive: ['V', 'dT', 'P', 'eta'],
    make(r) {
      const V = r.step(0.5, 1.7, 0.1); // Liter
      const T1 = r.int(10, 22);
      const dT = 100 - T1;
      const P = r.pick([1800, 2000, 2200, 2400, 3000]);
      const eta = r.step(0.8, 0.95, 0.01);
      const Ew = V * 4190 * dT;
      const t = Ew / (eta * P);
      return {
        params: { V, dT, P, eta },
        text: T`Ein Wasserkocher ($P = ${Q(P, 'W')}$, Wirkungsgrad $${F(eta * 100)}\,\%$) soll $${Q(V, 'l')}$ Wasser von $${Q(T1, '°C')}$ zum Sieden ($100\,{}^\circ\mathrm{C}$) bringen. Wie lange dauert das? ($c_W = 4190\,\mathrm{\tfrac{J}{kg\,K}}$)`,
        ask: T`$t = \;?$`,
        answer: t,
        unit: 's',
        steps: [
          ['Wärme fürs Wasser', T`$Q = c\, m\, \Delta T = 4190\,\mathrm{\tfrac{J}{kg\,K}}\cdot ${Q(V, 'kg')}\cdot ${Q(dT, 'K')} \approx ${Q(Ew, 'J')}$`],
          ['Aufgenommene Energie', T`$E_\text{el} = \dfrac{Q}{\eta} \approx ${Q(Ew / eta, 'J')}$`],
          ['Zeit', T`$t = \dfrac{E_\text{el}}{P} = \dfrac{${Q(Ew / eta, 'J')}}{${Q(P, 'W')}}$`],
          ['Ergebnis', T`$t \approx ${Q(t, 's')} \approx ${Q(t / 60, 'min')}$`],
        ],
      };
    },
    verify: ({ V, dT, P, eta }) => (4190 * V * dT) / P / eta,
  },
];
