const T = String.raw;

export default {
  id: 'fall-wurf',
  title: 'Freier Fall und Würfe',
  short: 'Fall & Wurf',
  area: 'k11',
  grade: '11',
  summary: 'Freier Fall, senkrechter, waagerechter und schiefer Wurf, Superpositionsprinzip',
  explain: T`
<h3>Freier Fall</h3>
<p>Ohne Luftwiderstand fallen alle Körper gleich schnell, mit der Fallbeschleunigung $g = 9{,}81\,\mathrm{\tfrac{m}{s^2}}$:</p>
$$v = g\,t \qquad s = \tfrac12 g\,t^2 \qquad v = \sqrt{2 g s}$$

<h3>Senkrechter Wurf nach oben</h3>
<p>$v(t) = v_0 - g t$, $h(t) = v_0 t - \tfrac12 g t^2$. Steigzeit $t_S = \dfrac{v_0}{g}$, Steighöhe $h_\text{max} = \dfrac{v_0^2}{2g}$. Im höchsten Punkt ist $v = 0$, aber $a = g$!</p>

<h3>Superpositionsprinzip</h3>
<p>Waagerechte und senkrechte Bewegung überlagern sich ungestört: <b>waagerecht gleichförmig</b>, <b>senkrecht freier Fall</b>.</p>
<svg class="fig" viewBox="0 0 330 190" role="img" aria-label="Bahn eines schiefen Wurfs mit Geschwindigkeitskomponenten">
  <line x1="20" y1="170" x2="320" y2="170" class="axis"/><line x1="20" y1="170" x2="20" y2="15" class="axis"/>
  <path d="M20,170 Q160,-30 300,170" class="curve"/>
  <path d="M20,170 L80,100" class="c3"/><path d="M71,103 L80,100 L78,109" class="c3"/><text x="62" y="96" class="lbl">v₀</text>
  <path d="M20,170 L80,170" class="c2"/><text x="66" y="186" class="small">v₀ cos α</text>
  <path d="M20,170 L20,100" class="c2"/><text x="24" y="118" class="small">v₀ sin α</text>
  <path d="M160,70 L160,170" class="dash"/><text x="164" y="120" class="small">h_max</text>
  <text x="300" y="186" text-anchor="end" class="small">Wurfweite w</text>
  <text x="42" y="160" class="small">α</text>
</svg>

<h3>Waagerechter Wurf (Abwurfhöhe $h$)</h3>
$$x(t) = v_0\,t \qquad y(t) = h - \tfrac12 g t^2 \qquad \text{Wurfweite } w = v_0\sqrt{\frac{2h}{g}}$$

<h3>Schiefer Wurf (vom Boden)</h3>
<p>Komponenten: $v_x = v_0\cos\alpha$, $v_{0y} = v_0\sin\alpha$.</p>
$$h_\text{max} = \frac{v_0^2\sin^2\alpha}{2g} \qquad w = \frac{v_0^2\sin(2\alpha)}{g}$$
<p>Die größte Wurfweite (ohne Luftreibung, gleiche Höhe) erreicht man bei $\alpha = 45^\circ$. Komplementäre Winkel ($30^\circ$/$60^\circ$) ergeben gleiche Weiten.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Gedacht, schwere Körper fallen schneller. Ohne Luftwiderstand fallen alle gleich schnell!</li>
<li>Beim waagerechten Wurf eine Fallzeit angenommen, die von $v_0$ abhängt. Die Fallzeit hängt nur von $h$ ab.</li>
<li>Im Umkehrpunkt $a = 0$ angenommen.</li>
<li>Taschenrechner im Bogenmaß.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Weg-Zeit-Gesetz des freien Falls`, b: T`$s = \tfrac12 g t^2$` },
    { l: 1, f: T`Geschwindigkeit beim freien Fall`, b: T`$v = g t$ bzw. $v = \sqrt{2 g s}$` },
    { l: 1, f: T`Fallbeschleunigung auf der Erde`, b: T`$g = 9{,}81\,\mathrm{\tfrac{m}{s^2}}$` },
    { l: 2, f: T`Superpositionsprinzip beim Wurf`, b: T`Waagerecht gleichförmige Bewegung und senkrecht freier Fall überlagern sich ungestört` },
    { l: 2, f: T`Steighöhe beim senkrechten Wurf`, b: T`$h_\text{max} = \dfrac{v_0^2}{2g}$` },
    { l: 2, f: T`Wurfweite beim waagerechten Wurf`, b: T`$w = v_0\sqrt{\dfrac{2h}{g}}$` },
    { l: 2, f: T`Bahnform beim waagerechten Wurf`, b: T`Parabel: $y = h - \dfrac{g}{2 v_0^2}x^2$` },
    { l: 3, f: T`Wurfweite beim schiefen Wurf (vom Boden)`, b: T`$w = \dfrac{v_0^2\sin(2\alpha)}{g}$, maximal bei $45^\circ$` },
    { l: 3, f: T`Maximale Höhe beim schiefen Wurf`, b: T`$h_\text{max} = \dfrac{v_0^2\sin^2\alpha}{2g}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Eine Feder und eine Bleikugel fallen in einer luftleeren Röhre. Was passiert?`,
      o: [
        [T`Beide kommen gleichzeitig unten an`, true, T`Ohne Luftwiderstand haben alle Körper die gleiche Fallbeschleunigung.`],
        [T`Die Bleikugel ist zuerst unten`, false, T`Das passiert nur mit Luftwiderstand.`],
        [T`Die Feder ist zuerst unten`, false, T`Dafür gibt es keinen Grund.`],
        [T`Beide schweben`, false, T`Die Gravitation wirkt auch im Vakuum.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Stein, der aus $5\,\mathrm{m}$ Höhe fällt, braucht etwa $1\,\mathrm{s}$ bis zum Boden.`,
      a: true,
      e: T`Richtig: $t = \sqrt{2h/g} = \sqrt{10/9{,}81} \approx 1{,}01\,\mathrm{s}$.`,
    },
    {
      l: 1,
      q: T`Wie schnell ist ein frei fallender Körper nach $2\,\mathrm{s}$ (aus der Ruhe)?`,
      o: [
        [T`ca. $19{,}6\,\mathrm{\tfrac{m}{s}}$`, true, T`$v = g t = 9{,}81\cdot 2$.`],
        [T`ca. $9{,}81\,\mathrm{\tfrac{m}{s}}$`, false, T`Das ist die Geschwindigkeit nach 1 s.`],
        [T`ca. $39{,}2\,\mathrm{\tfrac{m}{s}}$`, false, T`$g t^2$ statt $g t$.`],
        [T`ca. $19{,}6\,\mathrm{m}$`, false, T`Das ist der Fallweg nach 2 s, keine Geschwindigkeit.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Im höchsten Punkt eines senkrechten Wurfs ist die Beschleunigung null.`,
      a: false,
      e: T`Falsch: Die Geschwindigkeit ist null, die Beschleunigung ist weiterhin $g$ nach unten.`,
    },
    {
      l: 2,
      q: T`Eine Kugel rollt von einem Tisch, eine zweite wird gleichzeitig aus derselben Höhe fallen gelassen. Welche landet zuerst?`,
      o: [
        [T`Beide gleichzeitig`, true, T`Die senkrechte Bewegung ist bei beiden ein freier Fall aus derselben Höhe.`],
        [T`Die fallen gelassene`, false, T`Die waagerechte Geschwindigkeit verlängert die Fallzeit nicht.`],
        [T`Die rollende`, false, T`Die waagerechte Geschwindigkeit verkürzt die Fallzeit auch nicht.`],
        [T`Hängt von der Masse ab`, false, T`Die Masse spielt beim freien Fall keine Rolle.`],
      ],
    },
    {
      l: 2,
      q: T`Bei einem waagerechten Wurf wird die Abwurfgeschwindigkeit verdoppelt. Was passiert mit der Wurfweite?`,
      o: [
        [T`Sie verdoppelt sich`, true, T`$w = v_0\sqrt{2h/g}$; die Fallzeit bleibt gleich.`],
        [T`Sie vervierfacht sich`, false, T`Das gilt beim schiefen Wurf vom Boden ($w \sim v_0^2$).`],
        [T`Sie bleibt gleich`, false, T`In gleicher Zeit wird mit doppelter Geschwindigkeit doppelt so weit geflogen.`],
        [T`Sie halbiert sich`, false, T`Größere Geschwindigkeit führt zu größerer Weite.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Beim waagerechten Wurf ist die horizontale Geschwindigkeitskomponente (ohne Luftreibung) während des ganzen Flugs konstant.`,
      a: true,
      e: T`Richtig: In horizontaler Richtung wirkt keine Kraft.`,
    },
    {
      l: 2,
      q: T`Ein Ball wird mit $v_0 = 15\,\mathrm{m/s}$ senkrecht nach oben geworfen. Wie hoch steigt er?`,
      o: [
        [T`ca. $11{,}5\,\mathrm{m}$`, true, T`$h = v_0^2/(2g) = 225/19{,}62$.`],
        [T`ca. $22{,}9\,\mathrm{m}$`, false, T`Faktor 2 im Nenner vergessen.`],
        [T`ca. $1{,}5\,\mathrm{m}$`, false, T`$v_0/g$ ist die Steigzeit in Sekunden, keine Höhe.`],
        [T`ca. $147\,\mathrm{m}$`, false, T`$v_0\cdot g$ ergibt keine Höhe.`],
      ],
    },
    {
      l: 3,
      q: T`Unter welchen zwei Abwurfwinkeln erreicht ein schiefer Wurf (vom Boden, ohne Luftreibung) dieselbe Weite wie bei $25^\circ$?`,
      o: [
        [T`$25^\circ$ und $65^\circ$`, true, T`$\sin(2\cdot 25^\circ) = \sin 50^\circ = \sin 130^\circ = \sin(2\cdot 65^\circ)$.`],
        [T`$25^\circ$ und $50^\circ$`, false, T`$\sin 100^\circ \ne \sin 50^\circ$.`],
        [T`$25^\circ$ und $155^\circ$`, false, T`$155^\circ$ wäre ein Wurf nach hinten.`],
        [T`Nur bei $25^\circ$`, false, T`Komplementäre Winkel ergeben dieselbe Weite.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Bei einem schiefen Wurf ist die Geschwindigkeit im höchsten Punkt null.`,
      a: false,
      e: T`Falsch: Nur die senkrechte Komponente ist null; die waagerechte Komponente $v_0\cos\alpha$ bleibt erhalten.`,
    },
  ],
};
