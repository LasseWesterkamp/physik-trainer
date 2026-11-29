const T = String.raw;

export default {
  id: 'formeln-diagramme',
  title: 'Formeln umstellen und Diagramme auswerten',
  short: 'Formeln & Diagramme',
  area: 'grund',
  grade: '7/8',
  summary: 'Gleichungen nach einer Größe auflösen, Proportionalität, Steigung und Fläche im Diagramm',
  explain: T`
<h3>Formeln umstellen</h3>
<p>Ziel: die gesuchte Größe allein auf eine Seite bringen. Auf beiden Seiten immer <b>dasselbe</b> tun (Umkehroperation).</p>
$$v = \frac{s}{t}\;\Big|\cdot t \quad\Rightarrow\quad v\,t = s \;\Big|:v \quad\Rightarrow\quad t = \frac{s}{v}$$
<p>Dreiecks-Merkhilfe für Formeln der Form $a = b\cdot c$: Was oben steht, ist das Produkt der beiden unteren.</p>
<p>Mit Quadrat: $E = \tfrac12 m v^2 \Rightarrow v^2 = \dfrac{2E}{m} \Rightarrow v = \sqrt{\dfrac{2E}{m}}$</p>

<h3>Proportionalität</h3>
<ul>
<li><b>Proportional</b> $y \sim x$: $y = k\cdot x$; Ursprungsgerade, Quotient $y/x$ konstant. Doppeltes $x$ → doppeltes $y$.</li>
<li><b>Antiproportional</b> $y \sim \frac1x$: Produkt $x\cdot y$ konstant (Hyperbel). Doppeltes $x$ → halbes $y$.</li>
<li>Quadratisch $y \sim x^2$: doppeltes $x$ → vierfaches $y$.</li>
</ul>

<h3>Diagramme auswerten</h3>
<svg class="fig" viewBox="0 0 320 170" role="img" aria-label="Steigungsdreieck an einer Geraden und Fläche unter einer Kurve">
  <g transform="translate(10,10)">
    <line x1="20" y1="140" x2="140" y2="140" class="axis"/><line x1="20" y1="140" x2="20" y2="10" class="axis"/>
    <path d="M20,130 L135,25" class="curve"/>
    <path d="M50,103 L110,103 L110,48" class="dash"/>
    <text x="80" y="118" text-anchor="middle" class="small">Δx</text>
    <text x="116" y="80" class="small">Δy</text>
    <text x="60" y="160" class="small">Steigung = Δy/Δx</text>
  </g>
  <g transform="translate(170,10)">
    <line x1="10" y1="140" x2="140" y2="140" class="axis"/><line x1="10" y1="140" x2="10" y2="10" class="axis"/>
    <path d="M10,110 L60,60 L130,60 L130,140 L10,140 Z" class="area"/>
    <path d="M10,110 L60,60 L130,60" class="curve"/>
    <text x="75" y="160" class="small" text-anchor="middle">Fläche = Integral</text>
  </g>
</svg>
<ul>
<li><b>Steigung</b> $m = \dfrac{\Delta y}{\Delta x}$, möglichst großes Steigungsdreieck wählen. Die Einheit ist Einheit(y)/Einheit(x).</li>
<li><b>Fläche</b> unter dem Graphen = Produkt der Größen, Einheit(y)·Einheit(x). Aus Rechtecken, Dreiecken, Trapezen zusammensetzen.</li>
<li>Beispiele: Steigung im s-t-Diagramm = $v$, im v-t-Diagramm = $a$; Fläche im v-t-Diagramm = $s$, im P-t-Diagramm = $E$, im F-s-Diagramm = $W$.</li>
</ul>

<h3>Typische Fehler</h3>
<ul>
<li>Beim Umstellen nur eine Seite verändert oder Kehrwert vergessen ($t = v/s$ statt $s/v$).</li>
<li>Bei $v^2$ die Wurzel vergessen oder vor dem Wurzelziehen nicht vollständig isoliert.</li>
<li>Steigung mit Kästchen statt mit den Achsenwerten (inkl. Einheiten) berechnet.</li>
<li>„Steigt linear“ mit „proportional“ verwechselt: proportional heißt zusätzlich durch den Ursprung.</li>
</ul>`,
  cards: [
    { l: 1, f: T`$v = \dfrac{s}{t}$ nach $t$ umgestellt`, b: T`$t = \dfrac{s}{v}$` },
    { l: 1, f: T`$\rho = \dfrac{m}{V}$ nach $m$ umgestellt`, b: T`$m = \rho\cdot V$` },
    { l: 1, f: T`Merkmal proportionaler Größen`, b: T`Quotient konstant, Graph ist eine Ursprungsgerade` },
    { l: 1, f: T`Merkmal antiproportionaler Größen`, b: T`Produkt konstant, Graph ist eine Hyperbel` },
    { l: 2, f: T`Steigung einer Geraden`, b: T`$m = \dfrac{\Delta y}{\Delta x} = \dfrac{y_2-y_1}{x_2-x_1}$` },
    { l: 2, f: T`$E = \tfrac12 m v^2$ nach $v$ umgestellt`, b: T`$v = \sqrt{\dfrac{2E}{m}}$` },
    { l: 2, f: T`Bedeutung der Fläche unter dem F-s-Graphen`, b: T`Die verrichtete Arbeit $W$` },
    { l: 2, f: T`Bedeutung der Fläche unter dem P-t-Graphen`, b: T`Die umgesetzte Energie $E$` },
    { l: 3, f: T`$s = \tfrac12 a t^2$ nach $t$ umgestellt`, b: T`$t = \sqrt{\dfrac{2s}{a}}$` },
    { l: 3, f: T`$T = 2\pi\sqrt{\dfrac{l}{g}}$ nach $l$ umgestellt`, b: T`$l = g\left(\dfrac{T}{2\pi}\right)^2$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Stelle $F = m\cdot a$ nach $a$ um.`,
      o: [
        [T`$a = \dfrac{F}{m}$`, true, T`Beide Seiten durch $m$ teilen.`],
        [T`$a = F\cdot m$`, false, T`Multipliziert statt dividiert.`],
        [T`$a = \dfrac{m}{F}$`, false, T`Kehrwert: Zähler und Nenner vertauscht.`],
        [T`$a = F - m$`, false, T`Subtraktion ist nicht die Umkehrung der Multiplikation.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Wenn zwei Größen proportional sind, verläuft ihr Graph als Gerade durch den Ursprung.`,
      a: true,
      e: T`Richtig: $y = k\cdot x$ ist eine Ursprungsgerade mit Steigung $k$.`,
    },
    {
      l: 1,
      q: T`Bei antiproportionalen Größen wird $x$ verdreifacht. Was passiert mit $y$?`,
      o: [
        [T`$y$ wird gedrittelt`, true, T`$x\cdot y$ bleibt konstant, also $y \to y/3$.`],
        [T`$y$ wird verdreifacht`, false, T`Das wäre Proportionalität.`],
        [T`$y$ bleibt gleich`, false, T`Dann wären die Größen unabhängig voneinander.`],
        [T`$y$ wird neunmal so groß`, false, T`Das wäre quadratische Abhängigkeit $y\sim x^2$.`],
      ],
    },
    {
      l: 1,
      q: T`Was gibt die Steigung im s-t-Diagramm an?`,
      o: [
        [T`Die Geschwindigkeit`, true, T`$v = \Delta s/\Delta t$.`],
        [T`Die Beschleunigung`, false, T`Die Beschleunigung ist die Steigung im v-t-Diagramm.`],
        [T`Den Weg`, false, T`Den Weg liest man direkt als Höhe ab.`],
        [T`Die Zeit`, false, T`Die Zeit steht auf der Rechtsachse.`],
      ],
    },
    {
      l: 2,
      q: T`Ein Graph geht durch $(2\,\mathrm{s}\,|\,6\,\mathrm{m})$ und $(6\,\mathrm{s}\,|\,18\,\mathrm{m})$. Wie groß ist die Steigung?`,
      o: [
        [T`$3\,\mathrm{\tfrac{m}{s}}$`, true, T`$\dfrac{18-6}{6-2} = \dfrac{12}{4} = 3$.`],
        [T`$0{,}33\,\mathrm{\tfrac{s}{m}}$`, false, T`Kehrwert gebildet: $\Delta x/\Delta y$ statt $\Delta y/\Delta x$.`],
        [T`$12\,\mathrm{m}$`, false, T`Das ist nur $\Delta y$, ohne durch $\Delta x$ zu teilen.`],
        [T`$4\,\mathrm{\tfrac{m}{s}}$`, false, T`$18 : 6 \approx 3$, nicht 4. Rechenfehler beim Ablesen.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Ein Graph, der als steigende Gerade die y-Achse bei $y = 5$ schneidet, beschreibt eine proportionale Zuordnung.`,
      a: false,
      e: T`Falsch: Es ist eine lineare, aber keine proportionale Zuordnung, weil die Gerade nicht durch den Ursprung geht ($y/x$ ist nicht konstant).`,
    },
    {
      l: 2,
      q: T`Welche Einheit hat die Fläche unter einem P-t-Graphen (Leistung in W über Zeit in s)?`,
      o: [
        [T`$\mathrm{J}$`, true, T`$\mathrm{W}\cdot\mathrm{s} = \mathrm{J}$: Die Fläche ist eine Energie.`],
        [T`$\mathrm{W}$`, false, T`Watt ist die Einheit der y-Achse, nicht der Fläche.`],
        [T`$\mathrm{\tfrac{W}{s}}$`, false, T`Das wäre die Einheit der Steigung.`],
        [T`$\mathrm{N}$`, false, T`Newton ist eine Krafteinheit und hat hier nichts zu suchen.`],
      ],
    },
    {
      l: 2,
      q: T`Stelle $W = F\cdot s$ nach $s$ um und berechne $s$ für $W = 600\,\mathrm{J}$, $F = 150\,\mathrm{N}$.`,
      o: [
        [T`$4\,\mathrm{m}$`, true, T`$s = W/F = 600/150 = 4$.`],
        [T`$90\,000\,\mathrm{m}$`, false, T`Multipliziert statt dividiert.`],
        [T`$0{,}25\,\mathrm{m}$`, false, T`$F/W$ statt $W/F$.`],
        [T`$450\,\mathrm{m}$`, false, T`Subtrahiert statt dividiert.`],
      ],
    },
    {
      l: 3,
      q: T`Stelle $s = \tfrac12 a t^2$ nach $t$ um.`,
      o: [
        [T`$t = \sqrt{\dfrac{2s}{a}}$`, true, T`$\cdot 2$, $:a$, dann Wurzel ziehen.`],
        [T`$t = \dfrac{2s}{a}$`, false, T`Hier fehlt die Wurzel; das ist $t^2$.`],
        [T`$t = \sqrt{\dfrac{s}{2a}}$`, false, T`Faktor $\tfrac12$ falsch behandelt: Man muss mit 2 multiplizieren, nicht durch 2 teilen.`],
        [T`$t = \sqrt{2 s a}$`, false, T`$a$ muss in den Nenner.`],
      ],
    },
    {
      l: 3,
      q: T`Bei einer Messreihe ist $y\cdot x^2$ konstant. Wie hängt $y$ von $x$ ab, wenn $x$ verdoppelt wird?`,
      o: [
        [T`$y$ wird geviertelt`, true, T`$y \sim 1/x^2$: Faktor $1/2^2 = 1/4$ (z. B. Gravitations- oder Coulombkraft).`],
        [T`$y$ wird halbiert`, false, T`Das wäre $y \sim 1/x$.`],
        [T`$y$ wird vervierfacht`, false, T`Das wäre $y \sim x^2$.`],
        [T`$y$ bleibt gleich`, false, T`Dann wäre $y$ unabhängig von $x$.`],
      ],
    },
  ],
};
