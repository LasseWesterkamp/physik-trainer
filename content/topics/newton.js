const T = String.raw;

export default {
  id: 'newton',
  title: 'Newtonsche Gesetze, Reibung und schiefe Ebene',
  short: 'Dynamik',
  area: 'k11',
  grade: '11',
  summary: 'Trägheitsprinzip, Grundgleichung F = m·a, Wechselwirkungsprinzip, Kraftzerlegung, Reibung, schiefe Ebene',
  explain: T`
<h3>Die drei Newtonschen Gesetze</h3>
<ol>
<li><b>Trägheitsprinzip:</b> Ein Körper bleibt in Ruhe oder in gleichförmiger geradliniger Bewegung, solange keine resultierende Kraft auf ihn wirkt.</li>
<li><b>Grundgleichung der Mechanik:</b> $F_\text{res} = m\cdot a$. Die resultierende Kraft bewirkt eine Beschleunigung in ihre Richtung.</li>
<li><b>Wechselwirkungsprinzip (actio = reactio):</b> Übt Körper A auf B die Kraft $\vec F$ aus, so übt B auf A die Kraft $-\vec F$ aus. Die beiden Kräfte wirken auf <i>verschiedene</i> Körper.</li>
</ol>

<h3>Kräfte addieren und zerlegen</h3>
<p>Kräfte sind Vektoren: Addition mit dem Kräfteparallelogramm. Stehen zwei Kräfte senkrecht: $F_\text{res} = \sqrt{F_1^2 + F_2^2}$.</p>

<h3>Schiefe Ebene</h3>
<svg class="fig" viewBox="0 0 320 190" role="img" aria-label="Kraftzerlegung auf der schiefen Ebene in Hangabtriebskraft und Normalkraft">
  <path d="M20,170 L300,170 L300,40 Z" class="soft"/>
  <text x="60" y="163" class="lbl">α</text>
  <g transform="rotate(-24.9 180 95.7)">
    <rect x="160" y="73.7" width="40" height="22" class="fill2" style="opacity:.55"/>
  </g>
  <circle cx="184.6" cy="85.7" r="2.5" class="solid"/>
  <path d="M184.6,85.7 L184.6,150" class="c3"/><path d="M178.6,142 L184.6,152 L190.6,142" class="c3"/><text x="190" y="152" class="lbl">F<tspan baseline-shift="sub" font-size="9">G</tspan></text>
  <path d="M184.6,85.7 L160.1,97.1" class="c2"/><path d="M167,90 L158.5,97.8 L170,99" class="c2"/><text x="132" y="96" class="lbl">F<tspan baseline-shift="sub" font-size="9">H</tspan></text>
  <path d="M184.6,85.7 L209.1,138.6" class="curve"/><path d="M201.6,133 L210,140.5 L212.5,129" class="curve"/><text x="216" y="138" class="lbl">F<tspan baseline-shift="sub" font-size="9">N</tspan></text>
  <path d="M160.1,97.1 L184.6,150 M209.1,138.6 L184.6,150" class="dash"/>
</svg>
$$F_H = F_G\cdot\sin\alpha \qquad F_N = F_G\cdot\cos\alpha$$
<p>Hangabtriebskraft $F_H$ parallel zur Ebene, Normalkraft $F_N$ senkrecht auf die Ebene.</p>

<h3>Reibung</h3>
$$F_R = \mu\cdot F_N$$
<p>Haftreibung ($\mu_H$) ist größer als Gleitreibung ($\mu_G$) und diese größer als Rollreibung. Auf der schiefen Ebene beginnt ein Körper zu rutschen, wenn $\tan\alpha > \mu_H$. Beschleunigung beim Rutschen: $a = g(\sin\alpha - \mu_G\cos\alpha)$.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Actio und reactio als Kräftegleichgewicht gedeutet. Sie wirken auf verschiedene Körper und heben sich nicht auf!</li>
<li>Normalkraft auf der schiefen Ebene gleich $F_G$ gesetzt.</li>
<li>Sinus und Kosinus bei der Zerlegung vertauscht. Kontrolle: Bei $\alpha = 0$ muss $F_H = 0$ sein.</li>
<li>Für $F = ma$ eine einzelne Kraft statt der <i>resultierenden</i> Kraft eingesetzt.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Trägheitsprinzip (1. Newtonsches Gesetz)`, b: T`Ohne resultierende Kraft bleibt ein Körper in Ruhe oder bewegt sich gleichförmig geradlinig` },
    { l: 1, f: T`Grundgleichung der Mechanik`, b: T`$F_\text{res} = m\cdot a$` },
    { l: 1, f: T`Wechselwirkungsprinzip`, b: T`Kraft und Gegenkraft sind gleich groß, entgegengesetzt und wirken auf verschiedene Körper` },
    { l: 2, f: T`Hangabtriebskraft`, b: T`$F_H = m g\sin\alpha$` },
    { l: 2, f: T`Normalkraft auf der schiefen Ebene`, b: T`$F_N = m g\cos\alpha$` },
    { l: 2, f: T`Reibungskraft`, b: T`$F_R = \mu\cdot F_N$` },
    { l: 2, f: T`Resultierende zweier senkrechter Kräfte`, b: T`$F = \sqrt{F_1^2 + F_2^2}$` },
    { l: 3, f: T`Beschleunigung auf der schiefen Ebene mit Gleitreibung`, b: T`$a = g(\sin\alpha - \mu_G\cos\alpha)$` },
    { l: 3, f: T`Bedingung für Rutschen auf der schiefen Ebene`, b: T`$\tan\alpha > \mu_H$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Auf einen Körper ($m = 4\,\mathrm{kg}$) wirkt eine resultierende Kraft von $12\,\mathrm{N}$. Wie groß ist seine Beschleunigung?`,
      o: [
        [T`$3\,\mathrm{\tfrac{m}{s^2}}$`, true, T`$a = F/m = 12/4$.`],
        [T`$48\,\mathrm{\tfrac{m}{s^2}}$`, false, T`$F\cdot m$ statt $F/m$.`],
        [T`$0{,}33\,\mathrm{\tfrac{m}{s^2}}$`, false, T`$m/F$ statt $F/m$.`],
        [T`$3\,\mathrm{\tfrac{m}{s}}$`, false, T`Einheit der Beschleunigung ist $\mathrm{m/s^2}$.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Auto, das mit konstanter Geschwindigkeit geradeaus fährt, wird von keiner einzigen Kraft beeinflusst.`,
      a: false,
      e: T`Falsch: Es wirken Antriebs-, Reibungs-, Gewichts- und Normalkraft; die <i>resultierende</i> Kraft ist null.`,
    },
    {
      l: 1,
      q: T`Warum wird man im Bus nach vorne gedrückt, wenn der Bus stark bremst?`,
      o: [
        [T`Wegen der Trägheit: Der Körper will seine Geschwindigkeit beibehalten`, true, T`Der Bus wird langsamer, der Körper zunächst nicht.`],
        [T`Eine Kraft drückt einen nach vorne`, false, T`Es gibt keine nach vorne gerichtete Kraft; man bewegt sich einfach weiter.`],
        [T`Wegen der Erdanziehung`, false, T`Die wirkt nach unten.`],
        [T`Wegen der Luft im Bus`, false, T`Die Luft spielt dabei keine Rolle.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Die Erde zieht einen Apfel mit derselben Kraft an wie der Apfel die Erde.`,
      a: true,
      e: T`Richtig: actio = reactio. Die Erde wird wegen ihrer riesigen Masse aber kaum beschleunigt.`,
    },
    {
      l: 2,
      q: T`Warum heben sich Kraft und Gegenkraft (actio = reactio) nicht auf?`,
      o: [
        [T`Sie greifen an verschiedenen Körpern an`, true, T`Aufheben können sich nur Kräfte, die am selben Körper angreifen.`],
        [T`Sie sind unterschiedlich groß`, false, T`Sie sind genau gleich groß.`],
        [T`Sie zeigen in dieselbe Richtung`, false, T`Sie zeigen in entgegengesetzte Richtungen.`],
        [T`Sie heben sich doch immer auf`, false, T`Dann könnte sich nie etwas bewegen.`],
      ],
    },
    {
      l: 2,
      q: T`Wie groß ist die Hangabtriebskraft auf einen $10\,\mathrm{kg}$-Körper auf einer $30^\circ$-Ebene?`,
      o: [
        [T`ca. $49\,\mathrm{N}$`, true, T`$F_H = 10\cdot 9{,}81\cdot\sin 30^\circ = 49{,}05\,\mathrm{N}$.`],
        [T`ca. $85\,\mathrm{N}$`, false, T`Das ist die Normalkraft ($\cos 30^\circ$).`],
        [T`ca. $98\,\mathrm{N}$`, false, T`Das ist die gesamte Gewichtskraft.`],
        [T`ca. $5\,\mathrm{N}$`, false, T`$g$ vergessen.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Auf einer schiefen Ebene ist die Normalkraft kleiner als die Gewichtskraft.`,
      a: true,
      e: T`Richtig: $F_N = F_G\cos\alpha < F_G$ für $\alpha > 0$.`,
    },
    {
      l: 2,
      q: T`Warum ist es leichter, einen schweren Schrank in Bewegung zu halten, als ihn anzuschieben?`,
      o: [
        [T`Die Gleitreibung ist kleiner als die Haftreibung`, true, T`$\mu_G < \mu_H$.`],
        [T`Der Schrank wird beim Schieben leichter`, false, T`Seine Masse bleibt gleich.`],
        [T`Die Normalkraft verschwindet`, false, T`Die Normalkraft bleibt gleich groß.`],
        [T`Weil man sich daran gewöhnt`, false, T`Das ist kein physikalischer Grund.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Klotz ruht auf einem Brett. Ab welchem Neigungswinkel rutscht er, wenn $\mu_H = 0{,}5$?`,
      o: [
        [T`ca. $26{,}6^\circ$`, true, T`$\tan\alpha = 0{,}5 \Rightarrow \alpha \approx 26{,}6^\circ$.`],
        [T`$30^\circ$`, false, T`$\sin\alpha = 0{,}5$ ist die falsche Bedingung.`],
        [T`$60^\circ$`, false, T`$\cos\alpha = 0{,}5$ ist die falsche Bedingung.`],
        [T`$45^\circ$`, false, T`Das gilt für $\mu_H = 1$.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Ein Körper rutscht reibungsfrei eine schiefe Ebene hinunter. Seine Beschleunigung hängt von seiner Masse ab.`,
      a: false,
      e: T`Falsch: $a = F_H/m = g\sin\alpha$, die Masse kürzt sich heraus.`,
    },
  ],
};
