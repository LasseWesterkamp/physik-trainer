const T = String.raw;

export default {
  id: 'kraft',
  title: 'Kraft, Gewichtskraft und Hookesches Gesetz',
  short: 'Kraft',
  area: 'mech',
  grade: '7/8',
  summary: 'Wirkungen von Kräften, Kraftpfeile, Gewichtskraft und Ortsfaktor, Federkraftmesser',
  explain: T`
<h3>Kräfte erkennt man an ihren Wirkungen</h3>
<p>Eine Kraft kann einen Körper <b>verformen</b> oder seinen <b>Bewegungszustand ändern</b> (schneller, langsamer, andere Richtung). Einheit: Newton, $1\,\mathrm{N} = 1\,\mathrm{\tfrac{kg\,m}{s^2}}$.</p>
<p>Kräfte sind <b>gerichtete Größen</b> (Vektoren): Man zeichnet sie als Pfeil mit Angriffspunkt, Richtung und Länge (Betrag).</p>

<h3>Gewichtskraft</h3>
$$F_G = m\cdot g \qquad g_\text{Erde} = 9{,}81\,\mathrm{\tfrac{N}{kg}},\; g_\text{Mond} = 1{,}62\,\mathrm{\tfrac{N}{kg}}$$
<p>Der Ortsfaktor $g$ hängt vom Ort ab, die Masse nicht.</p>

<h3>Hookesches Gesetz</h3>
<p>Bei einer Schraubenfeder ist die Verlängerung proportional zur Kraft (im elastischen Bereich):</p>
$$F = D\cdot s \qquad [D] = 1\,\mathrm{\tfrac{N}{m}}$$
<svg class="fig" viewBox="0 0 320 170" role="img" aria-label="Feder mit angehängtem Gewicht und F-s-Diagramm">
  <g>
    <line x1="20" y1="15" x2="100" y2="15" class="axis"/>
    <path d="M60,15 L60,25 L72,32 L48,42 L72,52 L48,62 L72,72 L48,82 L60,89 L60,98" class="thin"/>
    <rect x="45" y="98" width="30" height="24" class="solid"/>
    <path d="M60,124 L60,158" class="curve"/><path d="M54,150 L60,160 L66,150" class="curve"/>
    <text x="68" y="150" class="lbl">F</text>
    <path d="M90,60 L90,98" class="dash"/><text x="94" y="84" class="lbl">s</text>
  </g>
  <g transform="translate(150,10)">
    <line x1="20" y1="140" x2="160" y2="140" class="axis"/><line x1="20" y1="140" x2="20" y2="10" class="axis"/>
    <path d="M20,140 L150,30" class="curve"/>
    <text x="8" y="14" class="lbl">F</text><text x="150" y="156" class="lbl">s</text>
    <text x="85" y="70" class="small">Steigung = D</text>
  </g>
</svg>

<h3>Kräfte addieren (auf einer Linie)</h3>
<p>Gleiche Richtung: Beträge addieren. Entgegengesetzt: Beträge subtrahieren, die Resultierende zeigt in Richtung der größeren Kraft. Heben sich Kräfte auf, herrscht <b>Kräftegleichgewicht</b>: Der Körper ruht oder bewegt sich gleichförmig.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Masse in N oder Gewichtskraft in kg angegeben.</li>
<li>Bei $F = D\cdot s$ die Gesamtlänge der Feder statt der <b>Verlängerung</b> eingesetzt.</li>
<li>cm nicht in m umgerechnet ($D$ in N/m!).</li>
<li>Glaube „ohne Kraft keine Bewegung“: Eine Kraft ist nur für <i>Änderungen</i> der Bewegung nötig.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Wirkungen einer Kraft`, b: T`Verformung und/oder Änderung des Bewegungszustands` },
    { l: 1, f: T`Einheit der Kraft`, b: T`Newton: $1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2}$` },
    { l: 1, f: T`Gewichtskraft`, b: T`$F_G = m\cdot g$` },
    { l: 1, f: T`Ortsfaktor auf der Erde`, b: T`$g = 9{,}81\,\mathrm{\tfrac{N}{kg}}$` },
    { l: 2, f: T`Hookesches Gesetz`, b: T`$F = D\cdot s$, $s$ = Verlängerung, $D$ = Federkonstante` },
    { l: 2, f: T`Ortsfaktor auf dem Mond`, b: T`$g \approx 1{,}62\,\mathrm{\tfrac{N}{kg}}$ (etwa ein Sechstel)` },
    { l: 2, f: T`Drei Bestimmungsstücke einer Kraft`, b: T`Betrag, Richtung, Angriffspunkt` },
    { l: 2, f: T`Kräftegleichgewicht`, b: T`Resultierende Kraft null → Körper ruht oder bewegt sich gleichförmig` },
    { l: 3, f: T`Zwei Federn hintereinander (gleich, je $D$)`, b: T`Gesamtfederkonstante $D/2$ (doppelte Verlängerung bei gleicher Kraft)` },
  ],
  questions: [
    {
      l: 1,
      q: T`Welche Gewichtskraft wirkt auf der Erde auf einen Körper mit $m = 2\,\mathrm{kg}$?`,
      o: [
        [T`$19{,}6\,\mathrm{N}$`, true, T`$F_G = 2\,\mathrm{kg}\cdot 9{,}81\,\mathrm{N/kg} \approx 19{,}6\,\mathrm{N}$.`],
        [T`$2\,\mathrm{N}$`, false, T`Masse und Kraft verwechselt.`],
        [T`$0{,}2\,\mathrm{N}$`, false, T`Durch $g$ geteilt statt multipliziert.`],
        [T`$19{,}6\,\mathrm{kg}$`, false, T`Die Gewichtskraft wird in Newton angegeben.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Körper, auf den keine Kraft wirkt, bleibt immer in Ruhe.`,
      a: false,
      e: T`Falsch: Er bleibt in Ruhe <i>oder</i> bewegt sich geradlinig gleichförmig weiter (Trägheitsprinzip).`,
    },
    {
      l: 1,
      q: T`Woran erkennt man NICHT, dass eine Kraft wirkt?`,
      o: [
        [T`Ein Auto fährt mit konstanter Geschwindigkeit geradeaus, ohne dass eine resultierende Kraft wirkt`, true, T`Gleichförmige Bewegung braucht keine resultierende Kraft.`],
        [T`Ein Ball wird gebremst`, false, T`Bremsen ist eine Änderung des Bewegungszustands → Kraft.`],
        [T`Eine Feder wird gedehnt`, false, T`Verformung → Kraft.`],
        [T`Ein Satellit läuft auf einer Kreisbahn`, false, T`Ständige Richtungsänderung → Kraft (Gravitation).`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Auf dem Mond ist die Gewichtskraft eines Körpers etwa sechsmal kleiner als auf der Erde.`,
      a: true,
      e: T`Richtig: $9{,}81 / 1{,}62 \approx 6$. Die Masse bleibt gleich.`,
    },
    {
      l: 2,
      q: T`Eine Feder verlängert sich bei $3\,\mathrm{N}$ um $6\,\mathrm{cm}$. Wie groß ist die Federkonstante?`,
      o: [
        [T`$50\,\mathrm{\tfrac{N}{m}}$`, true, T`$D = F/s = 3\,\mathrm{N}/0{,}06\,\mathrm{m} = 50\,\mathrm{N/m}$.`],
        [T`$0{,}5\,\mathrm{\tfrac{N}{m}}$`, false, T`cm nicht in m umgerechnet ($3/6$).`],
        [T`$18\,\mathrm{\tfrac{N}{m}}$`, false, T`$F\cdot s$ statt $F/s$.`],
        [T`$2\,\mathrm{\tfrac{N}{m}}$`, false, T`$s/F$ statt $F/s$.`],
      ],
    },
    {
      l: 2,
      q: T`Zwei Kinder ziehen an einem Seil in entgegengesetzte Richtungen mit $120\,\mathrm{N}$ und $90\,\mathrm{N}$. Wie groß ist die resultierende Kraft?`,
      o: [
        [T`$30\,\mathrm{N}$ in Richtung des stärkeren Kindes`, true, T`Entgegengesetzte Kräfte werden subtrahiert.`],
        [T`$210\,\mathrm{N}$`, false, T`Addieren gilt nur bei gleicher Richtung.`],
        [T`$0\,\mathrm{N}$`, false, T`Nur bei gleich großen Kräften heben sie sich auf.`],
        [T`$105\,\mathrm{N}$`, false, T`Mittelwert ist keine Kräfteaddition.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Bei doppelter Kraft verlängert sich eine Schraubenfeder (im elastischen Bereich) doppelt so stark.`,
      a: true,
      e: T`Richtig: $F \sim s$ (Hookesches Gesetz).`,
    },
    {
      l: 2,
      q: T`Ein Buch liegt ruhig auf dem Tisch. Welche Aussage stimmt?`,
      o: [
        [T`Gewichtskraft und Auflagekraft des Tisches sind gleich groß und entgegengesetzt`, true, T`Kräftegleichgewicht: Die Resultierende ist null, also bleibt das Buch in Ruhe.`],
        [T`Auf das Buch wirkt keine Kraft`, false, T`Die Gewichtskraft wirkt immer; sie wird nur durch den Tisch ausgeglichen.`],
        [T`Die Gewichtskraft ist größer, sonst würde es wegfliegen`, false, T`Dann würde das Buch nach unten beschleunigt.`],
        [T`Die Auflagekraft ist doppelt so groß wie die Gewichtskraft`, false, T`Dann würde das Buch nach oben beschleunigt.`],
      ],
    },
    {
      l: 3,
      q: T`Eine Feder ($D = 40\,\mathrm{N/m}$) wird auf der Erde und auf dem Mond mit demselben $200\,\mathrm{g}$-Stück belastet. Wie groß ist die Verlängerung auf dem Mond?`,
      o: [
        [T`ca. $0{,}81\,\mathrm{cm}$`, true, T`$s = mg_M/D = 0{,}2\cdot1{,}62/40\,\mathrm{m} \approx 0{,}0081\,\mathrm{m}$.`],
        [T`ca. $4{,}9\,\mathrm{cm}$`, false, T`Das ist die Verlängerung auf der Erde.`],
        [T`ca. $81\,\mathrm{cm}$`, false, T`$g$ in g statt kg eingesetzt (Faktor 1000) und falsch umgerechnet.`],
        [T`genauso viel wie auf der Erde`, false, T`Die Feder misst die Gewichtskraft, und die ist auf dem Mond kleiner.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Ein Federkraftmesser misst die Masse, eine Balkenwaage misst die Gewichtskraft.`,
      a: false,
      e: T`Umgekehrt: Der Federkraftmesser misst die Gewichtskraft (ortsabhängig). Die Balkenwaage vergleicht Massen und zeigt überall dasselbe.`,
    },
  ],
};
