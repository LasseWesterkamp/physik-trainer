const T = String.raw;

export default {
  id: 'magnetismus',
  title: 'Magnete, Magnetfelder und Elektromagnet',
  short: 'Magnetismus',
  area: 'elek',
  grade: '7/8',
  summary: 'Pole, Feldlinien, Erdmagnetfeld, Elementarmagnete, Magnetfeld von Strömen, Spule',
  explain: T`
<h3>Dauermagnete</h3>
<ul>
<li>Jeder Magnet hat einen <b>Nord-</b> und einen <b>Südpol</b>. Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an.</li>
<li>Magnetisch sind nur <b>Eisen, Nickel, Cobalt</b> (ferromagnetische Stoffe), nicht Kupfer oder Aluminium.</li>
<li>Modell der <b>Elementarmagnete</b>: Im Eisen sind sie ungeordnet; beim Magnetisieren richten sie sich aus. Ein zerbrochener Magnet ergibt zwei vollständige Magnete.</li>
</ul>

<h3>Magnetfeld und Feldlinien</h3>
<svg class="fig" viewBox="0 0 320 160" role="img" aria-label="Feldlinien eines Stabmagneten">
  <path d="M195,80 C240,20 80,20 125,80" class="thin"/>
  <path d="M195,80 C280,0 40,0 125,80" class="thin"/>
  <path d="M195,80 C240,140 80,140 125,80" class="thin"/>
  <path d="M195,80 C280,160 40,160 125,80" class="thin"/>
  <path d="M195,80 L300,80 M125,80 L20,80" class="thin"/>
  <rect x="120" y="68" width="40" height="24" class="c3" style="fill:var(--bad-soft)"/><rect x="160" y="68" width="40" height="24" style="fill:var(--accent-soft);stroke:var(--fig-2)"/>
  <text x="140" y="85" text-anchor="middle">S</text><text x="180" y="85" text-anchor="middle">N</text>
  <path d="M255,77 L262,80 L255,83" class="thin"/><path d="M58,77 L65,80 L58,83" class="thin"/>
</svg>
<p>Feldlinien verlaufen außerhalb des Magneten <b>vom Nord- zum Südpol</b>. Je dichter sie liegen, desto stärker ist das Feld. Eine Kompassnadel richtet sich tangential zu den Feldlinien aus.</p>
<p>Die Erde ist ein großer Magnet: Ihr <b>magnetischer Südpol</b> liegt in der Nähe des geografischen Nordpols. Deshalb zeigt der Nordpol der Kompassnadel nach Norden.</p>

<h3>Elektromagnetismus</h3>
<p>Jeder stromdurchflossene Leiter ist von einem Magnetfeld umgeben (Ørsted, 1820). Feldlinien bilden konzentrische Kreise um den Leiter. Eine <b>Spule</b> erzeugt im Inneren ein nahezu homogenes Feld, ähnlich einem Stabmagneten. Ein <b>Eisenkern</b> verstärkt es stark (Elektromagnet).</p>
<p>Stärke des Spulenfelds (lange Spule): $B = \mu_0\,\dfrac{N\cdot I}{l}$ mit $\mu_0 = 1{,}257\cdot 10^{-6}\,\mathrm{\tfrac{V\,s}{A\,m}}$. Mehr Windungen oder mehr Strom → stärkeres Feld.</p>

<h3>Typische Fehler</h3>
<ul>
<li>„Magnete ziehen alle Metalle an.“ Nur ferromagnetische Stoffe wie Eisen, Nickel und Cobalt.</li>
<li>Den geografischen Nordpol für einen magnetischen Nordpol gehalten.</li>
<li>Feldlinien, die sich kreuzen oder irgendwo enden. Magnetische Feldlinien sind geschlossen.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Wechselwirkung zweier Pole`, b: T`Gleichnamige stoßen sich ab, ungleichnamige ziehen sich an` },
    { l: 1, f: T`Ferromagnetische Stoffe`, b: T`Eisen, Nickel, Cobalt` },
    { l: 1, f: T`Richtung der Feldlinien außen`, b: T`Vom Nord- zum Südpol` },
    { l: 1, f: T`Was passiert, wenn man einen Stabmagneten zerbricht?`, b: T`Es entstehen zwei vollständige Magnete mit je Nord- und Südpol` },
    { l: 2, f: T`Modell der Elementarmagnete`, b: T`Magnetisieren = Ausrichten kleiner Elementarmagnete; ungeordnet → unmagnetisch` },
    { l: 2, f: T`Ørsted-Versuch`, b: T`Stromdurchflossener Leiter lenkt eine Kompassnadel ab → Strom erzeugt Magnetfeld` },
    { l: 2, f: T`Wie lässt sich ein Elektromagnet verstärken?`, b: T`Mehr Windungen, größere Stromstärke, Eisenkern` },
    { l: 2, f: T`Lage des magnetischen Südpols der Erde`, b: T`In der Nähe des geografischen Nordpols` },
    { l: 3, f: T`Flussdichte im Inneren einer langen Spule`, b: T`$B = \mu_0\,\dfrac{N\, I}{l}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Welcher Gegenstand wird von einem Magneten angezogen?`,
      o: [
        [T`Ein Eisennagel`, true, T`Eisen ist ferromagnetisch.`],
        [T`Eine Kupfermünze`, false, T`Kupfer ist nicht ferromagnetisch.`],
        [T`Eine Aluminiumdose`, false, T`Aluminium wird nicht (merklich) angezogen.`],
        [T`Ein Goldring`, false, T`Gold ist nicht ferromagnetisch.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Zwei Nordpole ziehen sich an.`,
      a: false,
      e: T`Falsch: Gleichnamige Pole stoßen sich ab.`,
    },
    {
      l: 1,
      q: T`In welche Richtung zeigt der Nordpol einer Kompassnadel?`,
      o: [
        [T`Zum geografischen Norden, wo der magnetische Südpol der Erde liegt`, true, T`Ungleichnamige Pole ziehen sich an.`],
        [T`Zum magnetischen Nordpol der Erde`, false, T`Dann müssten sich gleichnamige Pole anziehen.`],
        [T`Immer zur nächsten Eisenstange`, false, T`Ohne störende Einflüsse richtet sie sich nach dem Erdmagnetfeld.`],
        [T`Zur Sonne`, false, T`Ein Kompass reagiert auf Magnetfelder, nicht auf Licht.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Wenn man einen Stabmagneten in der Mitte durchbricht, erhält man einen einzelnen Nordpol und einen einzelnen Südpol.`,
      a: false,
      e: T`Falsch: Jedes Stück hat wieder Nord- und Südpol. Einzelne Magnetpole gibt es nicht.`,
    },
    {
      l: 2,
      q: T`Was zeigt der Ørsted-Versuch?`,
      o: [
        [T`Ein elektrischer Strom erzeugt ein Magnetfeld`, true, T`Die Kompassnadel neben dem Leiter wird abgelenkt, sobald Strom fließt.`],
        [T`Ein Magnet erzeugt Strom`, false, T`Das ist Induktion (Faraday) und braucht eine Flussänderung.`],
        [T`Kupfer ist magnetisch`, false, T`Kupfer ist nicht ferromagnetisch; das Feld entsteht durch den Strom.`],
        [T`Die Erde hat ein Magnetfeld`, false, T`Das wusste man schon lange; Ørsted zeigte den Zusammenhang von Strom und Magnetismus.`],
      ],
    },
    {
      l: 2,
      q: T`Wie verlaufen die Feldlinien um einen geraden, stromdurchflossenen Leiter?`,
      o: [
        [T`In konzentrischen Kreisen um den Leiter`, true, T`Der Leiter liegt im Zentrum der Kreise; die Richtung ergibt sich aus der Stromrichtung (Rechte-Hand-Regel).`],
        [T`Parallel zum Leiter`, false, T`Dann würde eine Kompassnadel neben dem Leiter nicht abgelenkt.`],
        [T`Radial vom Leiter weg`, false, T`So verlaufen elektrische Feldlinien einer Ladung, nicht magnetische.`],
        [T`Es gibt kein Feld`, false, T`Jeder Strom erzeugt ein Magnetfeld.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Das Magnetfeld im Inneren einer langen Spule ist nahezu homogen.`,
      a: true,
      e: T`Richtig: Die Feldlinien verlaufen dort parallel und gleich dicht.`,
    },
    {
      l: 2,
      q: T`Ein Eisenstück wird magnetisiert. Was passiert nach dem Modell der Elementarmagnete?`,
      o: [
        [T`Die Elementarmagnete richten sich gleich aus`, true, T`Ihre Felder addieren sich zu einem merklichen Gesamtfeld.`],
        [T`Es entstehen neue Elementarmagnete`, false, T`Sie sind schon vorhanden, nur ungeordnet.`],
        [T`Das Eisen nimmt Ladung auf`, false, T`Magnetisieren hat nichts mit elektrischer Ladung zu tun.`],
        [T`Die Elementarmagnete werden zerstört`, false, T`Zerstört (ungeordnet) werden sie beim Entmagnetisieren, z. B. durch Erhitzen oder Schläge.`],
      ],
    },
    {
      l: 3,
      q: T`Bei einer Spule werden Windungszahl und Länge verdoppelt, die Stromstärke bleibt gleich. Was passiert mit $B$?`,
      o: [
        [T`Bleibt gleich`, true, T`$B \sim N/l$: Faktor $2/2 = 1$.`],
        [T`Verdoppelt sich`, false, T`Nur die Windungszahl betrachtet.`],
        [T`Halbiert sich`, false, T`Nur die Länge betrachtet.`],
        [T`Vervierfacht sich`, false, T`Die größere Länge schwächt das Feld wieder ab.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Magnetische Feldlinien sind immer geschlossene Linien.`,
      a: true,
      e: T`Richtig: Sie laufen außen von N nach S und innen weiter von S nach N; es gibt keine magnetischen „Ladungen“, an denen sie enden könnten.`,
    },
  ],
};
