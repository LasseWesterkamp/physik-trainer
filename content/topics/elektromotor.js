const T = String.raw;

export default {
  id: 'elektromotor',
  title: 'Lorentzkraft und Elektromotor',
  short: 'Elektromotor',
  area: 'elek',
  grade: '9/10',
  summary: 'Kraft auf stromdurchflossene Leiter im Magnetfeld, Drei-Finger-Regel, Gleichstrommotor',
  explain: T`
<h3>Kraft auf einen stromdurchflossenen Leiter</h3>
<p>Fließt Strom durch einen Leiter, der quer zu den Feldlinien eines Magnetfelds liegt, wirkt auf ihn eine Kraft (Leiterschaukel-Versuch). Ursache: die <b>Lorentzkraft</b> auf die bewegten Ladungsträger.</p>
<ul>
<li>Die Kraft steht senkrecht auf Stromrichtung <i>und</i> Feldrichtung.</li>
<li>Strom oder Feld umpolen → Kraft kehrt um. Beides umpolen → gleiche Richtung.</li>
<li>Strom parallel zu den Feldlinien → keine Kraft.</li>
</ul>
<p><b>Drei-Finger-Regel der rechten Hand</b> (technische Stromrichtung): Daumen = Ursache (Strom $I$), Zeigefinger = Vermittlung (Feld $B$), Mittelfinger = Wirkung (Kraft $F$). Mit Elektronenbewegung nimmt man die linke Hand.</p>
<svg class="fig" viewBox="0 0 320 150" role="img" aria-label="Leiterschaukel zwischen den Polen eines Hufeisenmagneten">
  <rect x="40" y="30" width="60" height="90" style="fill:var(--bad-soft);stroke:var(--bad)"/><text x="70" y="80" text-anchor="middle">N</text>
  <rect x="220" y="30" width="60" height="90" style="fill:var(--accent-soft);stroke:var(--fig-2)"/><text x="250" y="80" text-anchor="middle">S</text>
  <path d="M110,60 L210,60 M110,75 L210,75 M110,90 L210,90" class="dash"/><text x="160" y="52" text-anchor="middle" class="small">B</text>
  <circle cx="160" cy="75" r="9" style="fill:var(--surface)" class="thin"/><circle cx="160" cy="75" r="2.5" class="solid"/>
  <text x="176" y="72" class="small">I (aus der Ebene)</text>
  <path d="M160,86 L160,130" class="curve"/><path d="M154,122 L160,132 L166,122" class="curve"/><text x="168" y="130" class="lbl">F</text>
</svg>
<p>Betrag (Leiter senkrecht zum Feld): $F = B\cdot I\cdot l$. Für eine einzelne bewegte Ladung: $F = q\cdot v\cdot B$.</p>

<h3>Gleichstrommotor</h3>
<p>Eine drehbar gelagerte Spule (Rotor) im Magnetfeld erfährt ein Drehmoment. Der <b>Kommutator</b> (Polwender) kehrt nach jeder halben Umdrehung die Stromrichtung in der Spule um, sodass sich der Rotor immer weiter in dieselbe Richtung dreht.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Gedacht, die Kraft wirke entlang der Feldlinien. Sie steht senkrecht dazu!</li>
<li>Rechte und linke Hand verwechselt (technische Stromrichtung vs. Elektronenbewegung).</li>
<li>Ohne Kommutator würde der Motor nur bis in die Gleichgewichtslage drehen und dort pendeln.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Wann wirkt eine Kraft auf einen Leiter im Magnetfeld?`, b: T`Wenn Strom fließt und der Leiter nicht parallel zu den Feldlinien liegt` },
    { l: 1, f: T`Richtung der Lorentzkraft`, b: T`Senkrecht zu Strom- und Feldrichtung` },
    { l: 1, f: T`Aufgabe des Kommutators`, b: T`Polt den Strom in der Spule nach jeder halben Umdrehung um → Drehung in eine Richtung` },
    { l: 2, f: T`Drei-Finger-Regel (rechte Hand)`, b: T`Daumen: Strom (technisch), Zeigefinger: Feld B, Mittelfinger: Kraft F` },
    { l: 2, f: T`Kraft auf einen Leiter senkrecht zum Feld`, b: T`$F = B\cdot I\cdot l$` },
    { l: 2, f: T`Lorentzkraft auf eine bewegte Ladung`, b: T`$F = q\cdot v\cdot B$ (für $v \perp B$)` },
    { l: 2, f: T`Strom und Feld werden gleichzeitig umgepolt`, b: T`Die Kraftrichtung bleibt gleich` },
    { l: 3, f: T`Einheit Tesla`, b: T`$1\,\mathrm{T} = 1\,\mathrm{\tfrac{N}{A\,m}} = 1\,\mathrm{\tfrac{V\,s}{m^2}}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Eine Leiterschaukel schwingt nach außen, wenn Strom fließt. Was passiert, wenn man die Stromrichtung umkehrt?`,
      o: [
        [T`Sie schwingt nach innen`, true, T`Die Kraftrichtung kehrt sich mit der Stromrichtung um.`],
        [T`Sie schwingt wieder nach außen`, false, T`Das wäre der Fall, wenn man Strom <i>und</i> Feld umpolt.`],
        [T`Sie bewegt sich nicht mehr`, false, T`Es fließt weiterhin Strom quer zum Feld.`],
        [T`Sie wird nach oben gezogen`, false, T`Die Kraft wirkt weiterhin senkrecht zu Feld und Strom.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Liegt ein stromdurchflossener Leiter parallel zu den Feldlinien, wirkt keine Kraft auf ihn.`,
      a: true,
      e: T`Richtig: Die Lorentzkraft hängt vom Anteil der Bewegung senkrecht zum Feld ab; parallel ist dieser null.`,
    },
    {
      l: 1,
      q: T`Wozu dient der Kommutator im Gleichstrommotor?`,
      o: [
        [T`Er polt den Strom in der Spule regelmäßig um`, true, T`So bleibt das Drehmoment immer in dieselbe Drehrichtung gerichtet.`],
        [T`Er verstärkt das Magnetfeld`, false, T`Das macht ein Eisenkern, nicht der Kommutator.`],
        [T`Er wandelt Wechselstrom in Gleichstrom um`, false, T`Beim Motor wird der Gleichstrom zu einem Wechselstrom in der Spule gemacht, nicht umgekehrt.`],
        [T`Er bremst den Motor`, false, T`Ohne ihn würde der Motor stehen bleiben; er sorgt gerade für Dauerdrehung.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Die Kraft auf einen Leiter im Magnetfeld wirkt in Richtung der Feldlinien.`,
      a: false,
      e: T`Falsch: Sie steht senkrecht auf den Feldlinien und auf der Stromrichtung.`,
    },
    {
      l: 2,
      q: T`Wie ändert sich die Kraft auf einen Leiter, wenn die Stromstärke verdoppelt und die Flussdichte halbiert wird?`,
      o: [
        [T`Sie bleibt gleich`, true, T`$F = BIl$: $2\cdot\tfrac12 = 1$.`],
        [T`Sie verdoppelt sich`, false, T`Nur die Stromstärke betrachtet.`],
        [T`Sie vervierfacht sich`, false, T`$B$ wird halbiert, nicht verdoppelt.`],
        [T`Sie halbiert sich`, false, T`Nur das Feld betrachtet.`],
      ],
    },
    {
      l: 2,
      q: T`Bei der Drei-Finger-Regel der rechten Hand zeigt der Zeigefinger in Richtung …`,
      o: [
        [T`… des Magnetfelds (von N nach S)`, true, T`Ursache (Daumen) = Strom, Vermittlung (Zeigefinger) = Feld, Wirkung (Mittelfinger) = Kraft.`],
        [T`… der Kraft`, false, T`Die Kraft zeigt der Mittelfinger.`],
        [T`… des Stroms`, false, T`Der Strom ist der Daumen.`],
        [T`… der Elektronenbewegung`, false, T`Für Elektronen benutzt man die linke Hand und den Daumen.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Ein Elektronenstrahl in einer Braunschen Röhre lässt sich mit einem Magneten ablenken.`,
      a: true,
      e: T`Richtig: Auf die bewegten Elektronen wirkt die Lorentzkraft $F = evB$.`,
    },
    {
      l: 2,
      q: T`Welche Energieumwandlung findet im Elektromotor statt?`,
      o: [
        [T`Elektrische → mechanische Energie (+ etwas Wärme)`, true, T`Der Motor ist ein Energiewandler; Verluste durch Reibung und Erwärmung der Wicklung.`],
        [T`Mechanische → elektrische Energie`, false, T`Das ist der Generator.`],
        [T`Chemische → elektrische Energie`, false, T`Das ist eine Batterie.`],
        [T`Magnetische Energie wird erzeugt`, false, T`Das Magnetfeld vermittelt nur; Energie wird nicht erzeugt.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Leiter der Länge $5\,\mathrm{cm}$ führt $2\,\mathrm{A}$ senkrecht zu einem Feld von $0{,}1\,\mathrm{T}$. Wie groß ist die Kraft?`,
      o: [
        [T`$10\,\mathrm{mN}$`, true, T`$F = 0{,}1\cdot 2\cdot 0{,}05\,\mathrm{N} = 0{,}01\,\mathrm{N}$.`],
        [T`$1\,\mathrm{N}$`, false, T`cm nicht in m umgerechnet.`],
        [T`$0{,}1\,\mathrm{mN}$`, false, T`Faktor 100 vertan.`],
        [T`$2{,}5\,\mathrm{N}$`, false, T`Größen dividiert statt multipliziert.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Die Lorentzkraft verrichtet an einem geladenen Teilchen keine Arbeit, weil sie stets senkrecht zur Bewegung wirkt.`,
      a: true,
      e: T`Richtig: Sie ändert nur die Richtung der Geschwindigkeit, nicht ihren Betrag (daher Kreisbahnen im homogenen Feld).`,
    },
  ],
};
