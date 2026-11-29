import { T, F, Q } from '../src/gen-utils.js';

const g = 9.81;

export default [
  {
    level: 1,
    title: 'Bahngeschwindigkeit',
    range: [0.05, 1000],
    positive: ['r', 'T'],
    make(r) {
      const [ctx, rlo, rhi, rs, Tlo, Thi, Ts] = r.pick([
        ['Ein Kind sitzt auf einem Karussell', 2, 8, 0.5, 4, 15, 0.5],
        ['Ein Punkt am Rand eines Riesenrads', 20, 60, 1, 60, 900, 10],
        ['Ein Stein an einer Schnur', 0.3, 1.5, 0.1, 0.3, 2, 0.1],
      ]);
      const rr = r.step(rlo, rhi, rs);
      const Tt = r.step(Tlo, Thi, Ts);
      const v = (2 * Math.PI * rr) / Tt;
      return {
        params: { r: rr, T: Tt },
        text: T`${ctx} im Abstand $r = ${Q(rr, 'm')}$ vom Drehpunkt; eine Umdrehung dauert $${Q(Tt, 's')}$. Wie groß ist die Bahngeschwindigkeit?`,
        ask: T`$v = \;?$`,
        answer: v,
        unit: 'm/s',
        steps: [
          ['Ansatz', T`$v = \dfrac{2\pi r}{T}$ (Kreisumfang pro Umlaufdauer)`],
          ['Einsetzen', T`$v = \dfrac{2\pi\cdot ${Q(rr, 'm')}}{${Q(Tt, 's')}}$`],
          ['Ergebnis', T`$v \approx ${Q(v, 'm/s')}$`],
        ],
      };
    },
    verify: ({ r, T: Tt }) => (2 * Math.PI / Tt) * r,
  },
  {
    level: 2,
    title: 'Zentripetalkraft',
    range: [0.01, 1e6],
    positive: ['m', 'v', 'r'],
    make(r) {
      const [ctx, mlo, mhi, ms, vlo, vhi, rlo, rhi] = r.pick([
        ['Ein Auto', 800, 2000, 50, 8, 30, 20, 200],
        ['Ein Stein an einer Schnur', 0.05, 0.5, 0.05, 2, 10, 0.3, 1.5],
        ['Eine Radfahrerin mit Rad', 60, 100, 1, 4, 12, 5, 30],
      ]);
      const m = r.step(mlo, mhi, ms);
      const v = r.step(vlo, vhi, 0.5);
      const rr = r.step(rlo, rhi, rlo < 1 ? 0.1 : 1);
      const Fz = (m * v * v) / rr;
      return {
        params: { m, v, r: rr },
        text: T`${ctx} ($m = ${Q(m, 'kg')}$) bewegt sich mit $${Q(v, 'm/s')}$ auf einer Kreisbahn mit $r = ${Q(rr, 'm')}$. Wie groß ist die nötige Zentripetalkraft?`,
        ask: T`$F_Z = \;?$`,
        answer: Fz,
        unit: 'N',
        steps: [
          ['Ansatz', T`$F_Z = m\dfrac{v^2}{r}$`],
          ['Einsetzen', T`$F_Z = ${Q(m, 'kg')}\cdot\dfrac{(${Q(v, 'm/s')})^2}{${Q(rr, 'm')}}$`],
          ['Ergebnis', T`$F_Z \approx ${Q(Fz, 'N')}$`],
        ],
      };
    },
    // unabhängig über ω: F = m ω² r mit ω = v/r
    verify: ({ m, v, r }) => m * (v / r) ** 2 * r,
  },
  {
    level: 3,
    title: 'Maximale Kurvengeschwindigkeit',
    multi: true,
    range: [5, 300],
    positive: ['r', 'mu'],
    make(r) {
      const rr = r.step(15, 300, 5);
      const [belag, mu] = r.pick([['trockenem Asphalt', 0.8], ['nassem Asphalt', 0.5], ['Schnee', 0.2], ['Eis', 0.1]]);
      const v = Math.sqrt(mu * g * rr) * 3.6;
      return {
        params: { r: rr, mu },
        text: T`Wie schnell darf ein Auto höchstens durch eine nicht überhöhte Kurve mit $r = ${Q(rr, 'm')}$ fahren, ohne wegzurutschen? Die Haftreibungszahl auf ${belag} beträgt $\mu_H = ${F(mu)}$. Gib das Ergebnis in km/h an.`,
        ask: T`$v_\text{max}$ in $\mathrm{\tfrac{km}{h}}$`,
        answer: v,
        unit: 'km/h',
        steps: [
          ['Bedingung', T`Die Haftreibung liefert die Zentripetalkraft: $m\dfrac{v^2}{r} \le \mu_H m g$`],
          ['Umstellen', T`$v_\text{max} = \sqrt{\mu_H\, g\, r}$ (Masse kürzt sich)`],
          ['Einsetzen', T`$v_\text{max} = \sqrt{${F(mu)}\cdot 9{,}81\cdot ${F(rr)}}\,\mathrm{\tfrac{m}{s}} \approx ${Q(v / 3.6, 'm/s')}$`],
          ['Ergebnis', T`$v_\text{max} \approx ${Q(v, 'km/h')}$`],
        ],
      };
    },
    verify: ({ r, mu }) => 3.6 * Math.pow(mu * r * g, 0.5),
  },
];
