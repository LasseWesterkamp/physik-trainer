const T = String.raw;

export default {
  id: 'temperatur',
  title: 'Temperatur, Teilchenmodell und Aggregatzustände',
  short: 'Temperatur',
  area: 'owa',
  grade: '5/6',
  summary: 'Temperaturskalen, Teilchenmodell, Aggregatzustände und Übergänge, Wärmeausdehnung, Anomalie des Wassers',
  explain: T`
<h3>Temperatur und Teilchenmodell</h3>
<p>Alle Stoffe bestehen aus kleinsten Teilchen, die sich ständig bewegen. Die <b>Temperatur</b> ist ein Maß für die mittlere Bewegungsenergie dieser Teilchen: je heißer, desto heftiger die Bewegung.</p>
<p>Skalen: Celsius ($0\,{}^\circ\mathrm{C}$ Gefrierpunkt, $100\,{}^\circ\mathrm{C}$ Siedepunkt von Wasser bei Normaldruck) und Kelvin (absolute Skala):</p>
$$T/\mathrm{K} = \vartheta/{}^\circ\mathrm{C} + 273{,}15$$
<p>Am absoluten Nullpunkt $0\,\mathrm{K} = -273{,}15\,{}^\circ\mathrm{C}$ hätte die Teilchenbewegung ihr Minimum. Temperaturdifferenzen sind in K und °C gleich groß.</p>

<h3>Aggregatzustände</h3>
<svg class="fig" viewBox="0 0 330 140" role="img" aria-label="Teilchenanordnung in fest, flüssig und gasförmig">
  <g>
    <rect x="10" y="20" width="90" height="90" class="soft"/>
    ${[0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => `<circle cx="${25 + i * 20}" cy="${35 + j * 20}" r="7" class="fill2"/>`).join('')).join('')}
    <text x="55" y="130" text-anchor="middle">fest</text>
  </g>
  <g>
    <rect x="120" y="20" width="90" height="90" class="soft"/>
    <circle cx="135" cy="95" r="7" class="fill2"/><circle cx="152" cy="98" r="7" class="fill2"/><circle cx="170" cy="94" r="7" class="fill2"/><circle cx="190" cy="97" r="7" class="fill2"/>
    <circle cx="140" cy="78" r="7" class="fill2"/><circle cx="160" cy="80" r="7" class="fill2"/><circle cx="182" cy="77" r="7" class="fill2"/><circle cx="196" cy="80" r="7" class="fill2"/>
    <circle cx="148" cy="62" r="7" class="fill2"/><circle cx="172" cy="61" r="7" class="fill2"/>
    <text x="165" y="130" text-anchor="middle">flüssig</text>
  </g>
  <g>
    <rect x="230" y="20" width="90" height="90" class="soft"/>
    <circle cx="245" cy="35" r="7" class="fill2"/><circle cx="300" cy="45" r="7" class="fill2"/><circle cx="265" cy="80" r="7" class="fill2"/><circle cx="305" cy="95" r="7" class="fill2"/><circle cx="280" cy="55" r="7" class="fill2"/>
    <text x="275" y="130" text-anchor="middle">gasförmig</text>
  </g>
</svg>
<ul>
<li><b>Fest</b>: Teilchen schwingen um feste Plätze → feste Form und festes Volumen.</li>
<li><b>Flüssig</b>: Teilchen gegeneinander verschiebbar → festes Volumen, keine feste Form.</li>
<li><b>Gasförmig</b>: Teilchen frei und weit auseinander → füllen jeden Raum aus, leicht zusammendrückbar.</li>
</ul>
<p>Übergänge: Schmelzen/Erstarren, Verdampfen (Sieden, Verdunsten)/Kondensieren, Sublimieren/Resublimieren. Während des Schmelzens und Siedens bleibt die Temperatur konstant, obwohl Energie zugeführt wird.</p>

<h3>Wärmeausdehnung</h3>
<p>Fast alle Stoffe dehnen sich beim Erwärmen aus: $\Delta l = \alpha\cdot l_0\cdot\Delta T$ (Dehnungsfugen bei Brücken, Bimetall). <b>Anomalie des Wasser</b>: Wasser hat bei $4\,{}^\circ\mathrm{C}$ seine größte Dichte; Eis ist leichter als Wasser. Deshalb frieren Seen von oben zu.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Temperatur und Wärme(energie) gleichgesetzt.</li>
<li>Bei Umrechnung °C → K subtrahiert statt addiert.</li>
<li>Gedacht, beim Sieden steige die Temperatur weiter.</li>
<li>Teilchen selbst würden größer, wenn sich ein Stoff ausdehnt. Größer werden nur die Abstände.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Umrechnung Celsius → Kelvin`, b: T`$T = \vartheta + 273{,}15$` },
    { l: 1, f: T`Temperatur im Teilchenmodell`, b: T`Maß für die mittlere Bewegungsenergie der Teilchen` },
    { l: 1, f: T`Übergang flüssig → gasförmig`, b: T`Verdampfen (Sieden oder Verdunsten)` },
    { l: 1, f: T`Übergang fest → gasförmig`, b: T`Sublimieren` },
    { l: 2, f: T`Absoluter Nullpunkt`, b: T`$0\,\mathrm{K} = -273{,}15\,{}^\circ\mathrm{C}$` },
    { l: 2, f: T`Anomalie des Wassers`, b: T`Größte Dichte bei $4\,{}^\circ\mathrm{C}$; Eis ist weniger dicht als flüssiges Wasser` },
    { l: 2, f: T`Temperatur beim Schmelzen`, b: T`Bleibt konstant, bis alles geschmolzen ist` },
    { l: 2, f: T`Längenausdehnung`, b: T`$\Delta l = \alpha\cdot l_0\cdot\Delta T$` },
    { l: 3, f: T`Gas bei konstantem Druck (Gay-Lussac)`, b: T`$\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$ (Temperaturen in Kelvin!)` },
  ],
  questions: [
    {
      l: 1,
      q: T`Wie viel Kelvin sind $20\,{}^\circ\mathrm{C}$?`,
      o: [
        [T`$293{,}15\,\mathrm{K}$`, true, T`$20 + 273{,}15$.`],
        [T`$-253{,}15\,\mathrm{K}$`, false, T`Subtrahiert statt addiert; negative Kelvin gibt es nicht.`],
        [T`$20\,\mathrm{K}$`, false, T`Nur Temperatur<i>differenzen</i> sind in K und °C gleich.`],
        [T`$68\,\mathrm{K}$`, false, T`$68$ ist der Wert in Grad Fahrenheit.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`In einem Gas sind die Teilchen weit voneinander entfernt und bewegen sich frei.`,
      a: true,
      e: T`Richtig: Deshalb füllen Gase jeden Raum aus und lassen sich leicht zusammendrücken.`,
    },
    {
      l: 1,
      q: T`Wie heißt der Übergang von gasförmig zu flüssig?`,
      o: [
        [T`Kondensieren`, true, T`Z. B. Wassertropfen an einem kalten Glas.`],
        [T`Verdampfen`, false, T`Das ist die Gegenrichtung.`],
        [T`Erstarren`, false, T`Erstarren ist flüssig → fest.`],
        [T`Sublimieren`, false, T`Sublimieren ist fest → gasförmig.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Während Wasser siedet, steigt seine Temperatur weiter an, solange man heizt.`,
      a: false,
      e: T`Falsch: Die zugeführte Energie wird zum Verdampfen gebraucht; die Temperatur bleibt (bei Normaldruck) bei $100\,{}^\circ\mathrm{C}$.`,
    },
    {
      l: 2,
      q: T`Warum hat eine Brücke Dehnungsfugen?`,
      o: [
        [T`Weil sie sich bei Wärme ausdehnt und bei Kälte zusammenzieht`, true, T`Ohne Fugen entstünden große Spannungen und Schäden.`],
        [T`Damit Regenwasser abfließen kann`, false, T`Dafür gibt es Abläufe; Fugen sollen Längenänderungen ausgleichen.`],
        [T`Damit sie leichter wird`, false, T`Die Masse spielt dabei keine Rolle.`],
        [T`Zur Schalldämmung`, false, T`Fugen dienen dem Ausgleich der Wärmeausdehnung.`],
      ],
    },
    {
      l: 2,
      q: T`Warum frieren Seen von oben nach unten zu?`,
      o: [
        [T`Wasser hat bei $4\,{}^\circ\mathrm{C}$ die größte Dichte und sinkt nach unten; Eis schwimmt oben`, true, T`Anomalie des Wassers: Am Grund bleibt es ca. $4\,{}^\circ\mathrm{C}$ warm.`],
        [T`Weil die Sonne den Grund heizt`, false, T`Im Winter erreicht kaum Sonnenenergie den Seegrund.`],
        [T`Weil kaltes Wasser immer oben ist`, false, T`Bei den meisten Flüssigkeiten sinkt kälteres (dichteres) Material ab; Wasser ist unter $4\,{}^\circ\mathrm{C}$ eine Ausnahme.`],
        [T`Weil Eis schwerer als Wasser ist`, false, T`Eis ist leichter (weniger dicht), deshalb schwimmt es.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Wenn sich ein Stoff beim Erwärmen ausdehnt, werden die einzelnen Teilchen größer.`,
      a: false,
      e: T`Falsch: Die Teilchen bewegen sich heftiger und brauchen mehr Platz; ihre Abstände wachsen, nicht die Teilchen selbst.`,
    },
    {
      l: 2,
      q: T`Ein Temperaturanstieg von $15\,{}^\circ\mathrm{C}$ auf $40\,{}^\circ\mathrm{C}$ entspricht in Kelvin einer Differenz von …`,
      o: [
        [T`$25\,\mathrm{K}$`, true, T`Differenzen sind in °C und K gleich.`],
        [T`$298\,\mathrm{K}$`, false, T`Das ist eine absolute Temperatur, keine Differenz.`],
        [T`$313\,\mathrm{K}$`, false, T`Das ist $40\,{}^\circ\mathrm{C}$ in Kelvin.`],
        [T`$-248\,\mathrm{K}$`, false, T`Hier wurde fälschlich $273$ von der Differenz abgezogen.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Gas wird bei konstantem Druck von $27\,{}^\circ\mathrm{C}$ auf $327\,{}^\circ\mathrm{C}$ erhitzt. Wie ändert sich sein Volumen?`,
      o: [
        [T`Es verdoppelt sich`, true, T`$300\,\mathrm{K} \to 600\,\mathrm{K}$; $V \sim T$ (in Kelvin).`],
        [T`Es wird zwölfmal so groß`, false, T`Celsius-Werte ins Verhältnis gesetzt; man muss Kelvin verwenden.`],
        [T`Es bleibt gleich`, false, T`Bei konstantem Druck dehnt sich ein Gas beim Erwärmen aus.`],
        [T`Es halbiert sich`, false, T`Erwärmen vergrößert das Volumen.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Ein Bimetallstreifen krümmt sich beim Erwärmen, weil sich die beiden Metalle unterschiedlich stark ausdehnen.`,
      a: true,
      e: T`Richtig: Das Metall mit dem größeren Ausdehnungskoeffizienten liegt danach außen. Genutzt wird das in Thermostaten.`,
    },
  ],
};
