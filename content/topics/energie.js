const T = String.raw;

export default {
  id: 'energie',
  title: 'Energie, Arbeit, Leistung und Wirkungsgrad',
  short: 'Energie',
  area: 'mech',
  grade: '9/10',
  summary: 'Energieformen, Energieerhaltung, Höhen- und Bewegungsenergie, Arbeit, Leistung, Wirkungsgrad',
  explain: T`
<h3>Energieformen</h3>
<p>Energie $E$ (Einheit Joule, $1\,\mathrm{J} = 1\,\mathrm{N\,m} = 1\,\mathrm{W\,s}$) tritt in vielen Formen auf: Lageenergie (Höhenenergie), Bewegungsenergie, Spannenergie, thermische, elektrische, chemische Energie, Strahlungs- und Kernenergie.</p>
$$E_\text{pot} = m\,g\,h \qquad E_\text{kin} = \tfrac12 m v^2 \qquad E_\text{Spann} = \tfrac12 D s^2$$

<h3>Energieerhaltung</h3>
<p>In einem abgeschlossenen System bleibt die Gesamtenergie konstant. Energie wird nur <b>umgewandelt</b> oder <b>übertragen</b>, nie erzeugt oder vernichtet. Durch Reibung wird ein Teil in thermische Energie umgewandelt („entwertet“).</p>
<svg class="fig" viewBox="0 0 330 150" role="img" aria-label="Energieflussdiagramm eines Elektromotors">
  <rect x="10" y="50" width="90" height="50" class="soft"/><text x="55" y="80" text-anchor="middle">elektrisch</text>
  <rect x="130" y="50" width="70" height="50" class="soft"/><text x="165" y="80" text-anchor="middle">Motor</text>
  <path d="M100,62 L130,62 M100,88 L130,88" class="thin"/>
  <path d="M200,58 L320,58 L320,90 L200,90 Z" class="area"/>
  <text x="262" y="78" text-anchor="middle">mechanisch (Nutzen)</text>
  <path d="M175,100 L175,138" class="c3"/><path d="M169,130 L175,140 L181,130" class="c3"/>
  <text x="183" y="132" class="small">thermisch (Verlust)</text>
</svg>

<h3>Arbeit und Leistung</h3>
<ul>
<li><b>Arbeit</b>: übertragene Energie durch eine Kraft längs eines Weges, $W = F\cdot s$ (Kraft in Wegrichtung). Hubarbeit $W = m g h$, Beschleunigungsarbeit $W = \tfrac12 m v^2$.</li>
<li><b>Leistung</b>: Energie pro Zeit, $P = \dfrac{E}{t} = \dfrac{W}{t}$, Einheit Watt $1\,\mathrm{W} = 1\,\mathrm{\tfrac{J}{s}}$.</li>
<li>$1\,\mathrm{kWh} = 1000\,\mathrm{W}\cdot 3600\,\mathrm{s} = 3{,}6\cdot 10^6\,\mathrm{J}$</li>
</ul>

<h3>Wirkungsgrad</h3>
$$\eta = \frac{E_\text{nutz}}{E_\text{auf}} = \frac{P_\text{nutz}}{P_\text{auf}} \quad (0 \le \eta < 1)$$
<p>Beispiele: LED ca. 30–40 %, Elektromotor ca. 90 %, Benzinmotor ca. 25–35 %, Glühlampe ca. 5 %.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Bei $E_\text{kin}$ das Quadrat vergessen oder $v$ in km/h eingesetzt.</li>
<li>Leistung und Energie verwechselt: kWh ist eine Energie-, kW eine Leistungseinheit.</li>
<li>Wirkungsgrad größer als 1 berechnet: $E_\text{nutz}$ und $E_\text{auf}$ vertauscht.</li>
<li>„Energie geht verloren“: Sie wird nur in nicht nutzbare Formen (meist Wärme) umgewandelt.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Höhenenergie (Lageenergie)`, b: T`$E_\text{pot} = m\, g\, h$` },
    { l: 1, f: T`Bewegungsenergie`, b: T`$E_\text{kin} = \tfrac12 m v^2$` },
    { l: 1, f: T`Energieerhaltungssatz`, b: T`In einem abgeschlossenen System bleibt die Gesamtenergie konstant; sie wird nur umgewandelt.` },
    { l: 1, f: T`Leistung`, b: T`$P = \dfrac{E}{t}$, Einheit $\mathrm{W} = \mathrm{J/s}$` },
    { l: 2, f: T`Mechanische Arbeit`, b: T`$W = F\cdot s$ (Kraft in Wegrichtung)` },
    { l: 2, f: T`Wirkungsgrad`, b: T`$\eta = \dfrac{E_\text{nutz}}{E_\text{auf}}$` },
    { l: 2, f: T`$1\,\mathrm{kWh}$ in Joule`, b: T`$3{,}6\cdot 10^6\,\mathrm{J}$` },
    { l: 2, f: T`Spannenergie einer Feder`, b: T`$E = \tfrac12 D s^2$` },
    { l: 3, f: T`Aufprallgeschwindigkeit aus Höhe $h$ (ohne Reibung)`, b: T`$mgh = \tfrac12 m v^2 \Rightarrow v = \sqrt{2gh}$, unabhängig von der Masse` },
  ],
  questions: [
    {
      l: 1,
      q: T`Welche Energieumwandlung findet beim Fall eines Steins statt (ohne Luftreibung)?`,
      o: [
        [T`Höhenenergie → Bewegungsenergie`, true, T`Der Stein verliert Höhe und wird schneller.`],
        [T`Bewegungsenergie → Höhenenergie`, false, T`Das passiert beim Hochwerfen, nicht beim Fallen.`],
        [T`Chemische Energie → Bewegungsenergie`, false, T`Beim freien Fall wird keine chemische Energie umgesetzt.`],
        [T`Es findet keine Umwandlung statt`, false, T`Die Energieform ändert sich, die Summe bleibt gleich.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Die Kilowattstunde ist eine Einheit der Leistung.`,
      a: false,
      e: T`Falsch: $\mathrm{kWh}$ = Leistung · Zeit = Energie. Die Leistungseinheit ist $\mathrm{kW}$.`,
    },
    {
      l: 1,
      q: T`Ein Körper ($m = 2\,\mathrm{kg}$) wird $3\,\mathrm{m}$ hochgehoben. Um wie viel nimmt seine Höhenenergie zu?`,
      o: [
        [T`ca. $59\,\mathrm{J}$`, true, T`$E = mgh = 2\cdot 9{,}81\cdot 3 \approx 58{,}9\,\mathrm{J}$.`],
        [T`$6\,\mathrm{J}$`, false, T`Ortsfaktor $g$ vergessen.`],
        [T`ca. $29\,\mathrm{J}$`, false, T`Faktor $\tfrac12$ wie bei der Bewegungsenergie verwendet. Der gehört nicht in $E_\text{pot}$.`],
        [T`ca. $59\,\mathrm{W}$`, false, T`Watt ist eine Leistungs-, keine Energieeinheit.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Durch Reibung geht Energie verloren und ist dann aus dem Universum verschwunden.`,
      a: false,
      e: T`Falsch: Sie wird in thermische Energie umgewandelt (Erwärmung) und ist nur nicht mehr nutzbar.`,
    },
    {
      l: 2,
      q: T`Wie ändert sich die Bewegungsenergie eines Autos, wenn sich seine Geschwindigkeit verdreifacht?`,
      o: [
        [T`Sie wird neunmal so groß`, true, T`$E_\text{kin} \sim v^2$: $3^2 = 9$.`],
        [T`Sie wird dreimal so groß`, false, T`Das wäre bei $E \sim v$; es gilt aber $E \sim v^2$.`],
        [T`Sie wird sechsmal so groß`, false, T`$2\cdot 3$ ist nicht $3^2$.`],
        [T`Sie bleibt gleich`, false, T`Die Masse bleibt gleich, aber $v$ geht quadratisch ein.`],
      ],
    },
    {
      l: 2,
      q: T`Ein Motor nimmt $500\,\mathrm{J}$ elektrische Energie auf und gibt $400\,\mathrm{J}$ mechanische Energie ab. Wie groß ist sein Wirkungsgrad?`,
      o: [
        [T`$80\,\%$`, true, T`$\eta = 400/500 = 0{,}8$.`],
        [T`$125\,\%$`, false, T`$E_\text{auf}/E_\text{nutz}$ gerechnet; $\eta$ kann nie über 100 % liegen.`],
        [T`$20\,\%$`, false, T`Das ist der Anteil der Verluste.`],
        [T`$100\,\%$`, false, T`Nur ein idealer, verlustfreier Motor hätte $\eta = 1$.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Zwei Personen tragen gleich schwere Kisten gleich hoch. Wer schneller ist, verrichtet mehr Arbeit.`,
      a: false,
      e: T`Falsch: Die Arbeit $W = mgh$ ist gleich. Wer schneller ist, bringt eine größere <i>Leistung</i> auf.`,
    },
    {
      l: 2,
      q: T`Ein Wasserkocher ($2000\,\mathrm{W}$) läuft $3\,\mathrm{min}$. Wie viel elektrische Energie nimmt er auf?`,
      o: [
        [T`$0{,}1\,\mathrm{kWh}$`, true, T`$2\,\mathrm{kW}\cdot 0{,}05\,\mathrm{h} = 0{,}1\,\mathrm{kWh} = 360\,\mathrm{kJ}$.`],
        [T`$6000\,\mathrm{kWh}$`, false, T`Watt und Minuten ohne Umrechnung multipliziert und als kWh interpretiert.`],
        [T`$6\,\mathrm{kWh}$`, false, T`$2\,\mathrm{kW}\cdot 3$ gerechnet: Die 3 sind aber Minuten, nicht Stunden.`],
        [T`$667\,\mathrm{W}$`, false, T`Geteilt statt multipliziert und eine Leistung angegeben.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Ball fällt aus $5\,\mathrm{m}$ Höhe (ohne Luftreibung). Mit welcher Geschwindigkeit kommt er unten an?`,
      o: [
        [T`ca. $9{,}9\,\mathrm{\tfrac{m}{s}}$`, true, T`$v = \sqrt{2gh} = \sqrt{98{,}1} \approx 9{,}9\,\mathrm{m/s}$.`],
        [T`ca. $98\,\mathrm{\tfrac{m}{s}}$`, false, T`Wurzel vergessen.`],
        [T`ca. $7\,\mathrm{\tfrac{m}{s}}$`, false, T`$\sqrt{gh}$: Der Faktor 2 fehlt.`],
        [T`Hängt von der Masse ab`, false, T`$m$ kürzt sich heraus: $mgh = \tfrac12 mv^2$.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Ein Pumpspeicherkraftwerk mit $\eta_\text{Pumpe} = 0{,}85$ und $\eta_\text{Turbine} = 0{,}9$ hat einen Gesamtwirkungsgrad von etwa 77 %.`,
      a: true,
      e: T`Richtig: Bei hintereinandergeschalteten Wandlern multiplizieren sich die Wirkungsgrade: $0{,}85\cdot 0{,}9 \approx 0{,}77$.`,
    },
  ],
};
