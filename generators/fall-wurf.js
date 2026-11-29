import { T, F, Q } from '../src/gen-utils.js';

const g = 9.81;
const rad = (d) => (d * Math.PI) / 180;

export default [
  {
    level: 1,
    title: 'Freier Fall: Fallhöhe oder Fallzeit',
    range: [0.1, 2000],
    positive: ['x'],
    make(r) {
      if (r.chance()) {
        const t = r.step(0.5, 6, 0.1);
        const h = 0.5 * g * t * t;
        return {
          params: { x: t, w: 1 },
          text: T`Ein Stein fällt aus der Ruhe frei. Er braucht $${Q(t, 's')}$ bis zum Aufprall. Aus welcher Höhe fiel er (ohne Luftwiderstand)?`,
          ask: T`$h = \;?$`,
          answer: h,
          unit: 'm',
          steps: [
            ['Ansatz', T`$h = \tfrac12 g t^2$`],
            ['Einsetzen', T`$h = \tfrac12\cdot ${Q(g, 'm/s²')}\cdot (${Q(t, 's')})^2$`],
            ['Ergebnis', T`$h \approx ${Q(h, 'm')}$`],
          ],
        };
      }
      const h = r.step(2, 120, 1);
      const t = Math.sqrt((2 * h) / g);
      return {
        params: { x: h, w: 2 },
        text: T`Ein Körper fällt aus $${Q(h, 'm')}$ Höhe frei herab. Wie lange dauert der Fall (ohne Luftwiderstand)?`,
        ask: T`$t = \;?$`,
        answer: t,
        unit: 's',
        steps: [
          ['Ansatz', T`$h = \tfrac12 g t^2 \Rightarrow t = \sqrt{\dfrac{2h}{g}}$`],
          ['Einsetzen', T`$t = \sqrt{\dfrac{2\cdot ${Q(h, 'm')}}{${Q(g, 'm/s²')}}}$`],
          ['Ergebnis', T`$t \approx ${Q(t, 's')}$`],
        ],
      };
    },
    verify: ({ x, w }) => (w === 1 ? (g / 2) * x ** 2 : Math.pow((2 * x) / g, 0.5)),
  },
  {
    level: 2,
    title: 'Waagerechter Wurf: Wurfweite',
    multi: true,
    range: [0.5, 500],
    positive: ['v0', 'h'],
    make(r) {
      const v0 = r.step(2, 30, 0.5);
      const h = r.step(1, 50, 0.5);
      const t = Math.sqrt((2 * h) / g);
      const w = v0 * t;
      return {
        params: { v0, h },
        text: T`Ein Ball wird aus $${Q(h, 'm')}$ Höhe mit $v_0 = ${Q(v0, 'm/s')}$ waagerecht abgeworfen. Wie weit fliegt er (horizontal), bis er auf dem Boden aufschlägt?`,
        ask: T`$w = \;?$`,
        answer: w,
        unit: 'm',
        steps: [
          ['Idee', T`Senkrecht: freier Fall, waagerecht: gleichförmig`],
          ['Fallzeit', T`$t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2\cdot ${Q(h, 'm')}}{${Q(g, 'm/s²')}}} \approx ${Q(t, 's', 4)}$`],
          ['Wurfweite', T`$w = v_0\cdot t = ${Q(v0, 'm/s')}\cdot ${Q(t, 's', 4)}$`],
          ['Ergebnis', T`$w \approx ${Q(w, 'm')}$`],
        ],
      };
    },
    // unabhängig: Bahngleichung y = h − g x²/(2 v0²) = 0
    verify: ({ v0, h }) => Math.sqrt((2 * h * v0 * v0) / g),
  },
  {
    level: 3,
    title: 'Schiefer Wurf: Weite oder Höhe',
    multi: true,
    range: [0.1, 500],
    positive: ['v0', 'a'],
    make(r) {
      const v0 = r.step(8, 35, 0.5);
      const a = r.step(15, 75, 5);
      const which = r.pick(['w', 'h']);
      const w = (v0 * v0 * Math.sin(rad(2 * a))) / g;
      const h = (v0 * Math.sin(rad(a))) ** 2 / (2 * g);
      const vx = v0 * Math.cos(rad(a));
      const vy = v0 * Math.sin(rad(a));
      return {
        params: { v0, a, k: which === 'w' ? 1 : 2 },
        text: T`Ein Ball wird vom Boden mit $v_0 = ${Q(v0, 'm/s')}$ unter dem Winkel $\alpha = ${Q(a, '°')}$ zur Horizontalen abgeworfen (ohne Luftreibung). ${which === 'w' ? 'Wie weit fliegt er, bis er wieder auf dem Boden landet?' : 'Welche maximale Höhe erreicht er?'}`,
        ask: which === 'w' ? T`$w = \;?$` : T`$h_\text{max} = \;?$`,
        answer: which === 'w' ? w : h,
        unit: 'm',
        steps: [
          ['Komponenten', T`$v_x = v_0\cos\alpha \approx ${Q(vx, 'm/s', 4)}$, $v_{0y} = v_0\sin\alpha \approx ${Q(vy, 'm/s', 4)}$`],
          ['Steigzeit', T`$t_S = \dfrac{v_{0y}}{g} \approx ${Q(vy / g, 's', 4)}$`],
          which === 'w'
            ? ['Wurfweite', T`$w = v_x\cdot 2t_S = \dfrac{v_0^2\sin(2\alpha)}{g}$`]
            : ['Höhe', T`$h_\text{max} = \dfrac{v_{0y}^2}{2g}$`],
          ['Ergebnis', which === 'w' ? T`$w \approx ${Q(w, 'm')}$` : T`$h_\text{max} \approx ${Q(h, 'm')}$`],
        ],
      };
    },
    verify: ({ v0, a, k }) => {
      const vx = v0 * Math.cos(rad(a)), vy = v0 * Math.sin(rad(a));
      return k === 1 ? vx * ((2 * vy) / g) : vy * (vy / g) - 0.5 * g * (vy / g) ** 2;
    },
  },
];
