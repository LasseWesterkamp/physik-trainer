import { T, F, Q } from '../src/gen-utils.js';

const g = 9.81;
const rad = (d) => (d * Math.PI) / 180;

export default [
  {
    level: 1,
    title: 'Spannenergie einer Feder',
    range: [0.001, 1000],
    positive: ['D', 's'],
    make(r) {
      const D = r.step(20, 2000, 10);
      const s = r.step(1, 25, 0.5); // cm
      const E = 0.5 * D * (s / 100) ** 2;
      return {
        params: { D, s },
        text: T`Eine Feder mit $D = ${Q(D, 'N/m', 4)}$ wird um $${Q(s, 'cm')}$ gedehnt. Wie viel Spannenergie ist in ihr gespeichert?`,
        ask: T`$E_\text{Sp} = \;?$`,
        answer: E,
        unit: 'J',
        steps: [
          ['Ansatz', T`$E_\text{Sp} = \tfrac12 D s^2$`],
          ['Umrechnen', T`$s = ${Q(s / 100, 'm')}$`],
          ['Einsetzen', T`$E = \tfrac12\cdot ${Q(D, 'N/m', 4)}\cdot (${Q(s / 100, 'm')})^2$`],
          ['Ergebnis', T`$E \approx ${Q(E, 'J')}$`],
        ],
      };
    },
    // unabhängig: Fläche unter der F-s-Geraden (Dreieck)
    verify: ({ D, s }) => ((D * s) / 100) * (s / 100) / 2,
  },
  {
    level: 2,
    title: 'Federpistole: Steighöhe',
    multi: true,
    range: [0.05, 100],
    positive: ['D', 's', 'm'],
    make(r) {
      const D = r.step(100, 800, 10);
      const s = r.step(2, 8, 0.5); // cm
      const m = r.step(5, 50, 1); // g
      const h = (0.5 * D * (s / 100) ** 2) / ((m / 1000) * g);
      return {
        params: { D, s, m },
        text: T`Eine Federpistole ($D = ${Q(D, 'N/m')}$) wird um $${Q(s, 'cm')}$ gespannt und schießt eine Kugel der Masse $${Q(m, 'g')}$ senkrecht nach oben. Wie hoch steigt die Kugel (ohne Reibung, gemessen ab der entspannten Lage der Feder)?`,
        ask: T`$h = \;?$`,
        answer: h,
        unit: 'm',
        steps: [
          ['Energieerhaltung', T`$\tfrac12 D s^2 = m g h$`],
          ['Spannenergie', T`$E = \tfrac12\cdot ${Q(D, 'N/m')}\cdot (${Q(s / 100, 'm')})^2 \approx ${Q(0.5 * D * (s / 100) ** 2, 'J', 4)}$`],
          ['Umstellen', T`$h = \dfrac{E}{m g} = \dfrac{${Q(0.5 * D * (s / 100) ** 2, 'J', 4)}}{${Q(m / 1000, 'kg')}\cdot ${Q(g, 'm/s²')}}$`],
          ['Ergebnis', T`$h \approx ${Q(h, 'm')}$`],
        ],
      };
    },
    verify: ({ D, s, m }) => (D * (s * s) * 1e-4) / (2 * (m * 1e-3) * g),
  },
  {
    level: 3,
    title: 'Schlittenfahrt mit Reibung',
    multi: true,
    range: [0.5, 60],
    positive: ['l', 'a', 'mu'],
    make(r) {
      let a, mu;
      do {
        a = r.step(10, 35, 1);
        mu = r.step(0.03, 0.3, 0.01);
      } while (Math.tan(rad(a)) - mu < 0.08);
      const l = r.step(10, 150, 5);
      const h = l * Math.sin(rad(a));
      const WR = mu * g * Math.cos(rad(a)) * l; // pro kg
      const v = Math.sqrt(2 * (g * h - WR));
      return {
        params: { l, a, mu },
        text: T`Ein Schlitten startet aus der Ruhe und fährt einen $${Q(l, 'm')}$ langen Hang mit $\alpha = ${Q(a, '°')}$ hinunter. Die Gleitreibungszahl beträgt $\mu = ${F(mu)}$. Wie schnell ist er am Ende des Hangs? Löse mit einer Energiebilanz.`,
        ask: T`$v = \;?$`,
        answer: v,
        unit: 'm/s',
        steps: [
          ['Höhenunterschied', T`$h = l\sin\alpha \approx ${Q(h, 'm', 4)}$`],
          ['Reibungsarbeit', T`$W_R = \mu\, m g\cos\alpha\cdot l$`],
          ['Energiebilanz', T`$m g h = \tfrac12 m v^2 + \mu m g\cos\alpha\, l \Rightarrow v = \sqrt{2g(h - \mu\cos\alpha\, l)}$`],
          ['Einsetzen', T`$v = \sqrt{2\cdot 9{,}81\cdot(${F(h, 4)} - ${F(mu)}\cdot\cos ${F(a)}^\circ\cdot ${F(l)})}\,\mathrm{\tfrac{m}{s}}$`],
          ['Ergebnis', T`$v \approx ${Q(v, 'm/s')}$`],
        ],
      };
    },
    // unabhängig über die Kinematik: a = g(sin − μ cos), v = √(2 a l)
    verify: ({ l, a, mu }) => Math.sqrt(2 * g * (Math.sin(rad(a)) - mu * Math.cos(rad(a))) * l),
  },
];
