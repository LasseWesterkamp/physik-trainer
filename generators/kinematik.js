import { T, F, Q, plotSvg } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Durchschnittsgeschwindigkeit',
    range: [8, 35],
    positive: ['s', 'tmin'],
    make(r) {
      const tmin = r.step(15, 90, 5); // min
      // realistisches Radfahrtempo 12–30 km/h, Strecke daraus auf 0,5 km gerundet
      const s = Math.max(1, Math.round((r.int(12, 30) * tmin) / 60 * 2) / 2); // km
      const v = s / (tmin / 60);
      return {
        params: { s, tmin },
        text: T`Eine Radfahrerin legt $${Q(s, 'km')}$ in $${Q(tmin, 'min')}$ zurück. Berechne ihre Durchschnittsgeschwindigkeit.`,
        ask: T`$\bar v = \;?$`,
        answer: v,
        unit: 'km/h',
        steps: [
          ['Ansatz', T`$\bar v = \dfrac{\Delta s}{\Delta t}$`],
          ['Umrechnen', T`$t = ${F(tmin)}\,\mathrm{min} = ${F(tmin / 60)}\,\mathrm{h}$`],
          ['Einsetzen', T`$\bar v = \dfrac{${Q(s, 'km')}}{${Q(tmin / 60, 'h')}}$`],
          ['Ergebnis', T`$\bar v \approx ${Q(v, 'km/h')} \approx ${Q(v / 3.6, 'm/s')}$`],
        ],
      };
    },
    verify: ({ s, tmin }) => (s * 60) / tmin,
  },
  {
    level: 2,
    title: 'Bremsweg',
    range: [3, 250],
    positive: ['v0kmh', 'a'],
    make(r) {
      const v0kmh = r.step(30, 130, 10);
      const a = r.step(3, 8, 0.5);
      const v0 = v0kmh / 3.6;
      const s = (v0 * v0) / (2 * a);
      return {
        params: { v0kmh, a },
        text: T`Ein Auto fährt mit $${Q(v0kmh, 'km/h')}$ und bremst mit konstanter Verzögerung $a = ${Q(a, 'm/s²')}$ bis zum Stillstand. Wie lang ist der Bremsweg?`,
        ask: T`$s_B = \;?$`,
        answer: s,
        unit: 'm',
        steps: [
          ['Ansatz', T`$v^2 - v_0^2 = 2as$ mit $v = 0$ und Bremsverzögerung $a$ ergibt $s_B = \dfrac{v_0^2}{2a}$`],
          ['Umrechnen', T`$v_0 = ${F(v0kmh)} : 3{,}6 \approx ${Q(v0, 'm/s', 4)}$`],
          ['Einsetzen', T`$s_B = \dfrac{(${Q(v0, 'm/s', 4)})^2}{2\cdot ${Q(a, 'm/s²')}}$`],
          ['Ergebnis', T`$s_B \approx ${Q(s, 'm')}$`],
        ],
      };
    },
    verify: ({ v0kmh, a }) => (v0kmh / 3.6) ** 2 / 2 / a,
  },
  {
    level: 2,
    title: 'Weg aus dem v-t-Diagramm',
    range: [5, 2000],
    positive: ['v', 't1', 't2'],
    make(r) {
      const v = r.step(4, 24, 2);
      const t1 = r.int(2, 6);
      const t2 = t1 + r.int(3, 8);
      const s = 0.5 * v * t1 + v * (t2 - t1);
      const fig = plotSvg({
        points: [[0, 0], [t1, v], [t2, v]],
        xLabel: 't in s', yLabel: 'v in m/s',
        xMax: t2 + 1, yMax: v * 1.25,
        xTicks: [0, t1, t2], yTicks: [0, v],
        fill: true,
      });
      return {
        params: { v, t1, t2 },
        text: T`Ein Fahrzeug beschleunigt gleichmäßig aus dem Stand und fährt dann mit konstanter Geschwindigkeit weiter (siehe Diagramm). Welchen Weg legt es in den ersten $${Q(t2, 's')}$ zurück?${fig}`,
        ask: T`$s = \;?$`,
        answer: s,
        unit: 'm',
        steps: [
          ['Ansatz', T`Weg = Fläche unter der v-t-Kurve: Dreieck + Rechteck`],
          ['Dreieck', T`$s_1 = \tfrac12\cdot ${Q(v, 'm/s')}\cdot ${Q(t1, 's')} = ${Q(0.5 * v * t1, 'm')}$`],
          ['Rechteck', T`$s_2 = ${Q(v, 'm/s')}\cdot ${Q(t2 - t1, 's')} = ${Q(v * (t2 - t1), 'm')}$`],
          ['Ergebnis', T`$s = s_1 + s_2 = ${Q(s, 'm', 4)}$`],
        ],
      };
    },
    verify: ({ v, t1, t2 }) => (v * t1) / 2 + v * (t2 - t1),
  },
  {
    level: 3,
    title: 'Anhalteweg mit Reaktionszeit',
    multi: true,
    range: [5, 300],
    positive: ['v0kmh', 'tr', 'a'],
    make(r) {
      const v0kmh = r.step(40, 120, 10);
      const tr = r.step(0.6, 1.5, 0.1);
      const a = r.step(4, 8, 0.5);
      const v0 = v0kmh / 3.6;
      const sR = v0 * tr;
      const sB = (v0 * v0) / (2 * a);
      return {
        params: { v0kmh, tr, a },
        text: T`Eine Fahrerin fährt mit $${Q(v0kmh, 'km/h')}$ und sieht ein Hindernis. Ihre Reaktionszeit beträgt $${Q(tr, 's')}$, danach bremst sie mit $${Q(a, 'm/s²')}$. Berechne den gesamten Anhalteweg.`,
        ask: T`$s_A = \;?$`,
        answer: sR + sB,
        unit: 'm',
        steps: [
          ['Ansatz', T`$s_A = s_R + s_B = v_0\,t_R + \dfrac{v_0^2}{2a}$`],
          ['Umrechnen', T`$v_0 = ${F(v0kmh)} : 3{,}6 \approx ${Q(v0, 'm/s', 4)}$`],
          ['Reaktionsweg', T`$s_R = ${Q(v0, 'm/s', 4)} \cdot ${Q(tr, 's')} \approx ${Q(sR, 'm')}$ (gleichförmig!)`],
          ['Bremsweg', T`$s_B = \dfrac{(${Q(v0, 'm/s', 4)})^2}{2\cdot ${Q(a, 'm/s²')}} \approx ${Q(sB, 'm')}$`],
          ['Ergebnis', T`$s_A \approx ${Q(sR + sB, 'm')}$`],
        ],
      };
    },
    verify: ({ v0kmh, tr, a }) => {
      const v = v0kmh / 3.6;
      return v * tr + v ** 2 / (2 * a);
    },
  },
  {
    level: 3,
    title: 'Einholvorgang',
    range: [1, 120],
    positive: ['vA', 'aB'],
    make(r) {
      const vA = r.step(8, 20, 1);
      const aB = r.step(1, 4, 0.5);
      const t = (2 * vA) / aB;
      return {
        params: { vA, aB },
        text: T`Ein Lkw fährt mit konstant $${Q(vA, 'm/s')}$ an einem stehenden Motorrad vorbei. Genau in diesem Moment fährt das Motorrad mit $a = ${Q(aB, 'm/s²')}$ los. Nach welcher Zeit hat es den Lkw eingeholt?`,
        ask: T`$t = \;?$`,
        answer: t,
        unit: 's',
        steps: [
          ['Ansatz', T`Einholen heißt: gleicher Ort, also $s_{\text{Lkw}}(t) = s_{\text{Motorrad}}(t)$`],
          ['Gleichung', T`$v_A\, t = \tfrac12 a_B\, t^2$`],
          ['Umstellen', T`Für $t \neq 0$: $t = \dfrac{2 v_A}{a_B}$`],
          ['Einsetzen', T`$t = \dfrac{2\cdot ${Q(vA, 'm/s')}}{${Q(aB, 'm/s²')}}$`],
          ['Ergebnis', T`$t \approx ${Q(t, 's')}$`],
        ],
      };
    },
    verify: ({ vA, aB }) => {
      // unabhängig: Nullstelle von s_B - s_A per Bisektion
      let lo = 0.001, hi = 1000;
      const f = (t) => 0.5 * aB * t * t - vA * t;
      for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; (f(m) < 0 ? (lo = m) : (hi = m)); }
      return (lo + hi) / 2;
    },
  },
];
