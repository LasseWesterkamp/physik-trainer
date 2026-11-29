const T = String.raw;

export default {
  id: 'stromkreise',
  title: 'Stromkreis, Stromstärke und Spannung',
  short: 'Stromkreise',
  area: 'elek',
  grade: '7/8',
  summary: 'Geschlossener Stromkreis, Leiter und Isolatoren, Ladung, Stromstärke, Spannung, Messgeräte',
  explain: T`
<h3>Der Stromkreis</h3>
<p>Strom fließt nur in einem <b>geschlossenen</b> Kreis aus Quelle, Leitern und Verbraucher. <b>Leiter</b> (Metalle, Graphit, Salzwasser) enthalten frei bewegliche Ladungsträger; <b>Isolatoren</b> (Kunststoff, Glas, Luft, reines Wasser) nicht.</p>
<svg class="fig" viewBox="0 0 320 170" role="img" aria-label="Schaltplan mit Batterie, Schalter, Lampe, Amperemeter in Reihe und Voltmeter parallel zur Lampe">
  <path d="M40,40 L280,40 L280,140 L40,140 Z" class="thin"/>
  <rect x="30" y="80" width="20" height="4" class="solid"/><rect x="34" y="92" width="12" height="4" class="solid"/>
  <rect x="25" y="70" width="30" height="40" style="fill:var(--surface)"/>
  <line x1="28" y1="85" x2="52" y2="85" class="axis" style="stroke-width:3"/><line x1="34" y1="94" x2="46" y2="94" class="axis" style="stroke-width:3"/>
  <text x="62" y="95" class="small">Quelle</text>
  <circle cx="160" cy="40" r="13" style="fill:var(--surface)" class="thin"/><path d="M151,31 L169,49 M169,31 L151,49" class="thin"/><text x="160" y="20" text-anchor="middle" class="small">Lampe</text>
  <circle cx="280" cy="90" r="13" style="fill:var(--surface)" class="thin"/><text x="280" y="95" text-anchor="middle">A</text>
  <path d="M130,40 L130,80 L190,80 L190,40" class="dash"/>
  <circle cx="160" cy="80" r="11" style="fill:var(--surface)" class="thin"/><text x="160" y="85" text-anchor="middle">V</text>
  <path d="M120,140 L150,128" class="thin"/><rect x="110" y="135" width="44" height="12" style="fill:var(--surface)"/>
  <path d="M112,140 L120,140 L146,128" class="thin"/><text x="132" y="162" text-anchor="middle" class="small">Schalter</text>
</svg>
<p>Das <b>Amperemeter</b> wird in <b>Reihe</b> geschaltet (der ganze Strom muss hindurch), das <b>Voltmeter parallel</b> zum Bauteil.</p>

<h3>Ladung und Stromstärke</h3>
<p>Elektrischer Strom ist bewegte Ladung. Die Stromstärke gibt an, wie viel Ladung pro Zeit durch einen Leiterquerschnitt fließt:</p>
$$I = \frac{Q}{t} \qquad [I] = 1\,\mathrm{A}, \quad [Q] = 1\,\mathrm{C} = 1\,\mathrm{A\,s}$$
<p>Elementarladung: $e = 1{,}602\cdot 10^{-19}\,\mathrm{C}$. Technische Stromrichtung: von + nach −; Elektronen bewegen sich von − nach +.</p>

<h3>Spannung</h3>
<p>Die Spannung $U$ (Einheit Volt) ist der „Antrieb“ des Stroms. Sie gibt an, wie viel Energie pro Ladung übertragen wird: $U = \dfrac{E}{Q}$, also $1\,\mathrm{V} = 1\,\mathrm{\tfrac{J}{C}}$.</p>
<p>Akkukapazität in mAh ist eine Ladung: $1\,\mathrm{mAh} = 3{,}6\,\mathrm{C}$.</p>

<h3>Typische Fehler</h3>
<ul>
<li>„Strom wird im Verbraucher verbraucht.“ Falsch: Die Stromstärke ist vor und hinter der Lampe gleich. Umgewandelt wird <i>Energie</i>.</li>
<li>Amperemeter parallel geschaltet → Kurzschluss durch das Messgerät.</li>
<li>Spannung und Stromstärke verwechselt: Spannung liegt <i>an</i>, Strom fließt <i>durch</i>.</li>
<li>mAh als Stromstärke gedeutet. Es ist eine Ladung (Stromstärke · Zeit).</li>
</ul>`,
  cards: [
    { l: 1, f: T`Bedingung, damit Strom fließt`, b: T`Geschlossener Stromkreis mit einer Spannungsquelle` },
    { l: 1, f: T`Leiter vs. Isolator`, b: T`Leiter haben frei bewegliche Ladungsträger (z. B. Metalle), Isolatoren nicht (z. B. Kunststoff)` },
    { l: 1, f: T`Wie wird ein Amperemeter geschaltet?`, b: T`In Reihe zum Bauteil` },
    { l: 1, f: T`Wie wird ein Voltmeter geschaltet?`, b: T`Parallel zum Bauteil` },
    { l: 2, f: T`Definition der Stromstärke`, b: T`$I = \dfrac{Q}{t}$, Einheit Ampere` },
    { l: 2, f: T`Elementarladung`, b: T`$e = 1{,}602\cdot 10^{-19}\,\mathrm{C}$` },
    { l: 2, f: T`Spannung als Energie pro Ladung`, b: T`$U = \dfrac{E}{Q}$, $1\,\mathrm{V} = 1\,\mathrm{J/C}$` },
    { l: 2, f: T`Technische Stromrichtung`, b: T`Von Plus nach Minus (Elektronen fließen von Minus nach Plus)` },
    { l: 3, f: T`$1\,\mathrm{mAh}$ in Coulomb`, b: T`$10^{-3}\,\mathrm{A}\cdot 3600\,\mathrm{s} = 3{,}6\,\mathrm{C}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Welcher Stoff ist ein guter elektrischer Leiter?`,
      o: [
        [T`Kupfer`, true, T`Metalle haben viele freie Elektronen.`],
        [T`Glas`, false, T`Glas ist ein Isolator.`],
        [T`Gummi`, false, T`Gummi isoliert; deshalb werden Kabel damit ummantelt.`],
        [T`Trockene Luft`, false, T`Luft isoliert (außer bei sehr hohen Spannungen, z. B. Blitz).`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Hinter einer leuchtenden Lampe ist die Stromstärke kleiner als davor, weil die Lampe Strom verbraucht.`,
      a: false,
      e: T`Falsch: Im unverzweigten Stromkreis ist die Stromstärke überall gleich. Die Lampe wandelt elektrische Energie in Licht und Wärme um.`,
    },
    {
      l: 1,
      q: T`Wie muss man ein Voltmeter anschließen, um die Spannung an einer Lampe zu messen?`,
      o: [
        [T`Parallel zur Lampe`, true, T`Die Spannung liegt zwischen den beiden Anschlüssen der Lampe an.`],
        [T`In Reihe zur Lampe`, false, T`So wird ein Amperemeter angeschlossen; ein Voltmeter in Reihe würde den Stromkreis praktisch unterbrechen.`],
        [T`Direkt an die Pole ohne Lampe`, false, T`Dann misst man die Quellspannung, nicht die Spannung an der Lampe.`],
        [T`Egal, Hauptsache im Stromkreis`, false, T`Die Schaltungsart ist entscheidend.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Elektronen bewegen sich im Draht vom Minuspol zum Pluspol.`,
      a: true,
      e: T`Richtig. Die technische Stromrichtung (+ → −) wurde festgelegt, bevor man die Elektronen kannte.`,
    },
    {
      l: 2,
      q: T`Durch eine Lampe fließen $0{,}5\,\mathrm{A}$ für $2\,\mathrm{min}$. Welche Ladung fließt hindurch?`,
      o: [
        [T`$60\,\mathrm{C}$`, true, T`$Q = I\cdot t = 0{,}5\,\mathrm{A}\cdot 120\,\mathrm{s}$.`],
        [T`$1\,\mathrm{C}$`, false, T`Minuten nicht in Sekunden umgerechnet.`],
        [T`$240\,\mathrm{C}$`, false, T`Durch $I$ geteilt statt multipliziert.`],
        [T`$0{,}25\,\mathrm{C}$`, false, T`$I/t$ in Minuten gerechnet.`],
      ],
    },
    {
      l: 2,
      q: T`Was gibt die Spannung $U = 230\,\mathrm{V}$ an?`,
      o: [
        [T`Pro Coulomb Ladung werden $230\,\mathrm{J}$ Energie übertragen`, true, T`$U = E/Q$.`],
        [T`Es fließen $230$ Elektronen pro Sekunde`, false, T`Das wäre eine (winzige) Stromstärke.`],
        [T`Der Strom ist $230\,\mathrm{A}$ stark`, false, T`Spannung und Stromstärke sind verschiedene Größen.`],
        [T`Das Gerät hat die Leistung $230\,\mathrm{W}$`, false, T`Die Leistung hängt zusätzlich von der Stromstärke ab: $P = UI$.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Ein Amperemeter hat einen sehr kleinen Innenwiderstand, ein Voltmeter einen sehr großen.`,
      a: true,
      e: T`Richtig: Das Amperemeter soll den Strom nicht behindern, das Voltmeter soll möglichst keinen Strom abzweigen.`,
    },
    {
      l: 2,
      q: T`Was passiert bei einem Kurzschluss?`,
      o: [
        [T`Der Strom fließt fast ohne Widerstand, die Stromstärke wird sehr groß`, true, T`Dadurch erhitzen sich die Leitungen stark; die Sicherung muss auslösen.`],
        [T`Der Strom hört auf zu fließen`, false, T`Das passiert bei einer Unterbrechung, nicht bei einem Kurzschluss.`],
        [T`Die Spannung wird sehr groß`, false, T`Die Quellspannung steigt nicht; die Stromstärke steigt.`],
        [T`Die Lampe leuchtet heller`, false, T`Die Lampe wird überbrückt und geht aus.`],
      ],
    },
    {
      l: 3,
      q: T`Wie viele Elektronen fließen pro Sekunde durch einen Draht bei $I = 1\,\mathrm{A}$?`,
      o: [
        [T`ca. $6{,}2\cdot 10^{18}$`, true, T`$N = Q/e = 1\,\mathrm{C}/1{,}602\cdot 10^{-19}\,\mathrm{C}$.`],
        [T`ca. $1{,}6\cdot 10^{-19}$`, false, T`Das ist die Ladung eines Elektrons, keine Anzahl.`],
        [T`genau 1`, false, T`$1\,\mathrm{A}$ heißt $1\,\mathrm{C}$ pro Sekunde, und $1\,\mathrm{C}$ sind sehr viele Elektronen.`],
        [T`ca. $6{,}0\cdot 10^{23}$`, false, T`Das ist die Avogadro-Konstante, nicht die richtige Zahl.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Ein Akku mit $3000\,\mathrm{mAh}$ kann ein Gerät mit $I = 300\,\mathrm{mA}$ etwa $10\,\mathrm{h}$ lang versorgen.`,
      a: true,
      e: T`Richtig: $t = Q/I = 3000\,\mathrm{mAh}/300\,\mathrm{mA} = 10\,\mathrm{h}$.`,
    },
  ],
};
