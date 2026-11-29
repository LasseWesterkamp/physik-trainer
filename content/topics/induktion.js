const T = String.raw;

export default {
  id: 'induktion',
  title: 'Induktion, Generator und Transformator',
  short: 'Induktion',
  area: 'elek',
  grade: '9/10',
  summary: 'Elektromagnetische Induktion, Lenzsche Regel, Generator, Transformator, Energieübertragung',
  explain: T`
<h3>Elektromagnetische Induktion</h3>
<p>In einer Spule wird eine Spannung induziert, wenn sich das <b>Magnetfeld in der Spule ändert</b>: Magnet hinein- oder herausbewegen, Strom im Elektromagneten ein-/ausschalten, Spule drehen. Ruht der Magnet, wird keine Spannung induziert.</p>
<p>Die Induktionsspannung ist umso größer, je <b>schneller</b> die Änderung, je <b>stärker</b> das Feld und je <b>mehr Windungen</b> die Spule hat.</p>
<p><b>Lenzsche Regel:</b> Der Induktionsstrom ist so gerichtet, dass er seiner Ursache entgegenwirkt (z. B. Wirbelstrombremse).</p>

<h3>Generator</h3>
<p>Eine Spule dreht sich im Magnetfeld (oder ein Magnet in der Spule) → periodisch wechselnde Induktionsspannung: <b>Wechselspannung</b>. Energieumwandlung: mechanisch → elektrisch. In Deutschland: $f = 50\,\mathrm{Hz}$.</p>

<h3>Transformator</h3>
<svg class="fig" viewBox="0 0 320 150" role="img" aria-label="Transformator mit Eisenkern, Primär- und Sekundärspule">
  <rect x="80" y="25" width="160" height="100" class="soft" style="stroke-width:14;fill:none"/>
  <g class="thin">
    <path d="M70,45 L90,45 M70,57 L90,57 M70,69 L90,69 M70,81 L90,81 M70,93 L90,93 M70,105 L90,105"/>
    <path d="M230,55 L250,55 M230,70 L250,70 M230,85 L250,85 M230,100 L250,100"/>
  </g>
  <text x="40" y="80" text-anchor="middle" class="lbl">U₁</text><text x="80" y="142" text-anchor="middle" class="small">N₁ Windungen</text>
  <text x="285" y="80" text-anchor="middle" class="lbl">U₂</text><text x="240" y="142" text-anchor="middle" class="small">N₂ Windungen</text>
  <text x="160" y="80" text-anchor="middle" class="small">Eisenkern</text>
</svg>
<p>Wechselstrom in der Primärspule erzeugt ein wechselndes Magnetfeld im Eisenkern, das in der Sekundärspule eine Spannung induziert. Für einen idealen (verlustfreien) Transformator gilt:</p>
$$\frac{U_1}{U_2} = \frac{N_1}{N_2} \qquad \frac{I_1}{I_2} = \frac{N_2}{N_1} \qquad P_1 = P_2$$
<p>Mit Gleichspannung funktioniert ein Transformator nicht, weil sich das Feld nicht ändert.</p>

<h3>Energieübertragung mit Hochspannung</h3>
<p>Die Verlustleistung in der Leitung ist $P_V = I^2\cdot R_\text{Ltg}$. Bei gleicher übertragener Leistung $P = U\cdot I$ bedeutet hohe Spannung kleine Stromstärke. Doppelte Spannung → $\tfrac14$ der Verluste.</p>

<h3>Typische Fehler</h3>
<ul>
<li>„Ein ruhender Magnet in der Spule induziert eine Spannung.“ Nötig ist eine Änderung!</li>
<li>Stromverhältnis wie das Spannungsverhältnis aufgeschrieben. Ströme verhalten sich umgekehrt zu den Windungszahlen.</li>
<li>Gedacht, ein Transformator erzeuge Energie. Hochtransformierte Spannung bedeutet kleineren Strom.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Bedingung für Induktion`, b: T`Änderung des Magnetfelds in der Spule` },
    { l: 1, f: T`Generator: Energieumwandlung`, b: T`Mechanische → elektrische Energie` },
    { l: 1, f: T`Netzfrequenz in Deutschland`, b: T`$50\,\mathrm{Hz}$` },
    { l: 2, f: T`Spannungsübersetzung am Trafo`, b: T`$\dfrac{U_1}{U_2} = \dfrac{N_1}{N_2}$` },
    { l: 2, f: T`Stromübersetzung am idealen Trafo`, b: T`$\dfrac{I_1}{I_2} = \dfrac{N_2}{N_1}$` },
    { l: 2, f: T`Lenzsche Regel`, b: T`Der Induktionsstrom wirkt seiner Ursache entgegen` },
    { l: 2, f: T`Wovon hängt die Induktionsspannung ab?`, b: T`Geschwindigkeit der Änderung, Feldstärke, Windungszahl` },
    { l: 3, f: T`Leitungsverluste`, b: T`$P_V = I^2 R$; bei gleicher Leistung $P_V \sim 1/U^2$` },
    { l: 3, f: T`Warum funktioniert ein Trafo nicht mit Gleichspannung?`, b: T`Konstanter Strom → konstantes Feld → keine Flussänderung → keine Induktion` },
  ],
  questions: [
    {
      l: 1,
      q: T`Ein Stabmagnet liegt ruhig in einer Spule. Was zeigt das angeschlossene Messgerät?`,
      o: [
        [T`Keine Spannung`, true, T`Ohne Änderung des Magnetfelds keine Induktion.`],
        [T`Eine konstante Spannung`, false, T`Dazu müsste sich das Feld gleichmäßig ändern.`],
        [T`Eine Wechselspannung`, false, T`Dazu müsste sich der Magnet hin- und herbewegen.`],
        [T`Die Spannung hängt von der Stärke des Magneten ab`, false, T`Auch ein starker ruhender Magnet induziert nichts.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Fahrraddynamo ist ein Generator.`,
      a: true,
      e: T`Richtig: Ein rotierender Magnet induziert in einer Spule eine Wechselspannung.`,
    },
    {
      l: 1,
      q: T`Wie kann man die Induktionsspannung beim Hineinschieben eines Magneten vergrößern?`,
      o: [
        [T`Den Magneten schneller bewegen`, true, T`Schnellere Feldänderung → größere Spannung.`],
        [T`Den Magneten langsamer bewegen`, false, T`Langsamer heißt kleinere Spannung.`],
        [T`Weniger Windungen verwenden`, false, T`Mehr Windungen vergrößern die Spannung.`],
        [T`Den Magneten in der Spule ruhen lassen`, false, T`Dann gibt es gar keine Induktion.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Transformator kann auch Gleichspannung umspannen.`,
      a: false,
      e: T`Falsch: Er braucht ein sich änderndes Magnetfeld, also Wechselspannung.`,
    },
    {
      l: 2,
      q: T`Ein idealer Trafo hat $N_1 = 1200$, $N_2 = 60$ und $U_1 = 230\,\mathrm{V}$. Wie groß ist $U_2$?`,
      o: [
        [T`$11{,}5\,\mathrm{V}$`, true, T`$U_2 = U_1\cdot N_2/N_1 = 230\cdot 60/1200$.`],
        [T`$4600\,\mathrm{V}$`, false, T`Windungsverhältnis umgedreht.`],
        [T`$230\,\mathrm{V}$`, false, T`Bei unterschiedlichen Windungszahlen ändert sich die Spannung.`],
        [T`$1{,}15\,\mathrm{V}$`, false, T`Faktor 10 vertan.`],
      ],
    },
    {
      l: 2,
      q: T`An einem Trafo wird die Spannung auf ein Zehntel heruntertransformiert. Was gilt (ideal) für die Stromstärken?`,
      o: [
        [T`$I_2 = 10\cdot I_1$`, true, T`$P_1 = P_2$: kleinere Spannung, größerer Strom.`],
        [T`$I_2 = I_1/10$`, false, T`Dann wäre $P_2 = P_1/100$; Energie ginge verloren.`],
        [T`$I_2 = I_1$`, false, T`Dann wäre $P_2 = P_1/10$.`],
        [T`$I_2 = 100\cdot I_1$`, false, T`Dann wäre $P_2 = 10\cdot P_1$; Energie würde erzeugt.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Ein Magnet fällt in einem Kupferrohr langsamer als in einem Kunststoffrohr.`,
      a: true,
      e: T`Richtig: Im Kupfer werden Wirbelströme induziert, deren Magnetfeld den Fall bremst (Lenzsche Regel). Kunststoff leitet nicht.`,
    },
    {
      l: 2,
      q: T`Warum nutzt man für Überlandleitungen Hochspannung?`,
      o: [
        [T`Bei gleicher Leistung ist die Stromstärke klein und damit sind die Leitungsverluste $I^2R$ klein`, true, T`$P = UI$; hohe Spannung → kleiner Strom → kleine Verluste.`],
        [T`Hochspannung fließt schneller`, false, T`Es geht nicht um Geschwindigkeit, sondern um Verluste.`],
        [T`Damit die Leitungen dünner sein können und mehr Widerstand haben`, false, T`Mehr Widerstand wäre schlecht; man will die Verluste senken.`],
        [T`Kraftwerke können nur Hochspannung erzeugen`, false, T`Generatoren liefern z. B. 10–27 kV; erst Transformatoren spannen auf 380 kV hoch.`],
      ],
    },
    {
      l: 3,
      q: T`Eine Leistung wird statt mit $110\,\mathrm{kV}$ mit $380\,\mathrm{kV}$ über dieselbe Leitung übertragen. Um welchen Faktor sinken die Leitungsverluste ungefähr?`,
      o: [
        [T`etwa um den Faktor 12`, true, T`$P_V \sim 1/U^2$: $(380/110)^2 \approx 11{,}9$.`],
        [T`etwa um den Faktor 3,5`, false, T`Das ist nur das Spannungsverhältnis; der Strom geht aber quadratisch ein.`],
        [T`gar nicht`, false, T`Die Stromstärke sinkt, also sinken auch die Verluste.`],
        [T`etwa um den Faktor 40`, false, T`$3{,}5^3$ statt $3{,}5^2$.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Beim Herausziehen eines Magneten aus einer Spule wird eine Spannung mit umgekehrtem Vorzeichen induziert wie beim Hineinschieben.`,
      a: true,
      e: T`Richtig: Die Feldänderung hat das umgekehrte Vorzeichen (Feld nimmt ab statt zu).`,
    },
  ],
};
