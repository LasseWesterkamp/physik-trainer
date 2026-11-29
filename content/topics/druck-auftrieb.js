const T = String.raw;

export default {
  id: 'druck-auftrieb',
  title: 'Druck und Auftrieb',
  short: 'Druck',
  area: 'mech',
  grade: '7/8',
  summary: 'Kolbendruck, hydraulische Anlagen, Schweredruck, Luftdruck, Auftrieb, Schwimmen und Sinken',
  explain: T`
<h3>Druck</h3>
$$p = \frac{F}{A} \qquad [p] = 1\,\mathrm{Pa} = 1\,\mathrm{\tfrac{N}{m^2}}, \quad 1\,\mathrm{bar} = 10^5\,\mathrm{Pa} = 1000\,\mathrm{hPa}$$
<p>In einer eingeschlossenen Flüssigkeit (oder einem Gas) breitet sich der <b>Kolbendruck</b> nach allen Seiten gleichmäßig aus.</p>

<h3>Hydraulische Anlage</h3>
<p>Gleicher Druck an beiden Kolben: $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$ → $F_2 = F_1\cdot\dfrac{A_2}{A_1}$. Kraftgewinn gegen Wegverlust: $A_1 s_1 = A_2 s_2$.</p>

<h3>Schweredruck</h3>
<p>Durch das Gewicht der darüberliegenden Flüssigkeit:</p>
$$p = \rho\cdot g\cdot h$$
<p>In Wasser steigt der Druck pro $10\,\mathrm{m}$ Tiefe um etwa $1\,\mathrm{bar}$. Der Luftdruck auf Meereshöhe beträgt etwa $1013\,\mathrm{hPa} \approx 1\,\mathrm{bar}$.</p>

<h3>Auftrieb</h3>
<svg class="fig" viewBox="0 0 300 160" role="img" aria-label="Körper in Wasser mit Gewichtskraft und Auftriebskraft">
  <rect x="20" y="40" width="260" height="110" class="area"/>
  <line x1="20" y1="40" x2="280" y2="40" class="thin"/>
  <rect x="125" y="75" width="50" height="40" class="soft"/>
  <path d="M150,75 L150,22" class="c2"/><path d="M144,30 L150,20 L156,30" class="c2"/><text x="158" y="28" class="lbl">F<tspan baseline-shift="sub" font-size="9">A</tspan></text>
  <path d="M150,115 L150,150" class="c3"/><path d="M144,142 L150,152 L156,142" class="c3"/><text x="158" y="150" class="lbl">F<tspan baseline-shift="sub" font-size="9">G</tspan></text>
</svg>
<p><b>Archimedisches Prinzip:</b> Die Auftriebskraft ist gleich der Gewichtskraft der verdrängten Flüssigkeit:</p>
$$F_A = \rho_\text{Fl}\cdot g\cdot V_\text{verdrängt}$$
<ul>
<li>$F_A < F_G$ ($\rho_K > \rho_\text{Fl}$): Körper <b>sinkt</b></li>
<li>$F_A = F_G$ ($\rho_K = \rho_\text{Fl}$): Körper <b>schwebt</b></li>
<li>$F_A > F_G$ beim Untertauchen ($\rho_K < \rho_\text{Fl}$): Körper <b>steigt</b> und <b>schwimmt</b> dann so, dass $F_A = F_G$.</li>
</ul>

<h3>Typische Fehler</h3>
<ul>
<li>Fläche in cm² nicht in m² umgerechnet ($1\,\mathrm{cm^2} = 10^{-4}\,\mathrm{m^2}$).</li>
<li>Geglaubt, der Schweredruck hänge von der Form des Gefäßes oder der Wassermenge ab. Er hängt nur von der Tiefe ab!</li>
<li>Beim Auftrieb die Dichte des Körpers statt der Dichte der <b>Flüssigkeit</b> eingesetzt.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Definition des Drucks`, b: T`$p = \dfrac{F}{A}$` },
    { l: 1, f: T`Einheit des Drucks`, b: T`Pascal: $1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$; $1\,\mathrm{bar} = 10^5\,\mathrm{Pa}$` },
    { l: 1, f: T`Luftdruck auf Meereshöhe`, b: T`ca. $1013\,\mathrm{hPa} \approx 1\,\mathrm{bar}$` },
    { l: 2, f: T`Schweredruck`, b: T`$p = \rho\cdot g\cdot h$` },
    { l: 2, f: T`Hydraulische Presse`, b: T`$\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$` },
    { l: 2, f: T`Archimedisches Prinzip`, b: T`$F_A = \rho_\text{Fl}\cdot g\cdot V_\text{verdr}$ = Gewichtskraft der verdrängten Flüssigkeit` },
    { l: 2, f: T`Bedingung für Schweben`, b: T`$F_A = F_G$, also $\rho_\text{Körper} = \rho_\text{Flüssigkeit}$` },
    { l: 3, f: T`Druckzunahme in Wasser`, b: T`etwa $1\,\mathrm{bar}$ pro $10\,\mathrm{m}$ Tiefe` },
    { l: 3, f: T`Schwimmender Körper: eingetauchter Volumenanteil`, b: T`$\dfrac{V_\text{ein}}{V} = \dfrac{\rho_K}{\rho_\text{Fl}}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Warum sinkt man im Schnee mit Schneeschuhen weniger ein?`,
      o: [
        [T`Die Gewichtskraft verteilt sich auf eine größere Fläche, der Druck ist kleiner`, true, T`$p = F/A$: größeres $A$ → kleineres $p$.`],
        [T`Die Gewichtskraft wird kleiner`, false, T`Die Gewichtskraft bleibt gleich ($F_G = mg$).`],
        [T`Schneeschuhe haben einen Auftrieb`, false, T`Auftrieb gibt es in Flüssigkeiten und Gasen, nicht im Schnee.`],
        [T`Der Druck wird größer und drückt den Schnee fest`, false, T`Genau umgekehrt: Der Druck wird kleiner.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Der Schweredruck in $5\,\mathrm{m}$ Wassertiefe ist in einem schmalen Rohr genauso groß wie in einem großen See.`,
      a: true,
      e: T`Richtig: $p = \rho g h$ hängt nur von Dichte und Tiefe ab, nicht von der Form des Gefäßes („hydrostatisches Paradoxon“).`,
    },
    {
      l: 1,
      q: T`Eine Kraft von $50\,\mathrm{N}$ wirkt auf $0{,}5\,\mathrm{m^2}$. Wie groß ist der Druck?`,
      o: [
        [T`$100\,\mathrm{Pa}$`, true, T`$50/0{,}5 = 100$.`],
        [T`$25\,\mathrm{Pa}$`, false, T`$F\cdot A$ statt $F/A$.`],
        [T`$0{,}01\,\mathrm{Pa}$`, false, T`$A/F$ statt $F/A$.`],
        [T`$100\,\mathrm{N}$`, false, T`Druck wird in Pascal angegeben, nicht in Newton.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Körper schwimmt, weil er leichter als Wasser ist.`,
      a: false,
      e: T`Ungenau bzw. falsch: Entscheidend ist die <i>Dichte</i>. Ein Schiff aus Stahl ist viel schwerer als „etwas Wasser“, verdrängt aber so viel Wasser, dass $F_A = F_G$.`,
    },
    {
      l: 2,
      q: T`Ein Stein ($V = 200\,\mathrm{cm^3}$) ist vollständig in Wasser getaucht. Wie groß ist die Auftriebskraft?`,
      o: [
        [T`ca. $1{,}96\,\mathrm{N}$`, true, T`$F_A = 1000\cdot 9{,}81\cdot 2\cdot 10^{-4}\,\mathrm{N} \approx 1{,}96\,\mathrm{N}$.`],
        [T`ca. $1962\,\mathrm{N}$`, false, T`$\mathrm{cm^3}$ nicht in $\mathrm{m^3}$ umgerechnet ($10^{-6}$).`],
        [T`ca. $0{,}2\,\mathrm{N}$`, false, T`Ortsfaktor $g$ vergessen.`],
        [T`Das hängt von der Masse des Steins ab`, false, T`Der Auftrieb hängt nur vom verdrängten Volumen und der Flüssigkeit ab.`],
      ],
    },
    {
      l: 2,
      q: T`Bei einer hydraulischen Hebebühne ist $A_2 = 50\cdot A_1$. Am kleinen Kolben drückt man mit $200\,\mathrm{N}$. Welche Kraft wirkt am großen Kolben?`,
      o: [
        [T`$10\,000\,\mathrm{N}$`, true, T`Gleicher Druck: $F_2 = F_1\cdot A_2/A_1 = 200\cdot 50$.`],
        [T`$4\,\mathrm{N}$`, false, T`Umgekehrt: Am großen Kolben ist die Kraft größer.`],
        [T`$200\,\mathrm{N}$`, false, T`Gleich ist der Druck, nicht die Kraft.`],
        [T`$250\,\mathrm{N}$`, false, T`Addiert statt multipliziert.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Ein Taucher in $20\,\mathrm{m}$ Tiefe erfährt insgesamt etwa $3\,\mathrm{bar}$ Druck.`,
      a: true,
      e: T`Richtig: $\approx 2\,\mathrm{bar}$ Schweredruck des Wassers plus $\approx 1\,\mathrm{bar}$ Luftdruck.`,
    },
    {
      l: 2,
      q: T`Ein Ei sinkt in Leitungswasser, schwebt aber in Salzwasser. Warum?`,
      o: [
        [T`Salzwasser hat eine größere Dichte, daher ist der Auftrieb größer`, true, T`$F_A = \rho_\text{Fl} g V$ wächst mit der Dichte der Flüssigkeit.`],
        [T`Das Ei wird im Salzwasser leichter`, false, T`Masse und Gewichtskraft des Eis ändern sich nicht.`],
        [T`Salz zieht das Ei nach oben`, false, T`Es gibt keine solche Anziehung; entscheidend ist der Auftrieb.`],
        [T`Das Ei verdrängt im Salzwasser mehr Volumen`, false, T`Vollständig eingetaucht verdrängt es in beiden Fällen sein eigenes Volumen.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Holzklotz ($\rho = 600\,\mathrm{kg/m^3}$) schwimmt in Wasser. Welcher Anteil seines Volumens taucht ein?`,
      o: [
        [T`60 %`, true, T`Schwimmen: $F_A = F_G \Rightarrow \rho_W V_\text{ein} = \rho_H V$, also $V_\text{ein}/V = 0{,}6$.`],
        [T`40 %`, false, T`Das ist der Anteil, der herausragt.`],
        [T`100 %`, false, T`Dann würde er schweben; er hat aber eine kleinere Dichte als Wasser.`],
        [T`6 %`, false, T`Faktor 10 vertan.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Ein schwimmendes Schiff fährt vom Süßwasser ins Meer. Es taucht dort etwas weniger tief ein.`,
      a: true,
      e: T`Richtig: Meerwasser hat eine größere Dichte; für dieselbe Auftriebskraft ($=F_G$) braucht es weniger verdrängtes Volumen.`,
    },
  ],
};
