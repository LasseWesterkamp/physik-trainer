import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Geschwindigkeit aus Weg und Zeit',
    range: [0.5, 60],
    positive: ['s', 't'],
    make(r) {
      const ctx = r.pick([
        ['Ein Schwimmer', 1, 2, 50], ['Eine Läuferin', 4, 9, 50], ['Ein Radfahrer', 5, 12, 100], ['Ein Pkw', 15, 35, 500],
      ]);
      const t = r.int(10, 120);
      const v0 = r.float(ctx[1], ctx[2]);
      const s = Math.max(ctx[3] / 10, Math.round((v0 * t) / 10) * 10);
      return {
        params: { s, t },
        text: T`${ctx[0]} legt gleichförmig $${Q(s, 'm', 4)}$ in $${Q(t, 's')}$ zurück. Wie groß ist die Geschwindigkeit?`,
        ask: T`$v = \;?$`,
        answer: s / t,
        unit: 'm/s',
        steps: [
          ['Ansatz', T`$v = \dfrac{s}{t}$`],
          ['Einsetzen', T`$v = \dfrac{${Q(s, 'm', 4)}}{${Q(t, 's')}}$`],
          ['Ergebnis', T`$v \approx ${Q(s / t, 'm/s')} \approx ${Q((s / t) * 3.6, 'km/h')}$`],
        ],
      };
    },
    verify: ({ s, t }) => s / t,
  },
  {
    level: 2,
    title: 'Fahrzeit berechnen',
    range: [1, 600],
    positive: ['s', 'v'],
    make(r) {
      const v = r.pick([30, 50, 60, 80, 90, 100, 120, 130, 160, 250]);
      const s = r.step(5, 300, 5);
      const tmin = (s / v) * 60;
      return {
        params: { s, v },
        text: T`Wie lange braucht ein Fahrzeug mit der konstanten Geschwindigkeit $${Q(v, 'km/h')}$ für eine Strecke von $${Q(s, 'km')}$? Gib das Ergebnis in Minuten an.`,
        ask: T`$t$ in $\mathrm{min}$`,
        answer: tmin,
        unit: 'min',
        lockUnit: true,
        steps: [
          ['Ansatz', T`$t = \dfrac{s}{v}$`],
          ['Einsetzen', T`$t = \dfrac{${Q(s, 'km')}}{${Q(v, 'km/h')}} = ${Q(s / v, 'h', 4)}$`],
          ['Umrechnen', T`$t = ${F(s / v, 4)}\cdot 60\,\mathrm{min} \approx ${Q(tmin, 'min')}$`],
        ],
      };
    },
    verify: ({ s, v }) => (60 * s) / v,
  },
  {
    level: 3,
    title: 'Begegnung zweier Fahrzeuge',
    multi: true,
    range: [1, 50000],
    positive: ['d', 'v1', 'v2'],
    make(r) {
      const d = r.step(10, 120, 5); // km
      const v1 = r.step(40, 130, 10);
      const v2 = r.step(40, 130, 10);
      const t = d / (v1 + v2); // h
      const s1 = v1 * t;
      return {
        params: { d, v1, v2 },
        text: T`Zwei Autos starten gleichzeitig in zwei Orten, die $${Q(d, 'km')}$ voneinander entfernt sind, und fahren auf derselben Straße aufeinander zu: das eine mit $${Q(v1, 'km/h')}$, das andere mit $${Q(v2, 'km/h')}$. Welche Strecke hat das erste Auto bis zum Treffpunkt zurückgelegt?`,
        ask: T`$s_1 = \;?$`,
        answer: s1,
        unit: 'km',
        steps: [
          ['Ansatz', T`Beim Treffen gilt $s_1 + s_2 = d$ mit $s_i = v_i\, t$`],
          ['Treffzeit', T`$t = \dfrac{d}{v_1 + v_2} = \dfrac{${Q(d, 'km')}}{${Q(v1 + v2, 'km/h')}} = ${Q(t, 'h', 4)}$`],
          ['Weg Auto 1', T`$s_1 = v_1\, t = ${Q(v1, 'km/h')}\cdot ${Q(t, 'h', 4)}$`],
          ['Ergebnis', T`$s_1 \approx ${Q(s1, 'km')}$`],
        ],
      };
    },
    // unabhängig: Anteil des Weges proportional zur Geschwindigkeit
    verify: ({ d, v1, v2 }) => d * (v1 / (v1 + v2)),
  },
];
