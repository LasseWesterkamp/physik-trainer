const T = String.raw;

export default {
  id: 'halbwertszeit',
  title: 'Halbwertszeit und Aktivität',
  short: 'Halbwertszeit',
  area: 'kern',
  grade: '9/10',
  summary: 'Zerfallsgesetz, Halbwertszeit, Aktivität in Becquerel, Altersbestimmung mit C-14',
  explain: T`
<h3>Halbwertszeit</h3>
<p>Die <b>Halbwertszeit</b> $T_{1/2}$ ist die Zeit, nach der die Hälfte der anfangs vorhandenen instabilen Kerne zerfallen ist. Sie ist für jedes Nuklid charakteristisch: Iod-131 etwa 8 Tage, Caesium-137 30 Jahre, C-14 5730 Jahre, U-238 4,5 Milliarden Jahre.</p>
<svg class="fig" viewBox="0 0 320 180" role="img" aria-label="Exponentielle Zerfallskurve mit Halbwertszeiten">
  <line x1="40" y1="150" x2="305" y2="150" class="axis"/><line x1="40" y1="150" x2="40" y2="10" class="axis"/>
  <path d="M40,20 C80,72 110,94 100,85 M40,20 Q100,105 160,117 T280,141" class="curve"/>
  <path d="M40,85 L100,85 L100,150 M40,117 L160,117 L160,150 M40,134 L220,134 L220,150" class="dash"/>
  <text x="34" y="24" text-anchor="end" class="small">N₀</text><text x="34" y="89" text-anchor="end" class="small">N₀/2</text>
  <text x="34" y="121" text-anchor="end" class="small">N₀/4</text><text x="34" y="138" text-anchor="end" class="small">N₀/8</text>
  <text x="100" y="166" text-anchor="middle" class="small">T½</text><text x="160" y="166" text-anchor="middle" class="small">2T½</text><text x="220" y="166" text-anchor="middle" class="small">3T½</text>
</svg>

<h3>Zerfallsgesetz</h3>
$$N(t) = N_0\cdot\left(\tfrac12\right)^{t/T_{1/2}}$$
<p>Nach $n$ Halbwertszeiten ist noch der Anteil $\left(\tfrac12\right)^n$ übrig: nach 1 → 50 %, nach 2 → 25 %, nach 3 → 12,5 %, nach 10 → weniger als 0,1 %.</p>

<h3>Aktivität</h3>
<p>Die Aktivität $A$ ist die Anzahl der Zerfälle pro Sekunde: Einheit Becquerel, $1\,\mathrm{Bq} = 1\,\mathrm{s^{-1}}$. Sie nimmt mit derselben Halbwertszeit ab: $A(t) = A_0\cdot\left(\tfrac12\right)^{t/T_{1/2}}$.</p>

<h3>C-14-Methode</h3>
<p>Lebende Organismen nehmen ständig C-14 auf; der Anteil bleibt konstant. Nach dem Tod zerfällt C-14 mit $T_{1/2} = 5730\,\mathrm{a}$. Aus dem Restanteil folgt das Alter: $t = T_{1/2}\cdot\log_2\dfrac{A_0}{A}$.</p>

<h3>Typische Fehler</h3>
<ul>
<li>„Nach zwei Halbwertszeiten ist alles zerfallen.“ Falsch: Es ist noch ein Viertel übrig.</li>
<li>Linear statt exponentiell gerechnet.</li>
<li>Gedacht, man könne vorhersagen, wann ein bestimmter Kern zerfällt. Das Gesetz gilt nur statistisch für viele Kerne.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Halbwertszeit`, b: T`Zeit, nach der die Hälfte der Kerne zerfallen ist` },
    { l: 1, f: T`Aktivität`, b: T`Zerfälle pro Sekunde; Einheit Becquerel ($1\,\mathrm{Bq} = 1\,\mathrm{s^{-1}}$)` },
    { l: 1, f: T`Rest nach 3 Halbwertszeiten`, b: T`$\left(\tfrac12\right)^3 = \tfrac18 = 12{,}5\,\%$` },
    { l: 2, f: T`Zerfallsgesetz`, b: T`$N(t) = N_0\cdot\left(\tfrac12\right)^{t/T_{1/2}}$` },
    { l: 2, f: T`Halbwertszeit von C-14`, b: T`ca. $5730$ Jahre` },
    { l: 2, f: T`Ist der Zerfall eines einzelnen Kerns vorhersagbar?`, b: T`Nein, er ist zufällig; nur für viele Kerne gilt das Zerfallsgesetz statistisch` },
    { l: 2, f: T`Halbwertszeit von Iod-131`, b: T`ca. 8 Tage (wichtig bei Reaktorunfällen und Schilddrüsenmedizin)` },
    { l: 3, f: T`Alter aus Restaktivität`, b: T`$t = T_{1/2}\cdot\log_2\dfrac{A_0}{A} = T_{1/2}\cdot\dfrac{\ln(A_0/A)}{\ln 2}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Eine Probe hat die Aktivität $800\,\mathrm{Bq}$ und $T_{1/2} = 2\,\mathrm{h}$. Wie groß ist die Aktivität nach $6\,\mathrm{h}$?`,
      o: [
        [T`$100\,\mathrm{Bq}$`, true, T`3 Halbwertszeiten: $800 \to 400 \to 200 \to 100$.`],
        [T`$0\,\mathrm{Bq}$`, false, T`Der Zerfall ist exponentiell; die Aktivität wird nie schlagartig null.`],
        [T`$266\,\mathrm{Bq}$`, false, T`$800/3$: linear statt exponentiell gerechnet.`],
        [T`$200\,\mathrm{Bq}$`, false, T`Das ist nach 2 Halbwertszeiten (4 h).`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Nach zwei Halbwertszeiten sind alle radioaktiven Kerne zerfallen.`,
      a: false,
      e: T`Falsch: Nach jeder Halbwertszeit halbiert sich der Rest. Nach zwei ist noch ein Viertel übrig.`,
    },
    {
      l: 1,
      q: T`Was bedeutet eine Aktivität von $50\,\mathrm{Bq}$?`,
      o: [
        [T`Pro Sekunde zerfallen im Mittel 50 Kerne`, true, T`$1\,\mathrm{Bq}$ = ein Zerfall pro Sekunde.`],
        [T`Es sind noch 50 Kerne vorhanden`, false, T`Die Aktivität ist eine Rate, keine Anzahl.`],
        [T`Die Halbwertszeit beträgt 50 s`, false, T`Halbwertszeit und Aktivität sind verschiedene Größen.`],
        [T`Die Dosis beträgt $50\,\mathrm{Sv}$`, false, T`Die Dosis wird in Sievert gemessen und beschreibt die Wirkung auf den Körper.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Die Halbwertszeit eines Nuklids hängt nicht davon ab, wie viel Stoff vorhanden ist.`,
      a: true,
      e: T`Richtig: Sie ist eine Eigenschaft des Nuklids.`,
    },
    {
      l: 2,
      q: T`Welcher Anteil eines Nuklids ist nach 5 Halbwertszeiten noch vorhanden?`,
      o: [
        [T`ca. 3,1 %`, true, T`$(1/2)^5 = 1/32 \approx 0{,}031$.`],
        [T`10 %`, false, T`Linear: $100\,\% - 5\cdot 18\,\%$ ergibt keinen Sinn; es halbiert sich.`],
        [T`0 %`, false, T`Exponentieller Zerfall erreicht nie genau null (für viele Kerne).`],
        [T`ca. 6,25 %`, false, T`Das ist nach 4 Halbwertszeiten.`],
      ],
    },
    {
      l: 2,
      q: T`Warum verwendet man in der Medizin gern Nuklide mit kurzer Halbwertszeit (z. B. Tc-99m, 6 h)?`,
      o: [
        [T`Die Strahlenbelastung für den Patienten endet schnell`, true, T`Nach wenigen Tagen ist kaum noch Aktivität übrig.`],
        [T`Sie sind besonders billig`, false, T`Entscheidend ist der Strahlenschutz.`],
        [T`Sie strahlen weniger stark`, false, T`Kurze Halbwertszeit heißt anfangs sogar hohe Aktivität pro Kern.`],
        [T`Sie werden nicht vom Körper aufgenommen`, false, T`Sie sollen gerade gezielt aufgenommen werden (Diagnostik).`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Man kann vorhersagen, welcher Kern in einer Probe als nächster zerfällt.`,
      a: false,
      e: T`Falsch: Der Zerfall einzelner Kerne ist zufällig.`,
    },
    {
      l: 2,
      q: T`Ein Fund enthält nur noch $25\,\%$ des ursprünglichen C-14 ($T_{1/2} = 5730\,\mathrm{a}$). Wie alt ist er?`,
      o: [
        [T`ca. $11\,460$ Jahre`, true, T`25 % = 2 Halbwertszeiten.`],
        [T`ca. $4300$ Jahre`, false, T`$0{,}75\cdot 5730$: linear gerechnet.`],
        [T`ca. $22\,920$ Jahre`, false, T`Das wären 4 Halbwertszeiten (6,25 %).`],
        [T`ca. $1432$ Jahre`, false, T`$5730/4$ ergibt keinen Sinn.`],
      ],
    },
    {
      l: 3,
      q: T`Nach $24$ Tagen ist die Aktivität einer Probe auf $\tfrac18$ gesunken. Wie groß ist die Halbwertszeit?`,
      o: [
        [T`8 Tage`, true, T`$1/8 = (1/2)^3$, also 3 Halbwertszeiten in 24 Tagen.`],
        [T`3 Tage`, false, T`$24/8$: die 8 ist der Nenner des Anteils, keine Anzahl von Halbwertszeiten.`],
        [T`12 Tage`, false, T`Das wären nur 2 Halbwertszeiten (Rest $1/4$).`],
        [T`$24$ Tage`, false, T`Dann wäre noch die Hälfte übrig.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`In $1\,\mathrm{g}$ eines Nuklids mit kurzer Halbwertszeit ist die Aktivität größer als in $1\,\mathrm{g}$ eines Nuklids (ähnlicher Massenzahl) mit langer Halbwertszeit.`,
      a: true,
      e: T`Richtig: Bei gleicher Kernzahl zerfallen pro Sekunde umso mehr Kerne, je kürzer die Halbwertszeit ist ($A = \tfrac{\ln 2}{T_{1/2}}N$).`,
    },
  ],
};
