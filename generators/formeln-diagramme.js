import { T, F, Q, plotSvg } from '../src/gen-utils.js';

// Formel-Vorlagen: a = b · c bzw. a = b / c. Gesucht ist jeweils eine Größe auf der rechten Seite.
const FORMULAS = [
  { tex: T`v = \dfrac{s}{t}`, name: 'Geschwindigkeit', vars: { v: ['m/s', 2, 30, 0.5], s: ['m'], t: ['s', 4, 120, 1] }, find: 't', rel: (v) => v.s / v.v, form: T`t = \dfrac{s}{v}`, build: (r, v) => (v.s = v.v * v.t) },
  { tex: T`\rho = \dfrac{m}{V}`, name: 'Dichte', vars: { ρ: ['kg/m³', 500, 9000, 100], m: ['kg'], V: ['m³', 0.01, 2, 0.01] }, find: 'V', rel: (v) => v.m / v['ρ'], form: T`V = \dfrac{m}{\rho}`, build: (r, v) => (v.m = v['ρ'] * v.V) },
  { tex: T`F = m\cdot a`, name: 'Kraft', vars: { F: ['N'], m: ['kg', 2, 1500, 1], a: ['m/s²', 0.5, 9, 0.5] }, find: 'm', rel: (v) => v.F / v.a, form: T`m = \dfrac{F}{a}`, build: (r, v) => (v.F = v.m * v.a) },
  { tex: T`P = \dfrac{W}{t}`, name: 'Leistung', vars: { P: ['W', 20, 3000, 10], W: ['J'], t: ['s', 5, 600, 5] }, find: 't', rel: (v) => v.W / v.P, form: T`t = \dfrac{W}{P}`, build: (r, v) => (v.W = v.P * v.t) },
  { tex: T`U = R\cdot I`, name: 'Ohmsches Gesetz', vars: { U: ['V'], R: ['Ω', 10, 2000, 10], I: ['A', 0.01, 2, 0.01] }, find: 'R', rel: (v) => v.U / v.I, form: T`R = \dfrac{U}{I}`, build: (r, v) => (v.U = v.R * v.I) },
  { tex: T`p = \dfrac{F}{A}`, name: 'Druck', vars: { p: ['Pa', 1000, 500000, 1000], F: ['N'], A: ['m²', 0.01, 2, 0.01] }, find: 'A', rel: (v) => v.F / v.p, form: T`A = \dfrac{F}{p}`, build: (r, v) => (v.F = v.p * v.A) },
];
const SYM = { 'ρ': '\\rho' };

