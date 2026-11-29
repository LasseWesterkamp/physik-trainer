const T = String.raw;

export default {
  id: 'linsen',
  title: 'Linsen, Bildentstehung und Auge',
  short: 'Linsen',
  area: 'owa',
  grade: '7/8',
  summary: 'Sammel- und Zerstreuungslinsen, Brennweite, Bildkonstruktion, Linsengleichung, Auge und Brille',
  explain: T`
<h3>Sammel- und Zerstreuungslinse</h3>
<p>Eine <b>Sammellinse</b> (in der Mitte dicker) bricht parallel einfallendes Licht so, dass es sich im <b>Brennpunkt</b> $F$ trifft. Der Abstand Linsenmitte–Brennpunkt ist die <b>Brennweite</b> $f$. Eine <b>Zerstreuungslinse</b> (in der Mitte dünner) lässt paralleles Licht auseinanderlaufen. Brechkraft: $D = \dfrac{1}{f}$ in Dioptrien ($1\,\mathrm{dpt} = 1\,\mathrm{m^{-1}}$).</p>

<h3>Bildkonstruktion mit drei ausgezeichneten Strahlen</h3>
<svg class="fig" viewBox="0 0 360 180" role="img" aria-label="Bildkonstruktion an einer Sammellinse mit Parallel-, Mittelpunkt- und Brennpunktstrahl">
  <line x1="10" y1="100" x2="350" y2="100" class="thin"/>
  <path d="M180,20 Q195,100 180,180 Q165,100 180,20 Z" class="soft"/>
  <circle cx="120" cy="100" r="3" class="solid"/><text x="115" y="117" class="small">F</text>
  <circle cx="240" cy="100" r="3" class="solid"/><text x="236" y="117" class="small">F'</text>
  <path d="M70,100 L70,55" class="curve"/><path d="M64,62 L70,52 L76,62" class="curve"/><text x="56" y="50" class="lbl">G</text>
  <path d="M70,55 L180,55 L330,167.5" class="thin" style="stroke:var(--fig-2)"/>
  <path d="M70,55 L330,161.4" class="thin" style="stroke:var(--ok)"/>
  <path d="M70,55 L180,154 L330,154" class="thin" style="stroke:var(--bad)"/>
  <path d="M312,100 L312,151" class="c3"/><path d="M306,144 L312,154 L318,144" class="c3"/><text x="318" y="125" class="lbl">B</text>
  <text x="70" y="130" text-anchor="middle" class="small">g</text><text x="245" y="80" class="small">b</text>
</svg>
<ul>
<li><b>Parallelstrahl</b> → wird zum Brennpunktstrahl</li>
<li><b>Mittelpunktstrahl</b> → geht ungebrochen durch die Linsenmitte</li>
<li><b>Brennpunktstrahl</b> → wird zum Parallelstrahl</li>
</ul>
<p>Für $g > 2f$: Bild reell, umgekehrt, verkleinert (Fotoapparat, Auge). Für $f < g < 2f$: reell, umgekehrt, vergrößert (Projektor). Für $g < f$: virtuell, aufrecht, vergrößert (Lupe).</p>

<h3>Linsengleichung und Abbildungsmaßstab</h3>
$$\frac{1}{f} = \frac{1}{g} + \frac{1}{b} \qquad \frac{B}{G} = \frac{b}{g}$$

<h3>Das Auge</h3>
<p>Hornhaut und Augenlinse bilden ein reelles, umgekehrtes Bild auf der Netzhaut. Zum Scharfstellen (Akkommodation) ändert der Ziliarmuskel die Linsenwölbung. <b>Kurzsichtig</b>: Bild entsteht vor der Netzhaut → Zerstreuungslinse. <b>Weitsichtig</b>: Bild hinter der Netzhaut → Sammellinse.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Bei $1/f = 1/g + 1/b$ am Ende den Kehrwert vergessen.</li>
<li>Kurz- und Weitsichtigkeit bei der Brillenwahl vertauscht.</li>
<li>Gedacht, das halbe Abdecken einer Linse halbiere das Bild. Das Bild bleibt vollständig, wird nur dunkler.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Brennpunkt einer Sammellinse`, b: T`Punkt, in dem sich parallel zur optischen Achse einfallende Strahlen treffen` },
    { l: 1, f: T`Brechkraft`, b: T`$D = \dfrac1f$, Einheit Dioptrie ($\mathrm{dpt} = \mathrm{m^{-1}}$)` },
    { l: 1, f: T`Mittelpunktstrahl`, b: T`Geht ungebrochen durch die Linsenmitte` },
    { l: 2, f: T`Linsengleichung`, b: T`$\dfrac1f = \dfrac1g + \dfrac1b$` },
    { l: 2, f: T`Abbildungsmaßstab`, b: T`$\dfrac{B}{G} = \dfrac{b}{g}$` },
    { l: 2, f: T`Bild bei $g > 2f$`, b: T`Reell, umgekehrt, verkleinert, $f < b < 2f$` },
    { l: 2, f: T`Lupe`, b: T`Gegenstand innerhalb der Brennweite ($g < f$): virtuelles, aufrechtes, vergrößertes Bild` },
    { l: 2, f: T`Kurzsichtigkeit: Ursache und Korrektur`, b: T`Bild vor der Netzhaut; Zerstreuungslinse` },
    { l: 3, f: T`Akkommodation`, b: T`Anpassung der Brennweite der Augenlinse durch den Ziliarmuskel (Nahsicht: stärker gewölbt)` },
  ],
  questions: [
    {
      l: 1,
      q: T`Wie verläuft ein Parallelstrahl nach einer Sammellinse?`,
      o: [
        [T`Durch den Brennpunkt auf der anderen Seite`, true, T`So ist der Brennpunkt definiert.`],
        [T`Ungebrochen weiter`, false, T`Das gilt für den Mittelpunktstrahl.`],
        [T`Parallel zur Achse weiter`, false, T`Das gilt für den Brennpunktstrahl nach der Linse.`],
        [T`Er wird zurückreflektiert`, false, T`Eine Linse bricht das Licht, sie spiegelt es nicht.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Eine Linse mit der Brennweite $50\,\mathrm{cm}$ hat die Brechkraft $2\,\mathrm{dpt}$.`,
      a: true,
      e: T`Richtig: $D = 1/0{,}5\,\mathrm{m} = 2\,\mathrm{dpt}$.`,
    },
    {
      l: 1,
      q: T`Welche Linse braucht ein Kurzsichtiger?`,
      o: [
        [T`Eine Zerstreuungslinse`, true, T`Sein Auge bricht zu stark; das Bild liegt vor der Netzhaut.`],
        [T`Eine Sammellinse`, false, T`Die braucht ein Weitsichtiger.`],
        [T`Eine Glasplatte`, false, T`Eine planparallele Platte ändert die Brechkraft nicht.`],
        [T`Gar keine, er sieht in der Nähe ja scharf`, false, T`Für die Ferne braucht er eine Korrektur.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Die Lupe erzeugt ein reelles Bild, das man auf einem Schirm auffangen kann.`,
      a: false,
      e: T`Falsch: Bei $g < f$ entsteht ein virtuelles Bild; es lässt sich nicht auffangen.`,
    },
    {
      l: 2,
      q: T`Ein Gegenstand steht $30\,\mathrm{cm}$ vor einer Sammellinse mit $f = 10\,\mathrm{cm}$. Wo entsteht das Bild?`,
      o: [
        [T`$15\,\mathrm{cm}$ hinter der Linse`, true, T`$1/b = 1/10 - 1/30 = 2/30 \Rightarrow b = 15\,\mathrm{cm}$.`],
        [T`$7{,}5\,\mathrm{cm}$ hinter der Linse`, false, T`$1/f + 1/g$ statt $1/f - 1/g$ gerechnet.`],
        [T`$20\,\mathrm{cm}$ hinter der Linse`, false, T`$g - f$ ist nicht die Bildweite.`],
        [T`$0{,}067\,\mathrm{cm}$ hinter der Linse`, false, T`Kehrwert vergessen: $1/b = 0{,}067\,\mathrm{cm^{-1}}$.`],
      ],
    },
    {
      l: 2,
      q: T`Welche Eigenschaften hat das Bild eines Diaprojektors (Dia zwischen $f$ und $2f$)?`,
      o: [
        [T`Reell, umgekehrt, vergrößert`, true, T`Deshalb steckt man Dias kopfüber in den Projektor.`],
        [T`Virtuell, aufrecht, vergrößert`, false, T`Das wäre eine Lupe ($g < f$).`],
        [T`Reell, umgekehrt, verkleinert`, false, T`Das wäre für $g > 2f$ (Fotoapparat).`],
        [T`Reell, aufrecht, gleich groß`, false, T`Reelle Bilder einer einzelnen Sammellinse stehen immer auf dem Kopf.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Deckt man die obere Hälfte einer Linse ab, fehlt im Bild die obere Hälfte des Gegenstands.`,
      a: false,
      e: T`Falsch: Von jedem Gegenstandspunkt gehen Strahlen durch alle Teile der Linse. Das Bild bleibt vollständig, wird aber lichtschwächer.`,
    },
    {
      l: 2,
      q: T`Wie stellt das Auge auf nahe Gegenstände scharf?`,
      o: [
        [T`Die Augenlinse wird stärker gewölbt (kleinere Brennweite)`, true, T`So kann bei größerem $b$-Bedarf trotz konstantem Abstand zur Netzhaut scharf abgebildet werden.`],
        [T`Der Augapfel wird länger`, false, T`Die Länge des Augapfels ändert sich nicht.`],
        [T`Die Pupille wird größer`, false, T`Die Pupille regelt die Helligkeit, nicht die Schärfe.`],
        [T`Die Linse wird flacher`, false, T`Flacher heißt größere Brennweite, also Fernsicht.`],
      ],
    },
    {
      l: 3,
      q: T`Ein $2\,\mathrm{cm}$ hohes Objekt steht $15\,\mathrm{cm}$ vor einer Linse mit $f = 10\,\mathrm{cm}$. Wie groß ist das Bild?`,
      o: [
        [T`$4\,\mathrm{cm}$`, true, T`$b = 30\,\mathrm{cm}$, $B = G\cdot b/g = 2\cdot 30/15$.`],
        [T`$1\,\mathrm{cm}$`, false, T`Verhältnis umgedreht ($g/b$).`],
        [T`$2\,\mathrm{cm}$`, false, T`Bei $g = 1{,}5f$ ist das Bild vergrößert.`],
        [T`$6\,\mathrm{cm}$`, false, T`Mit $b = 45\,\mathrm{cm}$ gerechnet.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Steht ein Gegenstand genau im Brennpunkt einer Sammellinse, entsteht kein (reelles) Bild.`,
      a: true,
      e: T`Richtig: Die Strahlen verlassen die Linse parallel; $1/b = 1/f - 1/f = 0$, also $b \to \infty$.`,
    },
  ],
};
