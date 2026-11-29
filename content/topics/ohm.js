const T = String.raw;

export default {
  id: 'ohm',
  title: 'Widerstand und Ohmsches Gesetz',
  short: 'Ohmsches Gesetz',
  area: 'elek',
  grade: '9/10',
  summary: 'Elektrischer Widerstand, Kennlinien, Ohmsches Gesetz, spezifischer Widerstand',
  explain: T`
<h3>Elektrischer Widerstand</h3>
$$R = \frac{U}{I} \qquad [R] = 1\,\Omega = 1\,\mathrm{\tfrac{V}{A}}$$
<p>Der Widerstand gibt an, wie stark ein Bauteil den Strom bei gegebener Spannung „behindert“: großer Widerstand → kleine Stromstärke.</p>

<h3>Ohmsches Gesetz</h3>
<p>Bei konstanter Temperatur ist bei metallischen Leitern die Stromstärke proportional zur Spannung: $I \sim U$, also $R$ = konstant.</p>
<svg class="fig" viewBox="0 0 300 170" role="img" aria-label="I-U-Kennlinien eines ohmschen Widerstands und einer Glühlampe">
  <line x1="40" y1="145" x2="280" y2="145" class="axis"/><line x1="40" y1="145" x2="40" y2="15" class="axis"/>
  <path d="M40,145 L260,30" class="curve"/><text x="200" y="50" class="small">ohmscher Widerstand</text>
  <path d="M40,145 Q90,70 260,75" class="c3"/><text x="190" y="95" class="small">Glühlampe</text>
  <text x="26" y="20" class="lbl">I</text><text x="272" y="163" class="lbl">U</text>
</svg>
<p>Die Glühlampe ist <b>kein</b> ohmscher Widerstand: Der Glühfaden wird heiß, sein Widerstand steigt, die Kennlinie wird flacher.</p>

<h3>Widerstand eines Drahtes</h3>
$$R = \rho\cdot\frac{l}{A}$$
<p>$\rho$: spezifischer Widerstand (Materialkonstante), z. B. Kupfer $0{,}017\,\mathrm{\tfrac{\Omega\,mm^2}{m}}$, Konstantan $0{,}5\,\mathrm{\tfrac{\Omega\,mm^2}{m}}$. Doppelte Länge → doppelter Widerstand; doppelte Querschnittsfläche → halber Widerstand.</p>

<h3>Typische Fehler</h3>
<ul>
<li>$R = U\cdot I$ statt $R = U/I$.</li>
<li>Ohmsches Gesetz und Definition $R = U/I$ verwechselt: $R = U/I$ gilt immer, „$R$ konstant“ nur bei ohmschen Bauteilen.</li>
<li>mA und kΩ nicht umgerechnet: $1\,\mathrm{k\Omega}\cdot 1\,\mathrm{mA} = 1\,\mathrm{V}$.</li>
<li>Bei $R = \rho l/A$ den Durchmesser statt der Querschnittsfläche eingesetzt ($A = \pi d^2/4$).</li>
</ul>`,
  cards: [
    { l: 1, f: T`Definition des Widerstands`, b: T`$R = \dfrac{U}{I}$` },
    { l: 1, f: T`Einheit des Widerstands`, b: T`Ohm: $1\,\Omega = 1\,\mathrm{V/A}$` },
    { l: 1, f: T`Ohmsches Gesetz`, b: T`$I \sim U$ bei konstanter Temperatur ($R$ konstant)` },
    { l: 2, f: T`Kennlinie eines ohmschen Widerstands`, b: T`Ursprungsgerade im I-U-Diagramm` },
    { l: 2, f: T`Widerstand eines Drahtes`, b: T`$R = \rho\cdot\dfrac{l}{A}$` },
    { l: 2, f: T`Warum ist die Glühlampe nicht ohmsch?`, b: T`Ihr Widerstand steigt mit der Temperatur des Glühfadens` },
    { l: 2, f: T`$1\,\mathrm{k\Omega}$ bei $5\,\mathrm{mA}$: Spannung?`, b: T`$U = R I = 1000\,\Omega\cdot 0{,}005\,\mathrm{A} = 5\,\mathrm{V}$` },
    { l: 3, f: T`Spezifischer Widerstand von Kupfer`, b: T`$\rho \approx 0{,}017\,\mathrm{\tfrac{\Omega\, mm^2}{m}}$` },
    { l: 3, f: T`Querschnittsfläche eines Drahtes mit Durchmesser $d$`, b: T`$A = \pi\dfrac{d^2}{4}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`An einem Widerstand liegen $12\,\mathrm{V}$, es fließen $0{,}4\,\mathrm{A}$. Wie groß ist $R$?`,
      o: [
        [T`$30\,\Omega$`, true, T`$R = 12/0{,}4 = 30$.`],
        [T`$4{,}8\,\Omega$`, false, T`$U\cdot I$ statt $U/I$.`],
        [T`$0{,}033\,\Omega$`, false, T`$I/U$ statt $U/I$.`],
        [T`$30\,\mathrm{V}$`, false, T`Die Einheit des Widerstands ist Ohm.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Je größer der Widerstand, desto kleiner ist bei gleicher Spannung die Stromstärke.`,
      a: true,
      e: T`Richtig: $I = U/R$.`,
    },
    {
      l: 1,
      q: T`Bei einem ohmschen Widerstand wird die Spannung verdoppelt. Was passiert mit der Stromstärke?`,
      o: [
        [T`Sie verdoppelt sich`, true, T`$I \sim U$ bei konstantem $R$.`],
        [T`Sie halbiert sich`, false, T`Das wäre bei doppeltem Widerstand und gleicher Spannung.`],
        [T`Sie bleibt gleich`, false, T`Dann wäre $R$ nicht konstant.`],
        [T`Sie vervierfacht sich`, false, T`Die Leistung vervierfacht sich, nicht die Stromstärke.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Eine Glühlampe hat bei jeder Spannung denselben Widerstand.`,
      a: false,
      e: T`Falsch: Mit steigender Spannung wird der Faden heißer und sein Widerstand größer.`,
    },
    {
      l: 2,
      q: T`Wie ändert sich der Widerstand eines Drahtes, wenn man ihn doppelt so lang und doppelt so dick (doppelte Querschnittsfläche) macht?`,
      o: [
        [T`Er bleibt gleich`, true, T`$R \sim l/A$: Faktor $2/2 = 1$.`],
        [T`Er verdoppelt sich`, false, T`Nur die Länge betrachtet.`],
        [T`Er vervierfacht sich`, false, T`Die größere Fläche verkleinert den Widerstand.`],
        [T`Er halbiert sich`, false, T`Nur die Fläche betrachtet.`],
      ],
    },
    {
      l: 2,
      q: T`Durch einen $4{,}7\,\mathrm{k\Omega}$-Widerstand fließen $2\,\mathrm{mA}$. Welche Spannung liegt an?`,
      o: [
        [T`$9{,}4\,\mathrm{V}$`, true, T`$U = 4700\,\Omega\cdot 0{,}002\,\mathrm{A}$.`],
        [T`$9400\,\mathrm{V}$`, false, T`mA nicht in A umgerechnet.`],
        [T`$2{,}35\,\mathrm{V}$`, false, T`Geteilt statt multipliziert.`],
        [T`$0{,}0094\,\mathrm{V}$`, false, T`kΩ nicht in Ω umgerechnet.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Im I-U-Diagramm hat ein großer Widerstand eine steilere Ursprungsgerade als ein kleiner.`,
      a: false,
      e: T`Falsch: Die Steigung im I-U-Diagramm ist $I/U = 1/R$. Ein großer Widerstand hat die <i>flachere</i> Gerade.`,
    },
    {
      l: 2,
      q: T`Warum werden Verlängerungskabel für große Leistungen mit dickeren Adern gebaut?`,
      o: [
        [T`Größere Querschnittsfläche → kleinerer Widerstand → weniger Erwärmung`, true, T`$R = \rho l/A$; kleinerer Widerstand bedeutet weniger Verlustleistung im Kabel.`],
        [T`Damit die Spannung steigt`, false, T`Das Kabel erhöht die Spannung nicht.`],
        [T`Damit mehr Elektronen hineinpassen und sie schneller fließen`, false, T`Entscheidend ist der kleinere Widerstand, nicht eine „Kapazität“ des Kabels.`],
        [T`Aus optischen Gründen`, false, T`Es geht um Sicherheit und Verluste.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Kupferdraht ($\rho = 0{,}017\,\Omega\,\mathrm{mm^2/m}$) ist $50\,\mathrm{m}$ lang und hat $A = 1{,}5\,\mathrm{mm^2}$. Wie groß ist sein Widerstand?`,
      o: [
        [T`ca. $0{,}57\,\Omega$`, true, T`$R = 0{,}017\cdot 50/1{,}5 \approx 0{,}57\,\Omega$.`],
        [T`ca. $1{,}3\,\Omega$`, false, T`Mit $A$ multipliziert statt dividiert.`],
        [T`ca. $5{,}7\cdot 10^{5}\,\Omega$`, false, T`mm² in m² umgerechnet, obwohl $\rho$ schon in $\Omega\,\mathrm{mm^2/m}$ gegeben ist.`],
        [T`ca. $0{,}0005\,\Omega$`, false, T`Die Länge 50 m wurde nicht berücksichtigt.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Für eine Glühlampe gilt $R = U/I$ nicht.`,
      a: false,
      e: T`Falsch: $R = U/I$ ist die <i>Definition</i> des Widerstands und gilt immer. Nur ist $R$ bei der Lampe nicht konstant, sie erfüllt also nicht das Ohmsche Gesetz.`,
    },
  ],
};
