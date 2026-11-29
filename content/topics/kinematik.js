const T = String.raw;

export default {
  id: 'kinematik',
  title: 'Gleichförmige und beschleunigte Bewegung',
  short: 'Kinematik',
  area: 'k11',
  grade: '11',
  summary: 'Ort, Geschwindigkeit, Beschleunigung, Bewegungsgesetze und s-t-, v-t-, a-t-Diagramme',
  explain: T`
<h3>Grundgrößen</h3>
<ul>
<li><b>Ort</b> $s$ (bzw. $x$) in $\mathrm{m}$: Position auf einer gewählten Achse mit Nullpunkt.</li>
<li><b>Geschwindigkeit</b> $v = \dfrac{\Delta s}{\Delta t}$ in $\mathrm{\tfrac{m}{s}}$ (Umrechnung: $1\,\mathrm{\tfrac{m}{s}} = 3{,}6\,\mathrm{\tfrac{km}{h}}$).</li>
<li><b>Beschleunigung</b> $a = \dfrac{\Delta v}{\Delta t}$ in $\mathrm{\tfrac{m}{s^2}}$. Bremsen bedeutet $a$ entgegen der Bewegungsrichtung.</li>
</ul>

<h3>Gleichförmige Bewegung ($v$ = konstant)</h3>
$$s(t) = v\cdot t + s_0$$
<p>Im s-t-Diagramm eine Gerade, deren <b>Steigung</b> die Geschwindigkeit ist. Im v-t-Diagramm eine waagerechte Linie.</p>

<h3>Gleichmäßig beschleunigte Bewegung ($a$ = konstant)</h3>
$$v(t) = a\cdot t + v_0 \qquad s(t) = \tfrac12 a t^2 + v_0 t + s_0$$
<p>Ohne Zeit (wenn $t$ nicht gegeben ist):</p>
$$v^2 - v_0^2 = 2\,a\,s$$
<p>Aus dem Stand ($v_0=0$, $s_0=0$): $v = a t$, $s = \tfrac12 a t^2$, $v = \sqrt{2as}$.</p>

<h3>Diagramme lesen</h3>
<svg class="fig" viewBox="0 0 330 120" role="img" aria-label="s-t-, v-t- und a-t-Diagramm einer gleichmäßig beschleunigten Bewegung">
  <g transform="translate(10,10)">
    <line x1="10" y1="90" x2="95" y2="90" class="axis"/><line x1="10" y1="90" x2="10" y2="5" class="axis"/>
    <path d="M10,90 Q60,88 92,12" class="curve"/>
    <text x="0" y="8" class="lbl">s</text><text x="92" y="104" class="lbl">t</text>
    <text x="30" y="40" class="small">Parabel</text>
  </g>
  <g transform="translate(118,10)">
    <line x1="10" y1="90" x2="95" y2="90" class="axis"/><line x1="10" y1="90" x2="10" y2="5" class="axis"/>
    <path d="M10,90 L92,15 L92,90 Z" class="area"/>
    <path d="M10,90 L92,15" class="curve"/>
    <text x="0" y="8" class="lbl">v</text><text x="92" y="104" class="lbl">t</text>
    <text x="52" y="80" class="small" text-anchor="middle">Fläche = s</text>
  </g>
  <g transform="translate(226,10)">
    <line x1="10" y1="90" x2="95" y2="90" class="axis"/><line x1="10" y1="90" x2="10" y2="5" class="axis"/>
    <path d="M10,40 L92,40" class="curve"/>
    <path d="M10,40 L92,40 L92,90 L10,90 Z" class="area"/>
    <text x="0" y="8" class="lbl">a</text><text x="92" y="104" class="lbl">t</text>
    <text x="52" y="70" class="small" text-anchor="middle">Fläche = Δv</text>
  </g>
</svg>
<ul>
<li><b>Steigung</b> im s-t-Diagramm = Geschwindigkeit; im v-t-Diagramm = Beschleunigung.</li>
<li><b>Fläche</b> unter der v-t-Kurve = zurückgelegter Weg; unter der a-t-Kurve = Geschwindigkeitsänderung.</li>
</ul>

<h3>Typische Fehler</h3>
<ul>
<li>km/h nicht in m/s umgerechnet (durch 3,6 teilen!).</li>
<li>$s = v\cdot t$ bei beschleunigter Bewegung benutzt. Das gilt nur für konstantes $v$.</li>
<li>Vorzeichen beim Bremsen vergessen: In $v^2 - v_0^2 = 2as$ ist $a$ dann negativ.</li>
<li>„Geschwindigkeit null“ heißt nicht „Beschleunigung null“ (z. B. im Umkehrpunkt eines Wurfs).</li>
<li>Im s-t-Diagramm die Höhe des Graphen statt seiner Steigung als Geschwindigkeit abgelesen.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Definition der Geschwindigkeit`, b: T`$v = \dfrac{\Delta s}{\Delta t}$, Einheit $\mathrm{\tfrac{m}{s}}$` },
    { l: 1, f: T`Definition der Beschleunigung`, b: T`$a = \dfrac{\Delta v}{\Delta t}$, Einheit $\mathrm{\tfrac{m}{s^2}}$` },
    { l: 1, f: T`Umrechnung km/h ↔ m/s`, b: T`$1\,\mathrm{\tfrac{m}{s}} = 3{,}6\,\mathrm{\tfrac{km}{h}}$: von km/h nach m/s durch 3,6 teilen` },
    { l: 1, f: T`Weg-Zeit-Gesetz der gleichförmigen Bewegung`, b: T`$s(t) = v\cdot t + s_0$` },
    { l: 2, f: T`Geschwindigkeit-Zeit-Gesetz bei konstanter Beschleunigung`, b: T`$v(t) = a\cdot t + v_0$` },
    { l: 2, f: T`Weg-Zeit-Gesetz bei konstanter Beschleunigung`, b: T`$s(t) = \tfrac12 a t^2 + v_0 t + s_0$` },
    { l: 2, f: T`Zeitfreie Gleichung`, b: T`$v^2 - v_0^2 = 2\,a\,s$; nützlich, wenn $t$ nicht gegeben ist (z. B. Bremsweg)` },
    { l: 2, f: T`Was bedeutet die Fläche unter der v-t-Kurve?`, b: T`Den zurückgelegten Weg $s$` },
    { l: 2, f: T`Was bedeutet die Steigung im v-t-Diagramm?`, b: T`Die Beschleunigung $a$` },
    { l: 3, f: T`Bremsweg aus dem Stand bis zum Stillstand`, b: T`$s_B = \dfrac{v_0^2}{2a}$ (mit Betrag der Bremsverzögerung $a$). Doppelte Geschwindigkeit → vierfacher Bremsweg` },
    { l: 3, f: T`Anhalteweg`, b: T`Reaktionsweg + Bremsweg: $s = v_0\, t_R + \dfrac{v_0^2}{2a}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Ein Auto fährt mit konstant $72\,\mathrm{\tfrac{km}{h}}$. Wie groß ist seine Geschwindigkeit in m/s?`,
      o: [
        [T`$20\,\mathrm{\tfrac{m}{s}}$`, true, T`Richtig: $72 : 3{,}6 = 20$.`],
        [T`$259{,}2\,\mathrm{\tfrac{m}{s}}$`, false, T`Hier wurde mit 3,6 multipliziert statt dividiert.`],
        [T`$72\,000\,\mathrm{\tfrac{m}{s}}$`, false, T`Nur km in m umgerechnet, die Stunden aber nicht in Sekunden.`],
        [T`$1{,}2\,\mathrm{\tfrac{m}{s}}$`, false, T`Das wäre $72 : 60$, also km pro Minute falsch umgerechnet.`],
      ],
    },
    {
      l: 1,
      q: T`Im s-t-Diagramm ist eine steigende Gerade zu sehen. Welche Bewegung liegt vor?`,
      o: [
        [T`Gleichförmige Bewegung`, true, T`Konstante Steigung = konstante Geschwindigkeit.`],
        [T`Gleichmäßig beschleunigte Bewegung`, false, T`Dann wäre der s-t-Graph eine Parabel, keine Gerade.`],
        [T`Ruhe`, false, T`Ruhe wäre eine waagerechte Linie (Ort ändert sich nicht).`],
        [T`Bremsvorgang`, false, T`Beim Bremsen wird der s-t-Graph flacher (Steigung nimmt ab).`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Wenn ein Körper die Geschwindigkeit null hat, ist auch seine Beschleunigung null.`,
      a: false,
      e: T`Falsch. Beim senkrechten Wurf ist $v = 0$ im höchsten Punkt, die Beschleunigung ist aber weiterhin $g = 9{,}81\,\mathrm{\tfrac{m}{s^2}}$ nach unten.`,
    },
    {
      l: 1,
      q: T`Was gibt die Steigung im v-t-Diagramm an?`,
      o: [
        [T`Die Beschleunigung`, true, T`$a = \Delta v/\Delta t$ ist genau die Steigung.`],
        [T`Den zurückgelegten Weg`, false, T`Der Weg ist die <i>Fläche</i> unter der v-t-Kurve, nicht die Steigung.`],
        [T`Die Geschwindigkeit`, false, T`Die Geschwindigkeit liest man im v-t-Diagramm direkt als Höhe ab.`],
        [T`Den Ort`, false, T`Den Ort erhält man über die Fläche (plus Startort).`],
      ],
    },
    {
      l: 2,
      q: T`Ein Auto verdoppelt seine Geschwindigkeit. Wie ändert sich der Bremsweg bei gleicher Bremsverzögerung?`,
      o: [
        [T`Er vervierfacht sich`, true, T`$s_B = v^2/(2a)$: doppeltes $v$ → $2^2 = 4$-facher Bremsweg.`],
        [T`Er verdoppelt sich`, false, T`Das wäre bei linearer Abhängigkeit so. Der Bremsweg hängt aber quadratisch von $v$ ab.`],
        [T`Er bleibt gleich`, false, T`Mehr kinetische Energie muss abgebaut werden, also wird der Weg länger.`],
        [T`Er halbiert sich`, false, T`Höhere Geschwindigkeit verkürzt den Bremsweg nie.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Die Fläche unter dem v-t-Graphen entspricht dem zurückgelegten Weg.`,
      a: true,
      e: T`Richtig. Für konstantes $v$ ist die Fläche ein Rechteck $v\cdot t = s$; bei konstanter Beschleunigung ein Dreieck/Trapez.`,
    },
    {
      l: 2,
      q: T`Ein Körper startet aus der Ruhe mit konstanter Beschleunigung. Wie verhält sich der Weg nach $2t$ zum Weg nach $t$?`,
      o: [
        [T`Viermal so groß`, true, T`$s = \tfrac12 a t^2$: doppelte Zeit → vierfacher Weg.`],
        [T`Doppelt so groß`, false, T`Das gilt nur für gleichförmige Bewegung.`],
        [T`Dreimal so groß`, false, T`3 ist der Weg im <i>zweiten</i> Zeitabschnitt im Vergleich zum ersten (1 : 3), nicht der Gesamtweg.`],
        [T`Gleich groß`, false, T`Der Körper wird schneller, legt also mehr Weg zurück.`],
      ],
    },
    {
      l: 2,
      q: T`Welche Gleichung benutzt man am besten, wenn $v_0$, $v$ und $a$ bekannt sind und der Weg gesucht ist?`,
      o: [
        [T`$v^2 - v_0^2 = 2as$`, true, T`Diese zeitfreie Gleichung enthält genau die bekannten Größen und $s$.`],
        [T`$s = v\cdot t$`, false, T`Gilt nur bei konstanter Geschwindigkeit, und $t$ ist unbekannt.`],
        [T`$v = a t + v_0$`, false, T`Enthält $s$ gar nicht; man könnte zwar $t$ bestimmen, bräuchte dann aber noch eine zweite Gleichung.`],
        [T`$a = \Delta v/\Delta t$`, false, T`Enthält den Weg nicht.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Ein Körper mit negativer Beschleunigung wird immer langsamer.`,
      a: false,
      e: T`Falsch. Das Vorzeichen hängt von der gewählten Achse ab. Bewegt sich der Körper in negative Richtung ($v<0$) und ist $a<0$, dann wird er schneller.`,
    },
    {
      l: 3,
      q: T`Im s-t-Diagramm wird der Graph mit der Zeit immer flacher, bleibt aber steigend. Was gilt?`,
      o: [
        [T`$v > 0$ und der Körper bremst ($a < 0$)`, true, T`Positive, aber abnehmende Steigung: Er bewegt sich vorwärts und wird langsamer.`],
        [T`$v < 0$, der Körper fährt rückwärts`, false, T`Dann müsste der Graph fallen.`],
        [T`$a > 0$, der Körper beschleunigt`, false, T`Dann würde die Steigung zunehmen (Graph wird steiler).`],
        [T`Der Körper bewegt sich gleichförmig`, false, T`Dann wäre der Graph eine Gerade mit konstanter Steigung.`],
      ],
    },
    {
      l: 3,
      q: T`Zwei Autos fahren gleichzeitig an derselben Ampel los: A mit konstant $10\,\mathrm{\tfrac{m}{s}}$, B aus dem Stand mit $a = 2\,\mathrm{\tfrac{m}{s^2}}$. Wann holt B das Auto A ein?`,
      o: [
        [T`Nach $10\,\mathrm{s}$`, true, T`$10t = \tfrac12\cdot 2\cdot t^2 \Rightarrow t = 10\,\mathrm{s}$ (die Lösung $t=0$ ist der Start).`],
        [T`Nach $5\,\mathrm{s}$`, false, T`Nach 5 s sind beide gleich <i>schnell</i> ($v_B = 2\cdot5 = 10$), aber B hat erst 25 m statt 50 m.`],
        [T`Nach $20\,\mathrm{s}$`, false, T`Hier fehlt der Faktor ½ im Weg-Zeit-Gesetz oder wurde doppelt verwendet.`],
        [T`Nie`, false, T`Ein beschleunigendes Auto wird irgendwann schneller als jedes konstant fahrende und holt es ein.`],
      ],
    },
  ],
};
