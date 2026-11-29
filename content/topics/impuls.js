const T = String.raw;

export default {
  id: 'impuls',
  title: 'Impuls, Impulserhaltung und Stöße',
  short: 'Impuls',
  area: 'k11',
  grade: '11',
  summary: 'Impuls, Kraftstoß, Impulserhaltungssatz, elastische und unelastische Stöße, Rückstoß',
  explain: T`
<h3>Impuls</h3>
$$\vec p = m\cdot\vec v \qquad [p] = 1\,\mathrm{kg\cdot\tfrac{m}{s}} = 1\,\mathrm{N\,s}$$
<p>Der Impuls ist eine <b>vektorielle</b> Größe: Richtung = Bewegungsrichtung. Auf einer Achse rechnet man mit Vorzeichen.</p>

<h3>Kraftstoß</h3>
<p>Eine Kraft, die während $\Delta t$ wirkt, ändert den Impuls: $F\cdot\Delta t = \Delta p$. Längere Bremszeit → kleinere Kraft (Airbag, Knautschzone, Abrollen beim Sprung).</p>

<h3>Impulserhaltungssatz</h3>
<p>In einem abgeschlossenen System (keine äußeren Kräfte) bleibt der Gesamtimpuls erhalten:</p>
$$m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'$$
<svg class="fig" viewBox="0 0 330 120" role="img" aria-label="Unelastischer Stoß: zwei Wagen stoßen und fahren gemeinsam weiter">
  <rect x="20" y="30" width="50" height="26" class="fill2"/><text x="45" y="48" text-anchor="middle" style="fill:#fff">m₁</text>
  <path d="M75,43 L115,43" class="curve"/><path d="M108,38 L117,43 L108,48" class="curve"/><text x="90" y="34" class="small">v₁</text>
  <rect x="150" y="30" width="40" height="26" class="soft"/><text x="170" y="48" text-anchor="middle">m₂</text><text x="200" y="48" class="small">ruht</text>
  <text x="10" y="84" class="small">nachher (unelastisch):</text>
  <rect x="150" y="90" width="50" height="22" class="fill2"/><rect x="200" y="90" width="40" height="22" class="soft"/>
  <path d="M245,101 L285,101" class="curve"/><path d="M278,96 L287,101 L278,106" class="curve"/><text x="290" y="105" class="small">v'</text>
</svg>

<h3>Stoßarten (gerader, zentraler Stoß)</h3>
<ul>
<li><b>Vollkommen unelastisch</b>: Die Körper bewegen sich danach gemeinsam. Impuls erhalten, kinetische Energie <i>nicht</i> (Teil wird Wärme/Verformung):
$$v' = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$$</li>
<li><b>Elastisch</b>: Impuls <i>und</i> kinetische Energie erhalten. Für $v_2 = 0$:
$$v_1' = \frac{m_1 - m_2}{m_1 + m_2}\,v_1 \qquad v_2' = \frac{2m_1}{m_1 + m_2}\,v_1$$
Gleiche Massen tauschen ihre Geschwindigkeiten (Newtonpendel).</li>
</ul>

<h3>Rückstoß</h3>
<p>Startet ein ruhendes System auseinander, bleibt der Gesamtimpuls null: $m_1 v_1 = -m_2 v_2$ (Rakete, Gewehr, Skateboard).</p>

<h3>Typische Fehler</h3>
<ul>
<li>Vorzeichen vergessen, wenn sich Körper aufeinander zubewegen.</li>
<li>Beim unelastischen Stoß Energieerhaltung angesetzt.</li>
<li>Impuls und kinetische Energie verwechselt ($p\sim v$, $E\sim v^2$).</li>
</ul>`,
  cards: [
    { l: 1, f: T`Impuls`, b: T`$\vec p = m\cdot\vec v$, Einheit $\mathrm{kg\cdot m/s} = \mathrm{N\,s}$` },
    { l: 1, f: T`Impulserhaltungssatz`, b: T`In einem abgeschlossenen System bleibt der Gesamtimpuls konstant` },
    { l: 1, f: T`Ist der Impuls ein Vektor?`, b: T`Ja, er hat die Richtung der Geschwindigkeit` },
    { l: 2, f: T`Kraftstoß`, b: T`$F\cdot\Delta t = \Delta p$` },
    { l: 2, f: T`Vollkommen unelastischer Stoß: gemeinsame Geschwindigkeit`, b: T`$v' = \dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$` },
    { l: 2, f: T`Was ist beim elastischen Stoß erhalten?`, b: T`Impuls und kinetische Energie` },
    { l: 2, f: T`Was ist beim unelastischen Stoß erhalten?`, b: T`Nur der Impuls (kinetische Energie nimmt ab)` },
    { l: 3, f: T`Elastischer Stoß gegen ruhenden Körper: $v_1'$`, b: T`$v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$` },
    { l: 3, f: T`Elastischer Stoß gegen ruhenden Körper: $v_2'$`, b: T`$v_2' = \dfrac{2 m_1}{m_1 + m_2}\,v_1$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Welchen Impuls hat ein Ball ($0{,}4\,\mathrm{kg}$) mit $15\,\mathrm{m/s}$?`,
      o: [
        [T`$6\,\mathrm{kg\,m/s}$`, true, T`$p = 0{,}4\cdot 15$.`],
        [T`$45\,\mathrm{J}$`, false, T`Das ist die kinetische Energie ($\tfrac12 mv^2$), nicht der Impuls.`],
        [T`$37{,}5\,\mathrm{kg\,m/s}$`, false, T`$v/m$ statt $m\cdot v$.`],
        [T`$90\,\mathrm{kg\,m/s}$`, false, T`$m v^2$ ist keine sinnvolle Größe.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Airbag verringert die Kraft auf den Kopf, weil er die Bremszeit verlängert.`,
      a: true,
      e: T`Richtig: $\Delta p$ ist gleich; bei größerem $\Delta t$ ist $F = \Delta p/\Delta t$ kleiner.`,
    },
    {
      l: 1,
      q: T`Ein Astronaut wirft im Weltall einen Schraubenschlüssel von sich weg. Was passiert mit ihm?`,
      o: [
        [T`Er bewegt sich in die entgegengesetzte Richtung`, true, T`Rückstoß: Der Gesamtimpuls bleibt null.`],
        [T`Er bleibt in Ruhe`, false, T`Dann wäre der Gesamtimpuls nicht mehr null.`],
        [T`Er fliegt dem Schlüssel hinterher`, false, T`Das widerspricht der Impulserhaltung.`],
        [T`Er dreht sich nur`, false, T`Bei geradem Wurf durch den Schwerpunkt bewegt er sich geradlinig zurück.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Zwei Körper mit gleichem Impuls haben auch die gleiche kinetische Energie.`,
      a: false,
      e: T`Falsch: $E = \dfrac{p^2}{2m}$. Bei gleichem Impuls hat der leichtere Körper die größere Energie.`,
    },
    {
      l: 2,
      q: T`Ein Wagen ($2\,\mathrm{kg}$, $3\,\mathrm{m/s}$) stößt unelastisch auf einen ruhenden Wagen ($1\,\mathrm{kg}$). Wie schnell fahren beide danach?`,
      o: [
        [T`$2\,\mathrm{m/s}$`, true, T`$v' = 2\cdot 3/(2+1) = 2$.`],
        [T`$3\,\mathrm{m/s}$`, false, T`Dann wäre der Impuls größer als vorher.`],
        [T`$1{,}5\,\mathrm{m/s}$`, false, T`Geschwindigkeit einfach halbiert, ohne die Massen zu berücksichtigen.`],
        [T`$6\,\mathrm{m/s}$`, false, T`Das ist der Impuls, keine Geschwindigkeit.`],
      ],
    },
    {
      l: 2,
      q: T`Eine Kugel stößt elastisch und zentral auf eine gleich schwere ruhende Kugel. Was passiert?`,
      o: [
        [T`Die erste bleibt stehen, die zweite übernimmt die Geschwindigkeit`, true, T`$v_1' = 0$, $v_2' = v_1$ (Newtonpendel).`],
        [T`Beide bewegen sich mit halber Geschwindigkeit weiter`, false, T`Das wäre ein unelastischer Stoß.`],
        [T`Die erste prallt mit voller Geschwindigkeit zurück`, false, T`Das passiert beim Stoß gegen eine sehr schwere Wand.`],
        [T`Beide bleiben stehen`, false, T`Dann wären Impuls und Energie verschwunden.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Beim vollkommen unelastischen Stoß geht kinetische Energie in andere Energieformen über.`,
      a: true,
      e: T`Richtig: Ein Teil wird zu Verformungsenergie und Wärme. Der Impuls bleibt aber erhalten.`,
    },
    {
      l: 2,
      q: T`Ein Ball ($0{,}5\,\mathrm{kg}$) fliegt mit $10\,\mathrm{m/s}$ gegen eine Wand und prallt mit $10\,\mathrm{m/s}$ zurück. Wie groß ist die Impulsänderung?`,
      o: [
        [T`$10\,\mathrm{N\,s}$`, true, T`$\Delta p = 0{,}5\cdot 10 - (0{,}5\cdot(-10)) = 10$.`],
        [T`$0\,\mathrm{N\,s}$`, false, T`Der Impuls ändert seine Richtung, also ändert er sich.`],
        [T`$5\,\mathrm{N\,s}$`, false, T`Das wäre, wenn der Ball an der Wand liegen bliebe.`],
        [T`$50\,\mathrm{N\,s}$`, false, T`$m v^2$ hat nichts mit der Impulsänderung zu tun.`],
      ],
    },
    {
      l: 3,
      q: T`Ein leichter Ball stößt elastisch auf eine sehr schwere ruhende Kugel. Was passiert?`,
      o: [
        [T`Er prallt mit fast gleicher Geschwindigkeit zurück; die schwere Kugel bewegt sich kaum`, true, T`$m_1 \ll m_2$: $v_1' \approx -v_1$, $v_2' \approx 0$.`],
        [T`Er bleibt liegen`, false, T`Das passiert nur bei gleichen Massen.`],
        [T`Beide fliegen gleich schnell weiter`, false, T`Das wäre unelastisch mit gleichen Massen.`],
        [T`Die schwere Kugel übernimmt die volle Geschwindigkeit`, false, T`Dann wäre der Impuls viel größer als vorher.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Ein Gewehr ($4\,\mathrm{kg}$) feuert eine Kugel ($10\,\mathrm{g}$) mit $800\,\mathrm{m/s}$ ab. Die Rückstoßgeschwindigkeit beträgt $2\,\mathrm{m/s}$.`,
      a: true,
      e: T`Richtig: $0{,}01\cdot 800 = 4\cdot v \Rightarrow v = 2\,\mathrm{m/s}$ (entgegengesetzt).`,
    },
  ],
};
