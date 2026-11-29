const T = String.raw;

export default {
  id: 'kreisbewegung',
  title: 'Gleichförmige Kreisbewegung',
  short: 'Kreisbewegung',
  area: 'k11',
  grade: '11',
  summary: 'Umlaufdauer, Frequenz, Winkel- und Bahngeschwindigkeit, Zentripetalbeschleunigung und -kraft',
  explain: T`
<h3>Kenngrößen</h3>
<ul>
<li><b>Umlaufdauer</b> $T$: Zeit für eine Umdrehung; <b>Frequenz</b> $f = \dfrac1T$ (Einheit $\mathrm{Hz} = \mathrm{s^{-1}}$; Drehzahl oft pro Minute).</li>
<li><b>Winkelgeschwindigkeit</b> $\omega = \dfrac{2\pi}{T} = 2\pi f$ in $\mathrm{\tfrac{1}{s}}$.</li>
<li><b>Bahngeschwindigkeit</b> $v = \dfrac{2\pi r}{T} = \omega\cdot r$. Sie ist tangential gerichtet; ihr Betrag ist konstant, ihre Richtung ändert sich ständig.</li>
</ul>

<h3>Zentripetalkraft</h3>
<svg class="fig" viewBox="0 0 260 200" role="img" aria-label="Kreisbahn mit tangentialer Geschwindigkeit und zum Mittelpunkt gerichteter Zentripetalkraft">
  <circle cx="120" cy="100" r="70" class="thin"/>
  <circle cx="120" cy="100" r="3" class="solid"/><text x="108" y="118" class="small">M</text>
  <path d="M120,100 L190,100" class="dash"/><text x="150" y="94" class="lbl">r</text>
  <circle cx="190" cy="100" r="7" class="fill2"/>
  <path d="M190,100 L190,40" class="c2"/><path d="M184,48 L190,38 L196,48" class="c2"/><text x="196" y="50" class="lbl">v</text>
  <path d="M190,100 L148,100" class="c3"/><path d="M156,94 L146,100 L156,106" class="c3"/><text x="150" y="122" class="lbl">F<tspan baseline-shift="sub" font-size="9">Z</tspan></text>
</svg>
<p>Für die ständige Richtungsänderung braucht es eine zum Kreismittelpunkt gerichtete Kraft:</p>
$$a_Z = \frac{v^2}{r} = \omega^2 r \qquad F_Z = m\,\frac{v^2}{r} = m\,\omega^2 r$$
<p>Die Zentripetalkraft ist keine eigene Kraftart, sondern wird von einer realen Kraft aufgebracht: Seilkraft, Haftreibung (Kurvenfahrt), Gravitation (Satellit), Normalkraft (Looping).</p>
<p>Kurvenfahrt: Damit ein Auto nicht rutscht, muss $m\frac{v^2}{r} \le \mu_H m g$ gelten, also $v_\text{max} = \sqrt{\mu_H g r}$.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Eine nach außen gerichtete „Zentrifugalkraft“ in ein Kräftediagramm aus Sicht eines ruhenden Beobachters eingezeichnet.</li>
<li>Drehzahl pro Minute nicht in Hz umgerechnet (durch 60 teilen).</li>
<li>Gedacht, bei konstanter Bahngeschwindigkeit sei die Beschleunigung null. Die Richtung ändert sich!</li>
<li>Durchmesser statt Radius eingesetzt.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Frequenz und Umlaufdauer`, b: T`$f = \dfrac{1}{T}$` },
    { l: 1, f: T`Bahngeschwindigkeit`, b: T`$v = \dfrac{2\pi r}{T}$` },
    { l: 1, f: T`Richtung der Bahngeschwindigkeit`, b: T`Tangential zur Kreisbahn` },
    { l: 2, f: T`Winkelgeschwindigkeit`, b: T`$\omega = \dfrac{2\pi}{T} = 2\pi f$` },
    { l: 2, f: T`Zusammenhang $v$ und $\omega$`, b: T`$v = \omega\cdot r$` },
    { l: 2, f: T`Zentripetalbeschleunigung`, b: T`$a_Z = \dfrac{v^2}{r} = \omega^2 r$` },
    { l: 2, f: T`Zentripetalkraft`, b: T`$F_Z = m\dfrac{v^2}{r}$, zum Mittelpunkt gerichtet` },
    { l: 3, f: T`Maximale Kurvengeschwindigkeit (Haftreibung)`, b: T`$v_\text{max} = \sqrt{\mu_H\, g\, r}$` },
    { l: 3, f: T`Mindestgeschwindigkeit im höchsten Punkt eines Loopings`, b: T`$v = \sqrt{g r}$ (Gewichtskraft liefert gerade die Zentripetalkraft)` },
  ],
  questions: [
    {
      l: 1,
      q: T`Ein Karussell dreht sich in $8\,\mathrm{s}$ einmal herum. Wie groß ist die Frequenz?`,
      o: [
        [T`$0{,}125\,\mathrm{Hz}$`, true, T`$f = 1/T = 1/8\,\mathrm{s}$.`],
        [T`$8\,\mathrm{Hz}$`, false, T`Frequenz und Umlaufdauer verwechselt.`],
        [T`$0{,}785\,\mathrm{Hz}$`, false, T`Das ist $\omega = 2\pi/T$ in $\mathrm{s^{-1}}$, nicht die Frequenz.`],
        [T`$50{,}3\,\mathrm{Hz}$`, false, T`$2\pi\cdot 8$ ergibt keinen Sinn.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Körper, der sich mit konstantem Geschwindigkeitsbetrag auf einer Kreisbahn bewegt, wird beschleunigt.`,
      a: true,
      e: T`Richtig: Die Richtung der Geschwindigkeit ändert sich ständig; dafür ist eine Zentripetalbeschleunigung nötig.`,
    },
    {
      l: 1,
      q: T`Ein Stein an einer Schnur wird im Kreis geschleudert. Die Schnur reißt. Wie fliegt der Stein weiter?`,
      o: [
        [T`Tangential zur Kreisbahn (geradlinig, von der Schwerkraft abgesehen)`, true, T`Ohne Zentripetalkraft bewegt er sich nach dem Trägheitsprinzip geradeaus weiter.`],
        [T`Radial nach außen`, false, T`Es gibt keine nach außen gerichtete Kraft, die ihn so lenken würde.`],
        [T`Er fliegt weiter auf der Kreisbahn`, false, T`Dafür bräuchte es weiterhin eine Zentripetalkraft.`],
        [T`Zum Mittelpunkt hin`, false, T`Die Kraft zum Mittelpunkt fehlt ja gerade.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Die Zentripetalkraft zeigt nach außen.`,
      a: false,
      e: T`Falsch: Sie zeigt zum Kreismittelpunkt (zentripetal = „zur Mitte strebend“).`,
    },
    {
      l: 2,
      q: T`Ein Auto fährt mit doppelter Geschwindigkeit durch dieselbe Kurve. Wie ändert sich die nötige Zentripetalkraft?`,
      o: [
        [T`Sie vervierfacht sich`, true, T`$F_Z \sim v^2$.`],
        [T`Sie verdoppelt sich`, false, T`$v$ geht quadratisch ein.`],
        [T`Sie halbiert sich`, false, T`Größere Geschwindigkeit erfordert mehr Kraft.`],
        [T`Sie bleibt gleich`, false, T`$F_Z$ hängt von $v$ ab.`],
      ],
    },
    {
      l: 2,
      q: T`Was liefert die Zentripetalkraft für ein Auto in einer flachen Kurve?`,
      o: [
        [T`Die Haftreibung zwischen Reifen und Straße`, true, T`Bei Glatteis fehlt sie, und das Auto rutscht geradeaus weiter.`],
        [T`Die Gewichtskraft`, false, T`Die wirkt senkrecht nach unten und kann in einer flachen Kurve keine waagerechte Kraft liefern.`],
        [T`Der Motor`, false, T`Der Motor treibt tangential an.`],
        [T`Die Zentrifugalkraft`, false, T`Die ist eine Scheinkraft im mitbewegten System und zeigt nach außen.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Bei einer Drehzahl von $3000$ Umdrehungen pro Minute beträgt die Frequenz $50\,\mathrm{Hz}$.`,
      a: true,
      e: T`Richtig: $3000/60\,\mathrm{s} = 50\,\mathrm{s^{-1}}$.`,
    },
    {
      l: 2,
      q: T`Zwei Kinder sitzen auf einer Drehscheibe: A innen ($r = 1\,\mathrm{m}$), B außen ($r = 2\,\mathrm{m}$). Was gilt?`,
      o: [
        [T`Gleiche Winkelgeschwindigkeit, B hat die doppelte Bahngeschwindigkeit`, true, T`$\omega$ gleich, $v = \omega r$.`],
        [T`Gleiche Bahngeschwindigkeit`, false, T`B legt pro Umlauf den doppelten Weg zurück.`],
        [T`A hat die größere Winkelgeschwindigkeit`, false, T`Alle Punkte einer starren Scheibe haben dasselbe $\omega$.`],
        [T`B hat die doppelte Umlaufdauer`, false, T`Beide brauchen gleich lang für eine Umdrehung.`],
      ],
    },
    {
      l: 3,
      q: T`Mit welcher Geschwindigkeit darf ein Auto höchstens durch eine flache Kurve ($r = 50\,\mathrm{m}$, $\mu_H = 0{,}8$) fahren?`,
      o: [
        [T`ca. $19{,}8\,\mathrm{m/s}$ ($\approx 71\,\mathrm{km/h}$)`, true, T`$v = \sqrt{0{,}8\cdot 9{,}81\cdot 50} \approx 19{,}8\,\mathrm{m/s}$.`],
        [T`ca. $392\,\mathrm{m/s}$`, false, T`Wurzel vergessen.`],
        [T`ca. $6{,}3\,\mathrm{m/s}$`, false, T`$g$ vergessen.`],
        [T`unbegrenzt`, false, T`Die Haftreibung ist begrenzt.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Die maximale Kurvengeschwindigkeit hängt (bei reiner Haftreibung) nicht von der Masse des Fahrzeugs ab.`,
      a: true,
      e: T`Richtig: $m\frac{v^2}{r} = \mu m g$; die Masse kürzt sich heraus.`,
    },
  ],
};
