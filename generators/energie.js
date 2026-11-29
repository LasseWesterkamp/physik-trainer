import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Höhen- oder Bewegungsenergie',
    range: [0.05, 1e7],
    positive: ['m', 'x'],
    make(r) {
      const kind = r.pick(['pot', 'kin']);
      if (kind === 'pot') {
        const m = r.step(0.5, 90, 0.5);
        const h = r.step(1, 50, 0.5);
        const E = m * 9.81 * h;
        return {
          params: { m, x: h, kind: 1 },
          text: T`Ein Körper der Masse $${Q(m, 'kg')}$ wird um $${Q(h, 'm')}$ angehoben. Um wie viel nimmt seine Höhenenergie zu?`,
          ask: T`$\Delta E_\text{pot} = \;?$`,
          answer: E,
          unit: 'J',
          steps: [
            ['Ansatz', T`$E_\text{pot} = m\,g\,h$`],
            ['Einsetzen', T`$E = ${Q(m, 'kg')}\cdot ${Q(9.81, 'N/kg')}\cdot ${Q(h, 'm')}$`],
            ['Ergebnis', T`$E \approx ${Q(E, 'J')}$`],
          ],
        };
      }
      const m = r.step(0.05, 1500, 0.05);
      const v = r.step(2, 30, 0.5);
      const E = 0.5 * m * v * v;
      return {
        params: { m, x: v, kind: 2 },
        text: T`Welche Bewegungsenergie hat ein Körper der Masse $${Q(m, 'kg', 4)}$, der sich mit $${Q(v, 'm/s')}$ bewegt?`,
        ask: T`$E_\text{kin} = \;?$`,
        answer: E,
        unit: 'J',
        steps: [
          ['Ansatz', T`$E_\text{kin} = \tfrac12 m v^2$`],
          ['Einsetzen', T`$E = \tfrac12\cdot ${Q(m, 'kg', 4)}\cdot (${Q(v, 'm/s')})^2$`],
          ['Ergebnis', T`$E \approx ${Q(E, 'J')}$`],
        ],
      };
    },
    verify: ({ m, x, kind }) => (kind === 1 ? 9.81 * m * x : (m * x ** 2) / 2),
  },
  {
    level: 2,
    title: 'Geschwindigkeit nach dem Fall (Energieerhaltung)',
    range: [1, 60],
    positive: ['h'],
    make(r) {
      const h = r.step(1, 80, 0.5);
      const v = Math.sqrt(2 * 9.81 * h);
      return {
        params: { h },
        text: T`Ein Stein fällt aus $${Q(h, 'm')}$ Höhe aus der Ruhe zu Boden. Berechne mit dem Energieerhaltungssatz seine Aufprallgeschwindigkeit (Luftreibung vernachlässigen).`,
        ask: T`$v = \;?$`,
        answer: v,
        unit: 'm/s',
        steps: [
          ['Ansatz', T`$E_\text{pot,oben} = E_\text{kin,unten}$: $m g h = \tfrac12 m v^2$`],
          ['Umstellen', T`$v = \sqrt{2 g h}$ (die Masse kürzt sich heraus)`],
          ['Einsetzen', T`$v = \sqrt{2\cdot ${Q(9.81, 'm/s²')}\cdot ${Q(h, 'm')}}$`],
          ['Ergebnis', T`$v \approx ${Q(v, 'm/s')} \approx ${Q(v * 3.6, 'km/h')}$`],
        ],
      };
    },
    // unabhängig: Kinematik des freien Falls
    verify: ({ h }) => 9.81 * Math.sqrt((2 * h) / 9.81),
  },
  {
    level: 3,
    title: 'Elektromotor hebt eine Last',
    multi: true,
    range: [1, 1e5],
    positive: ['m', 'h', 't', 'eta'],
    make(r) {
      const m = r.step(20, 800, 10);
      const h = r.step(2, 30, 1);
      const t = r.step(5, 60, 1);
      const eta = r.step(0.6, 0.92, 0.01);
      const Pn = (m * 9.81 * h) / t;
      const Pa = Pn / eta;
      return {
        params: { m, h, t, eta },
        text: T`Ein Elektromotor mit dem Wirkungsgrad $\eta = ${F(eta * 100)}\,\%$ hebt eine Last von $${Q(m, 'kg')}$ in $${Q(t, 's')}$ gleichmäßig um $${Q(h, 'm')}$ an. Welche elektrische Leistung nimmt der Motor auf?`,
        ask: T`$P_\text{auf} = \;?$`,
        answer: Pa,
        unit: 'W',
        steps: [
          ['Nutzenergie', T`$E_\text{nutz} = m g h = ${Q(m * 9.81 * h, 'J', 4)}$`],
          ['Nutzleistung', T`$P_\text{nutz} = \dfrac{E_\text{nutz}}{t} = ${Q(Pn, 'W', 4)}$`],
          ['Wirkungsgrad', T`$P_\text{auf} = \dfrac{P_\text{nutz}}{\eta} = \dfrac{${Q(Pn, 'W', 4)}}{${F(eta)}}$`],
          ['Ergebnis', T`$P_\text{auf} \approx ${Q(Pa, 'W')}$`],
        ],
      };
    },
    verify: ({ m, h, t, eta }) => (m * h * 9.81) / (eta * t),
  },
];
