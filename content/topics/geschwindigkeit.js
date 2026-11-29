const T = String.raw;

export default {
  id: 'geschwindigkeit',
  title: 'Geschwindigkeit',
  short: 'Geschwindigkeit',
  area: 'mech',
  grade: '7/8',
  summary: 'Gleichförmige Bewegung, Durchschnitts- und Momentangeschwindigkeit, s-t-Diagramm',
  explain: T`
<h3>Definition</h3>
<p>Die Geschwindigkeit gibt an, welchen Weg ein Körper pro Zeit zurücklegt:</p>
$$v = \frac{s}{t} \qquad [v] = 1\,\mathrm{\tfrac{m}{s}}$$
<p>Umstellen: $s = v\cdot t$, $t = \dfrac{s}{v}$. Umrechnen: $1\,\mathrm{\tfrac{m}{s}} = 3{,}6\,\mathrm{\tfrac{km}{h}}$.</p>

<h3>Gleichförmige Bewegung</h3>
<p>Bei konstanter Geschwindigkeit legt der Körper in gleichen Zeiten gleiche Wege zurück: $s \sim t$. Im s-t-Diagramm ist das eine Ursprungsgerade; je steiler, desto schneller.</p>
<svg class="fig" viewBox="0 0 300 170" role="img" aria-label="s-t-Diagramm mit zwei Geraden unterschiedlicher Steigung">
  <line x1="40" y1="140" x2="280" y2="140" class="axis"/><line x1="40" y1="140" x2="40" y2="15" class="axis"/>
  <path d="M40,140 L240,30" class="curve"/><text x="244" y="30">schnell</text>
  <path d="M40,140 L260,95" class="c2"/><text x="236" y="88">langsam</text>
  <text x="28" y="18" class="lbl">s</text><text x="272" y="158" class="lbl">t</text>
</svg>

<h3>Durchschnitts- und Momentangeschwindigkeit</h3>
<ul>
<li><b>Durchschnittsgeschwindigkeit</b> $\bar v = \dfrac{s_\text{gesamt}}{t_\text{gesamt}}$: Gesamtweg durch Gesamtzeit (inklusive Pausen).</li>
<li><b>Momentangeschwindigkeit</b>: Geschwindigkeit zu einem Zeitpunkt (Tacho), im s-t-Diagramm die Steigung der Tangente.</li>
</ul>

<h3>Typische Fehler</h3>
<ul>
<li>Durchschnittsgeschwindigkeit als Mittelwert der Teilgeschwindigkeiten berechnet. Richtig: Gesamtweg durch Gesamtzeit!</li>
<li>km/h und m/s gemischt eingesetzt, ohne umzurechnen.</li>
<li>Minuten nicht in Stunden umgerechnet: $20\,\mathrm{min} = \tfrac13\,\mathrm{h}$, nicht $0{,}2\,\mathrm{h}$.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Definition der Geschwindigkeit`, b: T`$v = \dfrac{s}{t}$` },
    { l: 1, f: T`Einheit der Geschwindigkeit (SI)`, b: T`$\mathrm{\tfrac{m}{s}}$` },
    { l: 1, f: T`$v$ in m/s → km/h`, b: T`mit $3{,}6$ multiplizieren` },
    { l: 1, f: T`Gleichförmige Bewegung`, b: T`Konstante Geschwindigkeit: gleiche Wege in gleichen Zeiten, $s \sim t$` },
    { l: 2, f: T`Durchschnittsgeschwindigkeit`, b: T`$\bar v = \dfrac{s_\text{gesamt}}{t_\text{gesamt}}$` },
    { l: 2, f: T`Momentangeschwindigkeit im s-t-Diagramm`, b: T`Steigung der Tangente im betrachteten Punkt` },
    { l: 2, f: T`Weg bei konstanter Geschwindigkeit`, b: T`$s = v\cdot t$` },
    { l: 3, f: T`Begegnung zweier Fahrzeuge (Abstand $d$, aufeinander zu)`, b: T`$t = \dfrac{d}{v_1 + v_2}$ (Geschwindigkeiten addieren sich relativ zueinander)` },
  ],
  questions: [
    {
      l: 1,
      q: T`Ein Läufer schafft $100\,\mathrm{m}$ in $12{,}5\,\mathrm{s}$. Wie groß ist seine Durchschnittsgeschwindigkeit?`,
      o: [
        [T`$8\,\mathrm{\tfrac{m}{s}}$`, true, T`$100 : 12{,}5 = 8$.`],
        [T`$1250\,\mathrm{\tfrac{m}{s}}$`, false, T`$s\cdot t$ statt $s/t$ gerechnet.`],
        [T`$0{,}125\,\mathrm{\tfrac{m}{s}}$`, false, T`$t/s$ statt $s/t$: Kehrwert.`],
        [T`$8\,\mathrm{\tfrac{km}{h}}$`, false, T`Zahl stimmt, Einheit nicht: $8\,\mathrm{m/s} = 28{,}8\,\mathrm{km/h}$.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein schneller Körper hat im s-t-Diagramm eine steilere Gerade als ein langsamer.`,
      a: true,
      e: T`Richtig: Die Steigung $\Delta s/\Delta t$ ist die Geschwindigkeit.`,
    },
    {
      l: 1,
      q: T`Welche Geschwindigkeit ist am größten?`,
      o: [
        [T`$30\,\mathrm{\tfrac{m}{s}}$`, true, T`$30\,\mathrm{m/s} = 108\,\mathrm{km/h}$.`],
        [T`$100\,\mathrm{\tfrac{km}{h}}$`, false, T`$100\,\mathrm{km/h} \approx 27{,}8\,\mathrm{m/s}$, also kleiner als 30 m/s.`],
        [T`$1{,}5\,\mathrm{\tfrac{km}{min}}$`, false, T`$1{,}5\,\mathrm{km/min} = 90\,\mathrm{km/h} = 25\,\mathrm{m/s}$.`],
        [T`$1500\,\mathrm{\tfrac{m}{min}}$`, false, T`$1500\,\mathrm{m/min} = 25\,\mathrm{m/s}$.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Im s-t-Diagramm bedeutet eine waagerechte Linie, dass sich der Körper mit konstanter Geschwindigkeit bewegt.`,
      a: false,
      e: T`Falsch: Waagerecht heißt, der Ort ändert sich nicht. Der Körper ruht ($v = 0$).`,
    },
    {
      l: 2,
      q: T`Ein Radfahrer fährt $10\,\mathrm{km}$ mit $20\,\mathrm{\tfrac{km}{h}}$ und dann $10\,\mathrm{km}$ mit $10\,\mathrm{\tfrac{km}{h}}$. Wie groß ist seine Durchschnittsgeschwindigkeit?`,
      o: [
        [T`$13{,}3\,\mathrm{\tfrac{km}{h}}$`, true, T`Zeiten: $0{,}5\,\mathrm{h} + 1\,\mathrm{h} = 1{,}5\,\mathrm{h}$; $\bar v = 20\,\mathrm{km}/1{,}5\,\mathrm{h} \approx 13{,}3\,\mathrm{km/h}$.`],
        [T`$15\,\mathrm{\tfrac{km}{h}}$`, false, T`Der Mittelwert der Geschwindigkeiten ist falsch: Er fährt die langsame Strecke länger.`],
        [T`$30\,\mathrm{\tfrac{km}{h}}$`, false, T`Geschwindigkeiten addiert; das ergibt keinen Sinn.`],
        [T`$20\,\mathrm{\tfrac{km}{h}}$`, false, T`Die zweite, langsamere Hälfte wurde ignoriert.`],
      ],
    },
    {
      l: 2,
      q: T`Wie lange braucht ein Zug mit $120\,\mathrm{\tfrac{km}{h}}$ für $50\,\mathrm{km}$?`,
      o: [
        [T`$25\,\mathrm{min}$`, true, T`$t = 50/120\,\mathrm{h} = 0{,}4167\,\mathrm{h} = 25\,\mathrm{min}$.`],
        [T`$2{,}4\,\mathrm{h}$`, false, T`$v/s$ statt $s/v$ gerechnet.`],
        [T`$41{,}7\,\mathrm{min}$`, false, T`$0{,}417\,\mathrm{h}$ falsch als „41,7 min“ gelesen; Stunden in Minuten heißt $\cdot 60$.`],
        [T`$6000\,\mathrm{min}$`, false, T`Multipliziert statt dividiert.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Die Momentangeschwindigkeit kann größer sein als die Durchschnittsgeschwindigkeit.`,
      a: true,
      e: T`Richtig, z. B. auf der Autobahn zeigt der Tacho $130\,\mathrm{km/h}$, wegen Staus und Pausen kann der Durchschnitt aber $80\,\mathrm{km/h}$ sein.`,
    },
    {
      l: 2,
      q: T`Was gibt die Steigung der Tangente an einer Stelle des s-t-Graphen an?`,
      o: [
        [T`Die Momentangeschwindigkeit`, true, T`Die Tangentensteigung ist $v$ zu genau diesem Zeitpunkt.`],
        [T`Die Durchschnittsgeschwindigkeit`, false, T`Die entspricht der Steigung der Sekante zwischen Start- und Endpunkt.`],
        [T`Den zurückgelegten Weg`, false, T`Den Weg liest man am Funktionswert ab.`],
        [T`Die Masse des Körpers`, false, T`Ein s-t-Diagramm enthält keine Information über die Masse.`],
      ],
    },
    {
      l: 3,
      q: T`Zwei Züge fahren auf parallelen Gleisen aufeinander zu: $v_1 = 80\,\mathrm{\tfrac{km}{h}}$, $v_2 = 120\,\mathrm{\tfrac{km}{h}}$, Abstand $50\,\mathrm{km}$. Wann begegnen sie sich?`,
      o: [
        [T`Nach $15\,\mathrm{min}$`, true, T`Annäherung mit $200\,\mathrm{km/h}$: $t = 50/200\,\mathrm{h} = 0{,}25\,\mathrm{h}$.`],
        [T`Nach $75\,\mathrm{min}$`, false, T`Hier wurde die Differenz $40\,\mathrm{km/h}$ verwendet; das gilt nur, wenn beide in dieselbe Richtung fahren.`],
        [T`Nach $37{,}5\,\mathrm{min}$`, false, T`Nur Zug 1 betrachtet ($50/80\,\mathrm{h}$).`],
        [T`Nach $25\,\mathrm{min}$`, false, T`Nur Zug 2 betrachtet ($50/120\,\mathrm{h}$).`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Fährt man eine Strecke hin mit $60\,\mathrm{km/h}$ und zurück mit $40\,\mathrm{km/h}$, beträgt die Durchschnittsgeschwindigkeit $50\,\mathrm{km/h}$.`,
      a: false,
      e: T`Falsch: Für $s = 120\,\mathrm{km}$ je Richtung: $t = 2\,\mathrm{h} + 3\,\mathrm{h} = 5\,\mathrm{h}$, also $\bar v = 240/5 = 48\,\mathrm{km/h}$. Man ist länger langsam unterwegs.`,
    },
  ],
};
