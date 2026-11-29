import { T, F, Q } from '../src/gen-utils.js';

const G = 6.674e-11;
const ME = 5.97e24;
const RE = 6.37e6;

export default [
  {
    level: 1,
    title: 'Gravitationskraft zwischen zwei Körpern',
    range: [1e-12, 1e25],
    positive: ['m1', 'm2', 'r'],
    make(r) {
      const kind = r.pick(['klein', 'erde']);
      if (kind === 'klein') {
        const m1 = r.step(50, 120, 1), m2 = r.step(50, 120, 1), rr = r.step(0.5, 5, 0.1);
        const Fg = (G * m1 * m2) / (rr * rr);
        return {
          params: { m1, m2, r: rr },
          text: T`Zwei Personen ($${Q(m1, 'kg')}$ und $${Q(m2, 'kg')}$) stehen $${Q(rr, 'm')}$ voneinander entfernt. Wie groß ist die Gravitationskraft zwischen ihnen? ($G = 6{,}674\cdot 10^{-11}\,\mathrm{\tfrac{N\,m^2}{kg^2}}$)`,
          ask: T`$F$ in N (z. B. 2,1e-7)`,
          answer: Fg,
          unit: 'N',
          steps: [
            ['Ansatz', T`$F = G\dfrac{m_1 m_2}{r^2}$`],
            ['Einsetzen', T`$F = 6{,}674\cdot 10^{-11}\cdot\dfrac{${F(m1)}\cdot ${F(m2)}}{${F(rr)}^2}\,\mathrm{N}$`],
            ['Ergebnis', T`$F \approx ${Q(Fg, 'N')}$`],
          ],
        };
      }
      const m1 = r.step(10, 2000, 10);
      const hkm = r.pick([0, 400, 2000, 20000, 36000]);
      const rr = RE + hkm * 1000;
      const Fg = (G * m1 * ME) / (rr * rr);
      return {
        params: { m1, m2: ME, r: rr },
        text: T`Mit welcher Kraft zieht die Erde ($M_E = 5{,}97\cdot 10^{24}\,\mathrm{kg}$, $R_E = 6370\,\mathrm{km}$) einen Satelliten der Masse $${Q(m1, 'kg')}$ in $${Q(hkm, 'km', 5)}$ Höhe an? ($G = 6{,}674\cdot 10^{-11}\,\mathrm{\tfrac{N\,m^2}{kg^2}}$)`,
        ask: T`$F = \;?$`,
        answer: Fg,
        unit: 'N',
        steps: [
          ['Abstand', T`$r = R_E + h = ${Q(rr, 'm', 4)}$`],
          ['Ansatz', T`$F = G\dfrac{m\, M_E}{r^2}$`],
          ['Ergebnis', T`$F = 6{,}674\cdot 10^{-11}\cdot\dfrac{${F(m1)}\cdot 5{,}97\cdot 10^{24}}{(${F(rr, 4)})^2}\,\mathrm{N} \approx ${Q(Fg, 'N')}$`],
        ],
      };
    },
    verify: ({ m1, m2, r }) => (G * m1) * (m2 / r) / r,
  },
  {
    level: 2,
    title: 'Ortsfaktor in der Höhe',
    range: [0.1, 10],
    positive: ['h'],
    make(r) {
      const h = r.pick([r.step(100, 1000, 50), r.step(1000, 40000, 500)]); // km
      const rr = RE + h * 1000;
      const gh = (G * ME) / (rr * rr);
      return {
        params: { h },
        text: T`Wie groß ist der Ortsfaktor in $${Q(h, 'km', 5)}$ Höhe über der Erdoberfläche? ($G M_E = 3{,}984\cdot 10^{14}\,\mathrm{\tfrac{m^3}{s^2}}$, $R_E = 6370\,\mathrm{km}$)`,
        ask: T`$g(h) = \;?$`,
        answer: gh,
        unit: 'm/s²',
        steps: [
          ['Ansatz', T`$g(h) = \dfrac{G M_E}{(R_E + h)^2}$`],
          ['Abstand', T`$r = ${F(6370)}\,\mathrm{km} + ${F(h, 5)}\,\mathrm{km} = ${Q(rr, 'm', 4)}$`],
          ['Ergebnis', T`$g = \dfrac{3{,}984\cdot 10^{14}}{(${F(rr, 4)})^2}\,\mathrm{\tfrac{m}{s^2}} \approx ${Q(gh, 'm/s²')}$`],
        ],
      };
    },
    // unabhängig: g(h) = g0 · (R/(R+h))² mit g0 = GM/R²
    verify: ({ h }) => ((G * ME) / (RE * RE)) * (RE / (RE + h * 1000)) ** 2,
  },
  {
    level: 3,
    title: 'Umlaufzeit eines Satelliten',
    multi: true,
    range: [80, 2000],
    positive: ['h'],
    make(r) {
      const h = r.pick([r.step(300, 2000, 50), r.step(2000, 36000, 500)]); // km
      const rr = RE + h * 1000;
      const Tmin = (2 * Math.PI * Math.sqrt((rr ** 3) / (G * ME))) / 60;
      const v = Math.sqrt((G * ME) / rr);
      return {
        params: { h },
        text: T`Ein Satellit kreist in $${Q(h, 'km', 5)}$ Höhe um die Erde. Wie lange dauert ein Umlauf? ($G M_E = 3{,}984\cdot 10^{14}\,\mathrm{\tfrac{m^3}{s^2}}$, $R_E = 6370\,\mathrm{km}$). Gib das Ergebnis in Minuten an.`,
        ask: T`$T$ in $\mathrm{min}$`,
        answer: Tmin,
        unit: 'min',
        steps: [
          ['Ansatz', T`Gravitation = Zentripetalkraft: $\dfrac{G M m}{r^2} = m\dfrac{4\pi^2 r}{T^2}$`],
          ['Umstellen', T`$T = 2\pi\sqrt{\dfrac{r^3}{G M_E}}$ mit $r = R_E + h = ${Q(rr, 'm', 4)}$`],
          ['Kontrolle', T`Bahngeschwindigkeit $v = \sqrt{GM/r} \approx ${Q(v, 'm/s')}$`],
          ['Ergebnis', T`$T \approx ${Q(Tmin * 60, 's')} \approx ${Q(Tmin, 'min')}$`],
        ],
      };
    },
    // unabhängig über v: T = 2πr / v
    verify: ({ h }) => {
      const rr = RE + h * 1000;
      return (2 * Math.PI * rr) / Math.sqrt((G * ME) / rr) / 60;
    },
  },
];
