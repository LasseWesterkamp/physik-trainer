const T = String.raw;

export default {
  id: 'gravitation',
  title: 'Gravitation, Keplersche Gesetze und Satelliten',
  short: 'Gravitation',
  area: 'k11',
  grade: '11',
  summary: 'Gravitationsgesetz, Ortsfaktor und Höhe, Keplersche Gesetze, Satellitenbahnen, geostationäre Bahn',
  explain: T`
<h3>Gravitationsgesetz (Newton)</h3>
$$F_G = G\cdot\frac{m_1\, m_2}{r^2} \qquad G = 6{,}674\cdot 10^{-11}\,\mathrm{\tfrac{N\,m^2}{kg^2}}$$
<p>$r$ ist der Abstand der Massenmittelpunkte. Doppelter Abstand → ein Viertel der Kraft.</p>
<p>Ortsfaktor in der Höhe $h$ über der Erde: $g(h) = \dfrac{G\, M_E}{(R_E + h)^2}$ mit $M_E = 5{,}97\cdot 10^{24}\,\mathrm{kg}$, $R_E = 6{,}37\cdot 10^{6}\,\mathrm{m}$.</p>

<h3>Keplersche Gesetze</h3>
<ol>
<li>Die Planeten bewegen sich auf <b>Ellipsen</b>, in deren einem Brennpunkt die Sonne steht.</li>
<li>Der Fahrstrahl Sonne–Planet überstreicht in gleichen Zeiten <b>gleiche Flächen</b>. In Sonnennähe ist der Planet schneller.</li>
<li>Die Quadrate der Umlaufzeiten verhalten sich wie die Kuben der großen Halbachsen: $\dfrac{T^2}{a^3}$ = konstant (für alle Planeten desselben Zentralkörpers).</li>
</ol>
<svg class="fig" viewBox="0 0 320 170" role="img" aria-label="Ellipsenbahn mit Sonne im Brennpunkt und zwei gleich großen Flächen">
  <ellipse cx="160" cy="85" rx="140" ry="70" class="thin"/>
  <circle cx="225" cy="85" r="8" style="fill:var(--warn)"/>
  <path d="M225,85 L292,60 A140,70 0 0 1 292,110 Z" class="area"/>
  <path d="M225,85 L40,45 A140,70 0 0 0 30,95 Z" class="area"/>
  <text x="250" y="140" class="small">schnell (Perihel)</text><text x="20" y="140" class="small">langsam (Aphel)</text>
</svg>

<h3>Satellitenbahnen</h3>
<p>Für eine Kreisbahn liefert die Gravitation die Zentripetalkraft:</p>
$$\frac{m v^2}{r} = \frac{G M m}{r^2} \Rightarrow v = \sqrt{\frac{G M}{r}} \qquad T = 2\pi\sqrt{\frac{r^3}{G M}}$$
<p>Die Bahn hängt nicht von der Satellitenmasse ab. Ein <b>geostationärer</b> Satellit ($T = 24\,\mathrm{h}$, über dem Äquator) kreist in ca. $35\,800\,\mathrm{km}$ Höhe.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Die Höhe über der Oberfläche statt des Abstands zum Erdmittelpunkt eingesetzt ($r = R_E + h$).</li>
<li>„Astronauten in der ISS sind schwerelos, weil dort keine Gravitation wirkt.“ In 400 km Höhe ist $g$ noch ca. 89 %! Sie befinden sich im freien Fall.</li>
<li>Beim 3. Keplerschen Gesetz Planeten verschiedener Zentralkörper verglichen.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Gravitationsgesetz`, b: T`$F = G\dfrac{m_1 m_2}{r^2}$` },
    { l: 1, f: T`Gravitationskonstante`, b: T`$G = 6{,}674\cdot 10^{-11}\,\mathrm{\tfrac{N\,m^2}{kg^2}}$` },
    { l: 1, f: T`1. Keplersches Gesetz`, b: T`Planeten bewegen sich auf Ellipsen; die Sonne steht in einem Brennpunkt` },
    { l: 2, f: T`2. Keplersches Gesetz`, b: T`Der Fahrstrahl überstreicht in gleichen Zeiten gleiche Flächen` },
    { l: 2, f: T`3. Keplersches Gesetz`, b: T`$\dfrac{T^2}{a^3}$ = konstant` },
    { l: 2, f: T`Ortsfaktor in der Höhe $h$`, b: T`$g(h) = \dfrac{G M_E}{(R_E + h)^2}$` },
    { l: 2, f: T`Bahngeschwindigkeit eines Satelliten`, b: T`$v = \sqrt{\dfrac{G M}{r}}$` },
    { l: 3, f: T`Umlaufzeit eines Satelliten`, b: T`$T = 2\pi\sqrt{\dfrac{r^3}{G M}}$` },
    { l: 3, f: T`Geostationäre Bahn`, b: T`$T = 24\,\mathrm{h}$ (genauer 23 h 56 min), über dem Äquator, ca. $35\,800\,\mathrm{km}$ Höhe` },
  ],
  questions: [
    {
      l: 1,
      q: T`Wie ändert sich die Gravitationskraft zwischen zwei Körpern, wenn sich ihr Abstand verdreifacht?`,
      o: [
        [T`Sie sinkt auf ein Neuntel`, true, T`$F \sim 1/r^2$: $1/3^2 = 1/9$.`],
        [T`Sie sinkt auf ein Drittel`, false, T`Der Abstand geht quadratisch ein.`],
        [T`Sie verneunfacht sich`, false, T`Größerer Abstand bedeutet kleinere Kraft.`],
        [T`Sie bleibt gleich`, false, T`Die Kraft hängt vom Abstand ab.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Planet bewegt sich in Sonnennähe schneller als in Sonnenferne.`,
      a: true,
      e: T`Richtig: Das folgt aus dem 2. Keplerschen Gesetz (Flächensatz).`,
    },
    {
      l: 1,
      q: T`Warum spüren wir die Gravitationskraft zwischen zwei Menschen nicht?`,
      o: [
        [T`Weil sie wegen der kleinen Massen und des winzigen $G$ extrem klein ist`, true, T`Für $2\cdot 70\,\mathrm{kg}$ in $1\,\mathrm{m}$ Abstand: $F \approx 3\cdot 10^{-7}\,\mathrm{N}$.`],
        [T`Weil es zwischen Menschen keine Gravitation gibt`, false, T`Gravitation wirkt zwischen allen Massen.`],
        [T`Weil die Erde sie abschirmt`, false, T`Gravitation lässt sich nicht abschirmen.`],
        [T`Weil sie sich durch die Luft aufhebt`, false, T`Luft hat damit nichts zu tun.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`In der ISS (ca. 400 km Höhe) wirkt praktisch keine Gravitation mehr.`,
      a: false,
      e: T`Falsch: $g$ beträgt dort noch etwa $8{,}7\,\mathrm{m/s^2}$. Die Astronauten sind „schwerelos“, weil sie mit der Station frei fallen.`,
    },
    {
      l: 2,
      q: T`Was liefert bei einem Satelliten auf einer Kreisbahn die Zentripetalkraft?`,
      o: [
        [T`Die Gravitationskraft der Erde`, true, T`$G\frac{Mm}{r^2} = m\frac{v^2}{r}$.`],
        [T`Die Triebwerke des Satelliten`, false, T`Auf einer stabilen Bahn sind keine Triebwerke nötig.`],
        [T`Die Zentrifugalkraft`, false, T`Die ist eine Scheinkraft im mitbewegten System.`],
        [T`Der Luftwiderstand`, false, T`In der Umlaufbahn gibt es kaum Luft; Luftwiderstand würde bremsen.`],
      ],
    },
    {
      l: 2,
      q: T`Zwei Satelliten kreisen auf derselben Bahn um die Erde, einer hat die doppelte Masse. Was gilt?`,
      o: [
        [T`Beide sind gleich schnell`, true, T`$v = \sqrt{GM/r}$ hängt nicht von der Satellitenmasse ab.`],
        [T`Der schwerere ist schneller`, false, T`Die Masse kürzt sich heraus.`],
        [T`Der schwerere ist langsamer`, false, T`Die Masse kürzt sich heraus.`],
        [T`Der schwerere stürzt ab`, false, T`Die Masse spielt für die Bahn keine Rolle.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Ein Satellit auf einer höheren Kreisbahn hat eine größere Bahngeschwindigkeit.`,
      a: false,
      e: T`Falsch: $v = \sqrt{GM/r}$. Höhere Bahn → kleinere Geschwindigkeit (und längere Umlaufzeit).`,
    },
    {
      l: 2,
      q: T`Mars ist etwa $1{,}52$-mal so weit von der Sonne entfernt wie die Erde. Wie lange dauert ein Marsjahr ungefähr?`,
      o: [
        [T`ca. $1{,}9$ Erdjahre`, true, T`$T_M = T_E\cdot 1{,}52^{1{,}5} \approx 1{,}87\,\mathrm{a}$.`],
        [T`ca. $1{,}52$ Erdjahre`, false, T`$T$ ist nicht proportional zu $a$, sondern $T^2 \sim a^3$.`],
        [T`ca. $3{,}5$ Erdjahre`, false, T`$1{,}52^3$ ohne Wurzel.`],
        [T`ca. $2{,}3$ Erdjahre`, false, T`$1{,}52^2$ ist nicht der richtige Exponent.`],
      ],
    },
    {
      l: 3,
      q: T`In welcher Höhe über der Erdoberfläche ist der Ortsfaktor nur noch ein Viertel des Werts an der Oberfläche?`,
      o: [
        [T`In der Höhe $h = R_E \approx 6370\,\mathrm{km}$`, true, T`$g \sim 1/r^2$: ein Viertel bei $r = 2R_E$, also $h = R_E$.`],
        [T`In der Höhe $h = 2R_E$`, false, T`Dann wäre $r = 3R_E$ und $g$ ein Neuntel.`],
        [T`In der Höhe $h = 4R_E$`, false, T`Viel zu hoch: Dann wäre $g$ ein Fünfundzwanzigstel.`],
        [T`In der Höhe $h = R_E/4$`, false, T`Dort ist $g$ noch etwa 64 % des Oberflächenwerts.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Aus der Umlaufzeit und dem Bahnradius des Mondes kann man die Masse der Erde berechnen.`,
      a: true,
      e: T`Richtig: $M = \dfrac{4\pi^2 r^3}{G T^2}$. Die Masse des Mondes kürzt sich dabei heraus.`,
    },
  ],
};