export default [
  {
    level: 1,
    title: 'Formel umstellen und einsetzen',
    range: [1e-4, 1e5],
    positive: ['x', 'y'],
    make(r) {
      const f = r.pick(FORMULAS);
      const v = {};
      for (const [k, d] of Object.entries(f.vars)) if (d.length > 1) v[k] = r.step(d[1], d[2], d[3]);
      f.build(r, v);
      const ans = f.rel(v);
      const given = Object.keys(f.vars).filter((k) => k !== f.find);
      const sym = (k) => SYM[k] || k;
      return {
        params: { x: v[given[0]], y: v[given[1]], idx: FORMULAS.indexOf(f) },
        text: T`Es gilt $${f.tex}$ (${f.name}). Gegeben: $${sym(given[0])} = ${Q(v[given[0]], f.vars[given[0]][0], 4)}$ und $${sym(given[1])} = ${Q(v[given[1]], f.vars[given[1]][0], 4)}$. Berechne $${sym(f.find)}$.`,
        ask: T`$${sym(f.find)} = \;?$`,
        answer: ans,
        unit: f.vars[f.find][0],
        steps: [
          ['Formel', T`$${f.tex}$`],
          ['Umstellen', T`$${f.form}$`],
          ['Einsetzen', T`$${sym(f.find)} = ${Q(ans, f.vars[f.find][0], 4)}$`],
        ],
      };
    },
    // unabhängig: Gesuchte Größe aus der Ausgangsformel zurückgerechnet
    verify: ({ x, y, idx }) => {
      // x ist jeweils die linke Seite der Formel, y die bekannte Größe rechts
      if (idx === 0) return y / x; // v=s/t: x=v, y=s → t = s/v
      if (idx === 1) return y / x; // ρ=m/V: x=ρ, y=m
      if (idx === 2) return x / y; // F=m·a: x=F, y=a → m = F/a
      if (idx === 3) return y / x; // P=W/t: x=P, y=W
      if (idx === 4) return x / y; // U=R·I: x=U, y=I → R=U/I
      return y / x; // p=F/A: x=p, y=F
    },
  },
  {
    level: 2,
    title: 'Steigung aus dem Diagramm',
    range: [0.2, 50],
    positive: ['x1', 'x2'],
    make(r) {
      const m = r.step(0.5, 8, 0.5);
      const x2 = r.int(4, 10);
      const y2 = m * x2;
      const xMax = x2 + 2;
      const yMax = Math.ceil((m * xMax) / 5) * 5;
      const fig = plotSvg({
        points: [[0, 0], [xMax, m * xMax]], xLabel: 't in s', yLabel: 's in m',
        xMax, yMax: yMax * 1.05, xTicks: [0, x2], yTicks: [0, +y2.toFixed(2)],
      });
      return {
        params: { x1: 0.0001, x2, y2 },
        text: T`Das Diagramm zeigt die Bewegung eines Körpers. Bestimme seine Geschwindigkeit aus der Steigung.${fig}`,
        ask: T`$v = \;?$`,
        answer: y2 / x2,
        unit: 'm/s',
        steps: [
          ['Ansatz', T`$v = \dfrac{\Delta s}{\Delta t}$ (Steigung im s-t-Diagramm)`],
          ['Ablesen', T`Punkte $(0\,|\,0)$ und $(${F(x2)}\,\mathrm{s}\,|\,${F(y2)}\,\mathrm{m})$`],
          ['Ergebnis', T`$v = \dfrac{${Q(y2, 'm')}}{${Q(x2, 's')}} = ${Q(y2 / x2, 'm/s')}$`],
        ],
      };
    },
    verify: ({ x2, y2 }) => y2 / x2,
  },
  {
    level: 3,
    title: 'Energie als Fläche im P-t-Diagramm',
    multi: true,
    range: [1, 1e4],
    positive: ['P', 't1', 't2'],
    make(r) {
      const P = r.step(200, 2000, 100);
      const t1 = r.int(2, 6) * 10;
      const t2 = t1 + r.int(2, 8) * 10;
      const E = 0.5 * P * t1 + P * (t2 - t1);
      const fig = plotSvg({
        points: [[0, 0], [t1, P], [t2, P]], xLabel: 't in s', yLabel: 'P in W',
        xMax: t2 + 10, yMax: P * 1.25, xTicks: [0, t1, t2], yTicks: [0, P], fill: true,
      });
      return {
        params: { P, t1, t2 },
        text: T`Ein Wasserkocher wird hochgeregelt; das Diagramm zeigt seine Leistung. Wie viel elektrische Energie nimmt er bis $t = ${Q(t2, 's')}$ auf? Gib das Ergebnis in kJ an.${fig}`,
        ask: T`$E$ in $\mathrm{kJ}$`,
        answer: E / 1000,
        unit: 'kJ',
        steps: [
          ['Ansatz', T`Energie = Fläche unter dem P-t-Graphen`],
          ['Dreieck', T`$E_1 = \tfrac12\cdot ${Q(P, 'W')}\cdot ${Q(t1, 's')} = ${Q(0.5 * P * t1, 'J')}$`],
          ['Rechteck', T`$E_2 = ${Q(P, 'W')}\cdot ${Q(t2 - t1, 's')} = ${Q(P * (t2 - t1), 'J')}$`],
          ['Ergebnis', T`$E = ${Q(E, 'J', 4)} = ${Q(E / 1000, 'kJ', 4)}$`],
        ],
      };
    },
    verify: ({ P, t1, t2 }) => (P * (2 * t2 - t1)) / 2 / 1000,
  },
];
