const T = String.raw;

export default {
  id: 'brechung',
  title: 'Brechung und Totalreflexion',
  short: 'Brechung',
  area: 'owa',
  grade: '7/8',
  summary: 'Brechung an Grenzflächen, Brechungsgesetz, Brechzahl, Totalreflexion, Lichtleiter',
  explain: T`
<h3>Brechung</h3>
<p>Trifft Licht schräg auf die Grenzfläche zweier Stoffe, ändert es seine Richtung. Ursache: Die Lichtgeschwindigkeit ist in verschiedenen Stoffen verschieden ($c_\text{Stoff} = c/n$).</p>
<ul>
<li>Übergang ins <b>optisch dichtere</b> Medium (Luft → Wasser/Glas): Brechung <b>zum Lot hin</b> ($\beta < \alpha$).</li>
<li>Übergang ins optisch dünnere Medium: Brechung <b>vom Lot weg</b>.</li>
<li>Senkrechter Einfall ($\alpha = 0^\circ$): keine Richtungsänderung.</li>
</ul>
<svg class="fig" viewBox="0 0 300 180" role="img" aria-label="Brechung eines Lichtstrahls beim Übergang von Luft in Wasser zum Lot hin">
  <rect x="20" y="90" width="260" height="85" class="area"/>
  <line x1="20" y1="90" x2="280" y2="90" class="thin"/>
  <line x1="150" y1="10" x2="150" y2="175" class="dash"/>
  <path d="M70,20 L150,90" class="curve"/><path d="M150,90 L192,170" class="curve"/>
  <text x="30" y="40" class="small">Luft (n = 1,00)</text><text x="30" y="160" class="small">Wasser (n = 1,33)</text>
  <text x="128" y="62" class="lbl">α</text><text x="158" y="125" class="lbl">β</text>
  <text x="154" y="22" class="small">Lot</text>
</svg>

<h3>Brechungsgesetz (Snellius)</h3>
$$n_1\cdot\sin\alpha = n_2\cdot\sin\beta$$
<p>Brechzahlen: Luft $\approx 1{,}00$, Wasser $1{,}33$, Glas $\approx 1{,}5$, Diamant $2{,}42$.</p>

<h3>Totalreflexion</h3>
<p>Beim Übergang ins optisch dünnere Medium wird der Brechungswinkel größer als der Einfallswinkel. Ab dem <b>Grenzwinkel</b> $\alpha_G$ wird das Licht vollständig reflektiert:</p>
$$\sin\alpha_G = \frac{n_2}{n_1} \quad\text{(Glas → Luft: } \sin\alpha_G = 1/n\text{)}$$
<p>Anwendungen: Glasfaserkabel (Lichtleiter), Umlenkprismen, Funkeln von Diamanten, Luftspiegelungen.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Winkel zur Grenzfläche statt zum Lot gemessen.</li>
<li>„Zum Lot hin“ und „vom Lot weg“ vertauscht.</li>
<li>Totalreflexion beim Übergang Luft → Glas erwartet. Sie gibt es nur beim Übergang ins optisch <i>dünnere</i> Medium.</li>
<li>Taschenrechner im Bogenmaß (RAD) statt im Gradmaß (DEG).</li>
</ul>`,
  cards: [
    { l: 1, f: T`Luft → Glas: Brechung …`, b: T`… zum Lot hin (ins optisch dichtere Medium)` },
    { l: 1, f: T`Glas → Luft: Brechung …`, b: T`… vom Lot weg` },
    { l: 1, f: T`Senkrechter Lichteinfall`, b: T`Keine Richtungsänderung` },
    { l: 2, f: T`Brechungsgesetz`, b: T`$n_1\sin\alpha = n_2\sin\beta$` },
    { l: 2, f: T`Brechzahl von Wasser / Glas`, b: T`$1{,}33$ / ca. $1{,}5$` },
    { l: 2, f: T`Bedingungen für Totalreflexion`, b: T`Übergang ins optisch dünnere Medium und Einfallswinkel ≥ Grenzwinkel` },
    { l: 2, f: T`Lichtgeschwindigkeit in einem Stoff`, b: T`$c_\text{Stoff} = \dfrac{c}{n}$` },
    { l: 3, f: T`Grenzwinkel der Totalreflexion (Stoff → Luft)`, b: T`$\sin\alpha_G = \dfrac{1}{n}$` },
    { l: 3, f: T`Funktionsprinzip eines Lichtleiters`, b: T`Licht wird an der Faserwand immer wieder totalreflektiert` },
  ],
  questions: [
    {
      l: 1,
      q: T`Ein Lichtstrahl fällt schräg aus Luft in Wasser. Wie wird er gebrochen?`,
      o: [
        [T`Zum Lot hin`, true, T`Wasser ist optisch dichter als Luft.`],
        [T`Vom Lot weg`, false, T`Das passiert beim Übergang Wasser → Luft.`],
        [T`Gar nicht`, false, T`Bei schrägem Einfall ändert sich die Richtung.`],
        [T`Er wird vollständig reflektiert`, false, T`Totalreflexion gibt es nur ins optisch dünnere Medium.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Stab, der schräg ins Wasser taucht, scheint an der Wasseroberfläche geknickt zu sein.`,
      a: true,
      e: T`Richtig: Das Licht vom Unterwasserteil wird beim Austritt vom Lot weg gebrochen; wir verlängern die Strahlen geradlinig zurück.`,
    },
    {
      l: 1,
      q: T`Was passiert bei senkrechtem Lichteinfall auf eine Glasplatte?`,
      o: [
        [T`Das Licht geht ohne Richtungsänderung hindurch`, true, T`$\alpha = 0^\circ \Rightarrow \beta = 0^\circ$.`],
        [T`Es wird zum Lot hin gebrochen`, false, T`Es liegt ja schon auf dem Lot.`],
        [T`Es wird totalreflektiert`, false, T`Dafür bräuchte es einen großen Einfallswinkel und den Übergang ins dünnere Medium.`],
        [T`Es wird um $90^\circ$ abgelenkt`, false, T`Dafür gibt es keinen Grund.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Totalreflexion kann beim Übergang von Luft in Glas auftreten.`,
      a: false,
      e: T`Falsch: Nur beim Übergang ins optisch dünnere Medium (z. B. Glas → Luft).`,
    },
    {
      l: 2,
      q: T`Warum wird Licht beim Übergang in Glas gebrochen?`,
      o: [
        [T`Weil es sich im Glas langsamer ausbreitet`, true, T`Die Geschwindigkeitsänderung an der Grenzfläche führt zur Richtungsänderung.`],
        [T`Weil Glas das Licht anzieht`, false, T`Es gibt keine Anziehung; die Ursache ist die geringere Ausbreitungsgeschwindigkeit.`],
        [T`Weil das Licht im Glas schneller wird`, false, T`Im Glas ist Licht langsamer ($c/n$).`],
        [T`Weil die Glasoberfläche rau ist`, false, T`Auch an glatten Flächen wird gebrochen.`],
      ],
    },
    {
      l: 2,
      q: T`Licht fällt unter $\alpha = 30^\circ$ aus Luft auf Glas ($n = 1{,}5$). Wie groß ist $\beta$?`,
      o: [
        [T`ca. $19{,}5^\circ$`, true, T`$\sin\beta = \sin 30^\circ/1{,}5 = 0{,}333 \Rightarrow \beta \approx 19{,}5^\circ$.`],
        [T`$20^\circ$ genau, weil $30/1{,}5 = 20$`, false, T`Das Brechungsgesetz gilt für die Sinuswerte, nicht für die Winkel selbst (die Abweichung ist hier nur klein).`],
        [T`ca. $48{,}6^\circ$`, false, T`$n$ auf die falsche Seite gestellt: Das wäre Brechung vom Lot weg.`],
        [T`$30^\circ$`, false, T`Dann gäbe es keine Brechung.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`In Wasser ($n = 1{,}33$) breitet sich Licht mit etwa $225\,000\,\mathrm{km/s}$ aus.`,
      a: true,
      e: T`Richtig: $300\,000/1{,}33 \approx 225\,600\,\mathrm{km/s}$.`,
    },
    {
      l: 2,
      q: T`Wofür wird Totalreflexion genutzt?`,
      o: [
        [T`Glasfaserkabel für Internetdaten`, true, T`Das Licht bleibt durch fortlaufende Totalreflexion in der Faser.`],
        [T`Brillengläser`, false, T`Brillen nutzen die Brechung an Linsen.`],
        [T`Lochkamera`, false, T`Die Lochkamera nutzt die geradlinige Ausbreitung.`],
        [T`Ebener Badezimmerspiegel`, false, T`Der reflektiert an einer Metallschicht, nicht durch Totalreflexion.`],
      ],
    },
    {
      l: 3,
      q: T`Wie groß ist der Grenzwinkel der Totalreflexion für Glas ($n = 1{,}5$) gegen Luft?`,
      o: [
        [T`ca. $41{,}8^\circ$`, true, T`$\sin\alpha_G = 1/1{,}5 = 0{,}667$.`],
        [T`ca. $48{,}2^\circ$`, false, T`Das ist $90^\circ - 41{,}8^\circ$.`],
        [T`ca. $33{,}7^\circ$`, false, T`Mit $\tan$ statt $\sin$ gerechnet.`],
        [T`$90^\circ$`, false, T`Bei $90^\circ$ läuft der gebrochene Strahl entlang der Grenzfläche. Gefragt ist der Einfallswinkel, bei dem das passiert.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Diamant funkelt stark, weil sein Grenzwinkel wegen der großen Brechzahl besonders klein ist.`,
      a: true,
      e: T`Richtig: $n = 2{,}42 \Rightarrow \alpha_G \approx 24{,}4^\circ$. Viel Licht wird im Inneren totalreflektiert und tritt an den Facetten gebündelt aus.`,
    },
  ],
};
