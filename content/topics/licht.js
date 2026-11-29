const T = String.raw;

export default {
  id: 'licht',
  title: 'Lichtausbreitung, Schatten und Reflexion',
  short: 'Licht & Reflexion',
  area: 'owa',
  grade: '5/6',
  summary: 'Lichtquellen, geradlinige Ausbreitung, Kern- und Halbschatten, Finsternisse, Reflexionsgesetz, Spiegelbild',
  explain: T`
<h3>Licht breitet sich geradlinig aus</h3>
<p><b>Lichtquellen</b> (Sonne, Lampe, Kerze) senden selbst Licht aus; <b>beleuchtete Körper</b> (Mond, Buch) streuen es nur zurück. Wir sehen einen Gegenstand, wenn Licht von ihm in unser Auge fällt. Im Modell <b>Lichtstrahl</b> zeichnet man die Ausbreitung als gerade Linie. Lichtgeschwindigkeit im Vakuum: $c \approx 3{,}0\cdot 10^8\,\mathrm{\tfrac{m}{s}} = 300\,000\,\mathrm{\tfrac{km}{s}}$.</p>

<h3>Schatten</h3>
<svg class="fig" viewBox="0 0 340 160" role="img" aria-label="Kernschatten und Halbschatten bei zwei Lichtquellen">
  <circle cx="20" cy="60" r="6" class="fill2"/><circle cx="20" cy="100" r="6" class="fill2"/>
  <rect x="150" y="65" width="10" height="30" class="solid"/>
  <path d="M20,60 L330,24 M20,60 L330,150 M20,100 L330,10 M20,100 L330,136" class="dash"/>
  <rect x="320" y="10" width="10" height="140" class="soft"/>
  <text x="260" y="85" class="small">Kernschatten</text>
  <text x="240" y="40" class="small">Halbschatten</text><text x="240" y="135" class="small">Halbschatten</text>
</svg>
<p>Hinter einem lichtundurchlässigen Körper entsteht ein Schatten. Bei einer punktförmigen Lichtquelle ist er scharf. Bei zwei Lichtquellen (oder einer ausgedehnten) entstehen <b>Kernschatten</b> (gar kein Licht) und <b>Halbschatten</b> (Licht nur von einem Teil der Quelle). Schattengröße mit dem Strahlensatz: $\dfrac{S}{G} = \dfrac{b}{g}$.</p>
<p>Mondfinsternis: Der Mond liegt im Erdschatten (Vollmond). Sonnenfinsternis: Der Mondschatten fällt auf die Erde (Neumond).</p>

<h3>Reflexion</h3>
<p><b>Reflexionsgesetz:</b> Einfallswinkel = Reflexionswinkel, $\alpha = \alpha'$. Beide Winkel werden zum <b>Einfallslot</b> (Senkrechte auf der Spiegelfläche) gemessen. Einfallender Strahl, Lot und reflektierter Strahl liegen in einer Ebene.</p>
<p>Am ebenen Spiegel entsteht ein <b>virtuelles</b> Bild: gleich groß, seitenrichtig (oben/unten bleibt), so weit hinter dem Spiegel wie der Gegenstand davor. An rauen Flächen gibt es diffuse Reflexion (Streuung).</p>

<h3>Typische Fehler</h3>
<ul>
<li>Winkel zur Spiegelfläche statt zum Lot gemessen.</li>
<li>„Sehstrahlen“ gehen vom Auge aus. Falsch: Licht fällt <i>ins</i> Auge.</li>
<li>Mondphasen mit dem Erdschatten erklärt. Phasen entstehen durch die Lage zur Sonne, Finsternisse durch den Schatten.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Lichtquelle vs. beleuchteter Körper`, b: T`Lichtquelle sendet selbst Licht aus (Sonne); beleuchteter Körper streut fremdes Licht (Mond)` },
    { l: 1, f: T`Reflexionsgesetz`, b: T`Einfallswinkel = Reflexionswinkel ($\alpha = \alpha'$), gemessen zum Lot` },
    { l: 1, f: T`Lichtgeschwindigkeit im Vakuum`, b: T`$c \approx 3{,}0\cdot 10^8\,\mathrm{\tfrac{m}{s}}$` },
    { l: 1, f: T`Kernschatten`, b: T`Bereich, in den von keiner Lichtquelle Licht gelangt` },
    { l: 2, f: T`Halbschatten`, b: T`Bereich, in den nur von einem Teil der Lichtquelle(n) Licht gelangt` },
    { l: 2, f: T`Bild am ebenen Spiegel`, b: T`Virtuell, gleich groß, so weit hinter dem Spiegel wie der Gegenstand davor` },
    { l: 2, f: T`Mondfinsternis`, b: T`Erde steht zwischen Sonne und Mond; Mond im Erdschatten (nur bei Vollmond)` },
    { l: 3, f: T`Schattengröße (Strahlensatz)`, b: T`$\dfrac{S}{G} = \dfrac{b}{g}$ ($g$: Abstand Quelle–Gegenstand, $b$: Abstand Quelle–Schirm)` },
  ],
  questions: [
    {
      l: 1,
      q: T`Welcher Körper ist eine Lichtquelle?`,
      o: [
        [T`Eine brennende Kerze`, true, T`Sie erzeugt selbst Licht.`],
        [T`Der Mond`, false, T`Der Mond wird von der Sonne beleuchtet.`],
        [T`Ein Spiegel`, false, T`Er reflektiert nur fremdes Licht.`],
        [T`Ein weißes Blatt Papier`, false, T`Es streut einfallendes Licht.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Wir sehen Gegenstände, weil von unseren Augen Sehstrahlen ausgehen.`,
      a: false,
      e: T`Falsch: Licht muss vom Gegenstand (selbst leuchtend oder gestreut) in unser Auge gelangen.`,
    },
    {
      l: 1,
      q: T`Ein Lichtstrahl trifft unter $35^\circ$ zum Lot auf einen Spiegel. Wie groß ist der Reflexionswinkel?`,
      o: [
        [T`$35^\circ$`, true, T`Einfallswinkel = Reflexionswinkel.`],
        [T`$55^\circ$`, false, T`Das ist der Winkel zur Spiegelfläche.`],
        [T`$70^\circ$`, false, T`Das ist der Winkel zwischen einfallendem und reflektiertem Strahl.`],
        [T`$145^\circ$`, false, T`Ergibt keinen Sinn für einen Reflexionswinkel.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Bei einer Sonnenfinsternis steht der Mond zwischen Sonne und Erde.`,
      a: true,
      e: T`Richtig: Der Mondschatten fällt auf die Erde. Das geht nur bei Neumond.`,
    },
    {
      l: 2,
      q: T`Wie entsteht ein Halbschatten?`,
      o: [
        [T`Ein Ort erhält Licht nur von einer von zwei Lichtquellen bzw. von einem Teil einer ausgedehnten Quelle`, true, T`Er ist nur teilweise abgeschattet.`],
        [T`Das Licht wird zur Hälfte vom Gegenstand durchgelassen`, false, T`Bei undurchsichtigen Gegenständen wird kein Licht durchgelassen.`],
        [T`Der Gegenstand ist halb so groß wie sein Schatten`, false, T`Die Größe hat nichts mit Kern- oder Halbschatten zu tun.`],
        [T`Durch Reflexion am Boden`, false, T`Halbschatten entstehen durch mehrere Lichtquellen bzw. ausgedehnte Quellen.`],
      ],
    },
    {
      l: 2,
      q: T`Du stehst $1{,}5\,\mathrm{m}$ vor einem ebenen Spiegel. Wie weit ist dein Spiegelbild von dir entfernt?`,
      o: [
        [T`$3\,\mathrm{m}$`, true, T`Das Bild liegt $1{,}5\,\mathrm{m}$ hinter dem Spiegel, also $3\,\mathrm{m}$ von dir.`],
        [T`$1{,}5\,\mathrm{m}$`, false, T`Das ist der Abstand Bild–Spiegel.`],
        [T`$0{,}75\,\mathrm{m}$`, false, T`Das Bild liegt nicht vor dem Spiegel.`],
        [T`Das Bild liegt auf dem Spiegel`, false, T`Ein Spiegelbild erscheint hinter dem Spiegel.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Die Mondphasen entstehen dadurch, dass der Erdschatten auf den Mond fällt.`,
      a: false,
      e: T`Falsch: Wir sehen je nach Stellung von Sonne, Erde und Mond einen unterschiedlich großen Teil der beleuchteten Mondhälfte. Der Erdschatten fällt nur bei einer Mondfinsternis auf den Mond.`,
    },
    {
      l: 2,
      q: T`Wie lange braucht Licht ungefähr von der Sonne zur Erde ($1{,}5\cdot 10^{11}\,\mathrm{m}$)?`,
      o: [
        [T`ca. $8\,\mathrm{min}$`, true, T`$t = s/c = 1{,}5\cdot10^{11}/3\cdot10^8\,\mathrm{s} = 500\,\mathrm{s} \approx 8{,}3\,\mathrm{min}$.`],
        [T`ca. $1\,\mathrm{s}$`, false, T`Etwa so lange braucht Licht zum Mond.`],
        [T`ca. $8\,\mathrm{h}$`, false, T`Faktor 60 zu groß.`],
        [T`Es kommt sofort an`, false, T`Licht ist schnell, aber nicht unendlich schnell.`],
      ],
    },
    {
      l: 3,
      q: T`Eine punktförmige Lampe ist $1\,\mathrm{m}$ von einer $20\,\mathrm{cm}$ hohen Figur entfernt, die Wand $4\,\mathrm{m}$ von der Lampe. Wie hoch ist der Schatten?`,
      o: [
        [T`$80\,\mathrm{cm}$`, true, T`$S = G\cdot b/g = 20\,\mathrm{cm}\cdot 4/1$.`],
        [T`$5\,\mathrm{cm}$`, false, T`Verhältnis umgedreht.`],
        [T`$60\,\mathrm{cm}$`, false, T`Mit dem Abstand Figur–Wand (3 m) statt Lampe–Wand gerechnet.`],
        [T`$20\,\mathrm{cm}$`, false, T`Bei punktförmiger Quelle wird der Schatten mit zunehmender Entfernung größer.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Um sich ganz in einem ebenen Spiegel zu sehen, braucht man einen Spiegel, der halb so hoch ist wie man selbst.`,
      a: true,
      e: T`Richtig: Die Strahlen von Kopf und Füßen zum Auge treffen den Spiegel jeweils auf halber Höhe zwischen Auge und Kopf bzw. Fuß (unabhängig vom Abstand).`,
    },
  ],
};
