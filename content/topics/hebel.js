const T = String.raw;

export default {
  id: 'hebel',
  title: 'Hebel, Rollen und Flaschenzug',
  short: 'Hebel',
  area: 'mech',
  grade: '7/8',
  summary: 'Drehmoment, Hebelgesetz, feste und lose Rolle, Flaschenzug, goldene Regel der Mechanik',
  explain: T`
<h3>Drehmoment und Hebelgesetz</h3>
<p>Ein Hebel ist ein drehbar gelagerter starrer Körper. Entscheidend ist das <b>Drehmoment</b>: Kraft mal Hebelarm (senkrechter Abstand der Wirkungslinie zur Drehachse).</p>
$$M = F\cdot a \qquad [M] = 1\,\mathrm{N\,m}$$
<p><b>Hebelgesetz</b> (Gleichgewicht): linksdrehendes = rechtsdrehendes Drehmoment</p>
$$F_1\cdot a_1 = F_2\cdot a_2$$
<svg class="fig" viewBox="0 0 340 130" role="img" aria-label="Zweiseitiger Hebel mit zwei Kräften">
  <path d="M170,82 L155,110 L185,110 Z" class="soft"/>
  <line x1="30" y1="80" x2="310" y2="80" class="axis" style="stroke-width:5"/>
  <path d="M60,82 L60,120" class="curve"/><path d="M54,112 L60,122 L66,112" class="curve"/><text x="66" y="118" class="lbl">F₁</text>
  <path d="M280,82 L280,105" class="c2"/><path d="M274,97 L280,107 L286,97" class="c2"/><text x="288" y="104" class="lbl">F₂</text>
  <path d="M60,60 L170,60" class="dash"/><text x="110" y="54" class="lbl">a₁</text>
  <path d="M170,60 L280,60" class="dash"/><text x="220" y="54" class="lbl">a₂</text>
  <text x="170" y="125" text-anchor="middle" class="small">Drehachse</text>
</svg>
<p>Zweiseitiger Hebel: Kräfte auf beiden Seiten der Achse (Wippe, Schere). Einseitiger Hebel: beide Kräfte auf derselben Seite, entgegengesetzt gerichtet (Schubkarre, Nussknacker).</p>

<h3>Rollen und Flaschenzug</h3>
<ul>
<li><b>Feste Rolle</b>: ändert nur die Richtung der Kraft, $F = F_G$.</li>
<li><b>Lose Rolle</b>: halbiert die nötige Kraft, verdoppelt aber den Seilweg.</li>
<li><b>Flaschenzug</b> mit $n$ tragenden Seilstücken: $F = \dfrac{F_G}{n}$, Zugweg $s = n\cdot h$.</li>
</ul>

<h3>Goldene Regel der Mechanik</h3>
<p>Was man an Kraft spart, muss man an Weg zusetzen: $F_1\cdot s_1 = F_2\cdot s_2$. Die <b>Arbeit</b> bleibt gleich (ohne Reibung).</p>

<h3>Typische Fehler</h3>
<ul>
<li>Hebelarm vom Ende statt von der <b>Drehachse</b> aus gemessen.</li>
<li>Bei Flaschenzügen das Seilstück zum Ziehenden mitgezählt, obwohl es die Last nicht trägt (nur bei der festen Umlenkung nach unten).</li>
<li>Gedacht, Hebel oder Flaschenzug sparen Arbeit. Sie sparen nur Kraft.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Drehmoment`, b: T`$M = F\cdot a$ (Kraft · Hebelarm), Einheit $\mathrm{N\,m}$` },
    { l: 1, f: T`Hebelgesetz`, b: T`$F_1\cdot a_1 = F_2\cdot a_2$` },
    { l: 1, f: T`Feste Rolle`, b: T`Ändert die Kraftrichtung, nicht den Betrag` },
    { l: 1, f: T`Lose Rolle`, b: T`Halbe Kraft, doppelter Seilweg` },
    { l: 2, f: T`Flaschenzug mit $n$ tragenden Seilstücken`, b: T`$F = \dfrac{F_G}{n}$, Zugweg $s = n\cdot h$` },
    { l: 2, f: T`Goldene Regel der Mechanik`, b: T`Kraftersparnis wird durch längeren Weg bezahlt; Arbeit $F\cdot s$ bleibt gleich` },
    { l: 2, f: T`Einseitiger Hebel`, b: T`Last und Kraft greifen auf derselben Seite der Drehachse an (z. B. Schubkarre)` },
    { l: 3, f: T`Definition des Hebelarms`, b: T`Senkrechter Abstand der Wirkungslinie der Kraft von der Drehachse` },
  ],
  questions: [
    {
      l: 1,
      q: T`Auf einer Wippe sitzt links ein Kind ($300\,\mathrm{N}$) $2\,\mathrm{m}$ von der Achse entfernt. Wo muss rechts ein Kind mit $400\,\mathrm{N}$ sitzen?`,
      o: [
        [T`$1{,}5\,\mathrm{m}$ von der Achse`, true, T`$300\cdot 2 = 400\cdot a_2 \Rightarrow a_2 = 1{,}5\,\mathrm{m}$.`],
        [T`$2{,}67\,\mathrm{m}$ von der Achse`, false, T`Kehrwert gebildet: Das schwerere Kind muss näher an die Achse.`],
        [T`$2\,\mathrm{m}$ von der Achse`, false, T`Dann würde die rechte Seite sinken ($800 > 600\,\mathrm{Nm}$).`],
        [T`$1\,\mathrm{m}$ von der Achse`, false, T`Dann wäre das rechte Drehmoment nur $400\,\mathrm{Nm}$ und die linke Seite sinkt.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Eine feste Rolle halbiert die Kraft, die man zum Heben einer Last braucht.`,
      a: false,
      e: T`Falsch: Die feste Rolle lenkt nur um. Halbiert wird die Kraft durch eine lose Rolle.`,
    },
    {
      l: 1,
      q: T`Warum lässt sich eine Tür am Griff leichter öffnen als nahe am Scharnier?`,
      o: [
        [T`Der Hebelarm ist größer, also reicht eine kleinere Kraft für dasselbe Drehmoment`, true, T`$M = F\cdot a$: großes $a$ → kleines $F$.`],
        [T`Am Griff ist die Tür leichter`, false, T`Die Masse der Tür ist überall gleich verteilt; es geht um das Drehmoment.`],
        [T`Am Scharnier ist mehr Reibung`, false, T`Die Reibung im Scharnier ist unabhängig davon, wo man drückt.`],
        [T`Weil der Griff aus Metall ist`, false, T`Das Material spielt hier keine Rolle.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Mit einem Hebel kann man Kraft sparen, aber keine Arbeit.`,
      a: true,
      e: T`Richtig, das ist die goldene Regel der Mechanik: Der Weg wird entsprechend länger.`,
    },
    {
      l: 2,
      q: T`Ein Flaschenzug hat 4 tragende Seilstücke. Eine Last von $800\,\mathrm{N}$ soll $1\,\mathrm{m}$ gehoben werden. Was gilt (ohne Reibung und Rollenmasse)?`,
      o: [
        [T`Zugkraft $200\,\mathrm{N}$, Seilweg $4\,\mathrm{m}$`, true, T`$F = 800/4$, $s = 4\cdot 1\,\mathrm{m}$.`],
        [T`Zugkraft $200\,\mathrm{N}$, Seilweg $1\,\mathrm{m}$`, false, T`Dann hätte man Arbeit gespart; das widerspricht der goldenen Regel.`],
        [T`Zugkraft $3200\,\mathrm{N}$, Seilweg $0{,}25\,\mathrm{m}$`, false, T`Genau umgekehrt: Der Flaschenzug verringert die Kraft.`],
        [T`Zugkraft $400\,\mathrm{N}$, Seilweg $2\,\mathrm{m}$`, false, T`Das wäre ein Flaschenzug mit 2 tragenden Seilstücken.`],
      ],
    },
    {
      l: 2,
      q: T`Welches Werkzeug ist ein einseitiger Hebel?`,
      o: [
        [T`Schubkarre`, true, T`Achse am Rad, Last und Hand auf derselben Seite.`],
        [T`Wippe`, false, T`Zweiseitig: Die Achse liegt zwischen den Kräften.`],
        [T`Schere`, false, T`Zweiseitig: Das Gelenk liegt zwischen Griff und Schneide.`],
        [T`Balkenwaage`, false, T`Zweiseitig mit gleich langen Armen.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Das Drehmoment hat dieselbe Einheit wie die Energie, ist aber eine andere physikalische Größe.`,
      a: true,
      e: T`Richtig: Beide haben $\mathrm{N\,m}$. Beim Drehmoment schreibt man aber nicht Joule, denn Kraft und Hebelarm stehen senkrecht zueinander (bei der Arbeit parallel).`,
    },
    {
      l: 2,
      q: T`An einem Hebel greift eine Kraft schräg an. Wie bestimmt man den wirksamen Hebelarm?`,
      o: [
        [T`Senkrechter Abstand der Wirkungslinie von der Drehachse`, true, T`Nur dieser Abstand zählt für das Drehmoment.`],
        [T`Abstand des Angriffspunkts entlang des Hebels`, false, T`Das stimmt nur, wenn die Kraft senkrecht zum Hebel wirkt.`],
        [T`Länge des gesamten Hebels`, false, T`Die Gesamtlänge ist für das Drehmoment irrelevant.`],
        [T`Abstand vom Hebelende`, false, T`Bezugspunkt ist immer die Drehachse.`],
      ],
    },
    {
      l: 3,
      q: T`Bei einem Nussknacker ($a_\text{Hand} = 15\,\mathrm{cm}$, $a_\text{Nuss} = 3\,\mathrm{cm}$) braucht man zum Knacken $40\,\mathrm{N}$ an den Griffen. Welche Kraft wirkt auf die Nuss?`,
      o: [
        [T`$200\,\mathrm{N}$`, true, T`$40\cdot 15 = F\cdot 3 \Rightarrow F = 200\,\mathrm{N}$.`],
        [T`$8\,\mathrm{N}$`, false, T`Kehrwert: Am kurzen Hebelarm ist die Kraft größer, nicht kleiner.`],
        [T`$40\,\mathrm{N}$`, false, T`Dann gäbe es keine Kraftverstärkung.`],
        [T`$600\,\mathrm{N}$`, false, T`Das ist das Drehmoment in $\mathrm{N\,cm}$, keine Kraft.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Bei einem realen Flaschenzug ist die nötige Zugkraft etwas größer als $F_G/n$.`,
      a: true,
      e: T`Richtig: Reibung und die Gewichtskraft der losen Rollen müssen zusätzlich überwunden werden.`,
    },
  ],
};
