import { T, F, Q } from '../src/gen-utils.js';

export default [
  {
    level: 1,
    title: 'Dosis aus Dosisleistung und Zeit',
    range: [0.0005, 100],
    positive: ['H', 't'],
    make(r) {
      const [ctx, lo, hi, st] = r.pick([
        ['Bei einem Flug in $10\,\mathrm{km}$ Höhe beträgt die Dosisleistung', 3, 8, 0.5],
        ['In einem Labor mit einer Prüfquelle beträgt die Dosisleistung', 5, 50, 1],
        ['In einem Gebiet mit hoher natürlicher Strahlung beträgt die Dosisleistung', 0.3, 2, 0.1],
      ]);
      const H = r.step(lo, hi, st); // µSv/h
      const t = r.step(1, 12, 0.5); // h
      const D = (H * t) / 1000; // mSv
      return {
        params: { H, t },
        text: T`${ctx} $${F(H)}\,\mathrm{\tfrac{\mu Sv}{h}}$. Welche Dosis erhält man in $${Q(t, 'h')}$? Gib das Ergebnis in mSv an.`,
        ask: T`$H$ in $\mathrm{mSv}$`,
        answer: D,
        unit: 'mSv',
        steps: [
          ['Ansatz', T`Dosis = Dosisleistung · Zeit`],
          ['Einsetzen', T`$H = ${F(H)}\,\mathrm{\tfrac{\mu Sv}{h}}\cdot ${Q(t, 'h')} = ${Q(H * t, 'µSv')}$`],
          ['Ergebnis', T`$H = ${Q(D, 'mSv')}$`],
        ],
      };
    },
    verify: ({ H, t }) => H * t * 1e-3,
  },
  {
    level: 2,
    title: 'Abstandsgesetz',
    range: [0.01, 1e4],
    positive: ['H1', 'r1', 'r2'],
    make(r) {
      const H1 = r.step(10, 500, 10); // µSv/h
      const r1 = r.step(0.2, 1, 0.1);
      const r2 = r.step(r1 + 0.3, 5, 0.1);
      const H2 = H1 * (r1 / r2) ** 2;
      return {
        params: { H1, r1, r2 },
        text: T`Im Abstand $${Q(r1, 'm')}$ von einer punktförmigen γ-Quelle wird eine Dosisleistung von $${F(H1)}\,\mathrm{\tfrac{\mu Sv}{h}}$ gemessen. Wie groß ist sie im Abstand $${Q(r2, 'm')}$? `,
        ask: T`$\dot H_2 = \;?$`,
        answer: H2,
        unit: 'µSv/h',
        steps: [
          ['Ansatz', T`$\dot H \sim \dfrac{1}{r^2} \Rightarrow \dfrac{\dot H_2}{\dot H_1} = \dfrac{r_1^2}{r_2^2}$`],
          ['Einsetzen', T`$\dot H_2 = ${F(H1)}\cdot\left(\dfrac{${F(r1)}}{${F(r2)}}\right)^2\,\mathrm{\tfrac{\mu Sv}{h}}$`],
          ['Ergebnis', T`$\dot H_2 \approx ${F(H2)}\,\mathrm{\tfrac{\mu Sv}{h}}$`],
        ],
      };
    },
    verify: ({ H1, r1, r2 }) => (H1 * r1 * r1) / (r2 * r2),
  },
  {
    level: 3,
    title: 'Uranverbrauch eines Kernkraftwerks',
    multi: true,
    range: [0.1, 100],
    positive: ['Pel', 'eta'],
    make(r) {
      const Pel = r.step(600, 1400, 50); // MW
      const eta = r.step(0.3, 0.36, 0.01);
      const Eday = (Pel * 1e6 / eta) * 86400; // J thermisch pro Tag
      const Ef = 200 * 1.602e-13; // J pro Spaltung
      const N = Eday / Ef;
      const m = N * 235 * 1.66e-27; // kg
      return {
        params: { Pel, eta },
        text: T`Ein Kernkraftwerk liefert die elektrische Leistung $${Q(Pel, 'MW')}$ bei einem Wirkungsgrad von $${F(eta * 100)}\,\%$. Pro Spaltung eines U-235-Kerns werden $200\,\mathrm{MeV}$ frei ($1\,\mathrm{MeV} = 1{,}602\cdot 10^{-13}\,\mathrm{J}$, Masse eines U-235-Kerns $235\cdot 1{,}66\cdot 10^{-27}\,\mathrm{kg}$). Wie viel U-235 wird pro Tag gespalten?`,
        ask: T`$m$ in kg`,
        answer: m,
        unit: 'kg',
        steps: [
          ['Thermische Leistung', T`$P_\text{th} = \dfrac{P_\text{el}}{\eta} \approx ${Q((Pel * 1e6) / eta, 'W')}$`],
          ['Energie pro Tag', T`$E = P_\text{th}\cdot 86\,400\,\mathrm{s} \approx ${Q(Eday, 'J')}$`],
          ['Anzahl Spaltungen', T`$N = \dfrac{E}{200\,\mathrm{MeV}} = \dfrac{${Q(Eday, 'J')}}{${Q(Ef, 'J')}} \approx ${F(N)}$`],
          ['Masse', T`$m = N\cdot 235\,u \approx ${Q(m, 'kg')}$`],
        ],
      };
    },
    verify: ({ Pel, eta }) => ((Pel * 1e6 * 24 * 3600) / eta / (200 * 1.602e-13)) * (235 * 1.66e-27),
  },
];
