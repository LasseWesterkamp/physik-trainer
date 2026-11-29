const T = String.raw;

export default {
  id: 'schaltungen',
  title: 'Reihen- und Parallelschaltung',
  short: 'Schaltungen',
  area: 'elek',
  grade: '9/10',
  summary: 'Gesetze für Stromstärke, Spannung und Widerstand in Reihe und parallel, gemischte Schaltungen',
  explain: T`
<svg class="fig" viewBox="0 0 340 120" role="img" aria-label="Reihenschaltung und Parallelschaltung zweier Widerstände">
  <g>
    <path d="M10,60 L40,60 M80,60 L110,60 M150,60 L160,60" class="thin"/>
    <rect x="40" y="50" width="40" height="20" class="soft"/><text x="60" y="64" text-anchor="middle" class="small">R₁</text>
    <rect x="110" y="50" width="40" height="20" class="soft"/><text x="130" y="64" text-anchor="middle" class="small">R₂</text>
    <text x="85" y="105" text-anchor="middle">Reihe</text>
  </g>
  <g transform="translate(180,0)">
    <path d="M0,60 L30,60 L30,30 L60,30 M100,30 L130,30 L130,60 L150,60 M30,60 L30,90 L60,90 M100,90 L130,90 L130,60" class="thin"/>
    <rect x="60" y="20" width="40" height="20" class="soft"/><text x="80" y="34" text-anchor="middle" class="small">R₁</text>
    <rect x="60" y="80" width="40" height="20" class="soft"/><text x="80" y="94" text-anchor="middle" class="small">R₂</text>
    <text x="80" y="118" text-anchor="middle">Parallel</text>
  </g>
</svg>
<h3>Reihenschaltung</h3>
<ul>
<li>Stromstärke überall gleich: $I = I_1 = I_2$</li>
<li>Spannungen addieren sich: $U = U_1 + U_2$</li>
<li>Widerstände addieren sich: $R_\text{ges} = R_1 + R_2$</li>
<li>Spannungsteiler: $\dfrac{U_1}{U_2} = \dfrac{R_1}{R_2}$. Am größeren Widerstand liegt die größere Spannung.</li>
</ul>

<h3>Parallelschaltung</h3>
<ul>
<li>Spannung überall gleich: $U = U_1 = U_2$</li>
<li>Ströme addieren sich (Knotenregel): $I = I_1 + I_2$</li>
<li>Kehrwerte addieren sich: $\dfrac{1}{R_\text{ges}} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$, für zwei: $R_\text{ges} = \dfrac{R_1 R_2}{R_1+R_2}$</li>
<li>$R_\text{ges}$ ist <b>kleiner</b> als der kleinste Einzelwiderstand.</li>
</ul>
<p>Im Haushalt sind alle Geräte parallel geschaltet: Jedes bekommt $230\,\mathrm{V}$ und kann unabhängig geschaltet werden.</p>

<h3>Gemischte Schaltungen</h3>
<p>Von innen nach außen zusammenfassen: erst Parallelgruppen zu einem Ersatzwiderstand, dann alles in Reihe addieren.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Bei Parallelschaltung $1/R_\text{ges}$ berechnet, aber vergessen, den Kehrwert zu bilden.</li>
<li>Gedacht, mehr parallel geschaltete Geräte erhöhen den Gesamtwiderstand. Er sinkt, der Gesamtstrom steigt.</li>
<li>In der Reihenschaltung angenommen, die erste Lampe bekomme „mehr Strom“.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Reihenschaltung: Stromstärke`, b: T`Überall gleich: $I = I_1 = I_2$` },
    { l: 1, f: T`Reihenschaltung: Spannung`, b: T`$U = U_1 + U_2$` },
    { l: 1, f: T`Parallelschaltung: Spannung`, b: T`An allen Zweigen gleich: $U = U_1 = U_2$` },
    { l: 1, f: T`Parallelschaltung: Stromstärke`, b: T`$I = I_1 + I_2$ (Knotenregel)` },
    { l: 2, f: T`Ersatzwiderstand Reihenschaltung`, b: T`$R = R_1 + R_2 + \dots$` },
    { l: 2, f: T`Ersatzwiderstand Parallelschaltung`, b: T`$\dfrac1R = \dfrac1{R_1} + \dfrac1{R_2} + \dots$` },
    { l: 2, f: T`Zwei Widerstände parallel`, b: T`$R = \dfrac{R_1 R_2}{R_1 + R_2}$` },
    { l: 2, f: T`Spannungsteiler`, b: T`$\dfrac{U_1}{U_2} = \dfrac{R_1}{R_2}$` },
    { l: 3, f: T`$n$ gleiche Widerstände $R$ parallel`, b: T`$R_\text{ges} = \dfrac{R}{n}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Zwei Widerstände ($20\,\Omega$ und $30\,\Omega$) sind in Reihe geschaltet. Wie groß ist der Gesamtwiderstand?`,
      o: [
        [T`$50\,\Omega$`, true, T`In Reihe addieren sich die Widerstände.`],
        [T`$12\,\Omega$`, false, T`Das wäre die Parallelschaltung.`],
        [T`$600\,\Omega$`, false, T`Multipliziert statt addiert.`],
        [T`$10\,\Omega$`, false, T`Subtrahiert statt addiert.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Im Haushalt sind die Steckdosen parallel geschaltet.`,
      a: true,
      e: T`Richtig: So liegt an jedem Gerät die volle Netzspannung, und die Geräte können unabhängig ein- und ausgeschaltet werden.`,
    },
    {
      l: 1,
      q: T`In einer Lichterkette (Reihenschaltung) fällt eine Lampe aus (Faden durchgebrannt). Was passiert?`,
      o: [
        [T`Alle Lampen gehen aus`, true, T`Der Stromkreis ist unterbrochen.`],
        [T`Nur diese Lampe geht aus`, false, T`Das wäre bei einer Parallelschaltung so.`],
        [T`Die anderen leuchten heller`, false, T`Es fließt gar kein Strom mehr.`],
        [T`Die Sicherung löst aus`, false, T`Eine Unterbrechung ist kein Kurzschluss.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`In einer Parallelschaltung fließt durch jeden Zweig derselbe Strom.`,
      a: false,
      e: T`Falsch: Gleich ist die <i>Spannung</i>. Die Ströme hängen vom jeweiligen Widerstand ab ($I_i = U/R_i$).`,
    },
    {
      l: 2,
      q: T`$R_1 = 6\,\Omega$ und $R_2 = 3\,\Omega$ sind parallel geschaltet. Wie groß ist $R_\text{ges}$?`,
      o: [
        [T`$2\,\Omega$`, true, T`$R = 6\cdot 3/(6+3) = 18/9 = 2$.`],
        [T`$9\,\Omega$`, false, T`Das wäre die Reihenschaltung.`],
        [T`$0{,}5\,\Omega$`, false, T`Das ist $1/R_\text{ges}$, der Kehrwert fehlt noch.`],
        [T`$4{,}5\,\Omega$`, false, T`Der Mittelwert ist kein Ersatzwiderstand.`],
      ],
    },
    {
      l: 2,
      q: T`Zwei Widerstände $R_1 = 100\,\Omega$ und $R_2 = 300\,\Omega$ sind in Reihe an $12\,\mathrm{V}$ angeschlossen. Welche Spannung liegt an $R_2$?`,
      o: [
        [T`$9\,\mathrm{V}$`, true, T`$I = 12/400 = 0{,}03\,\mathrm{A}$, $U_2 = 300\cdot 0{,}03 = 9\,\mathrm{V}$.`],
        [T`$3\,\mathrm{V}$`, false, T`Das ist die Spannung an $R_1$.`],
        [T`$12\,\mathrm{V}$`, false, T`In Reihe teilt sich die Spannung auf.`],
        [T`$6\,\mathrm{V}$`, false, T`Die Spannung teilt sich im Verhältnis der Widerstände, nicht zu gleichen Teilen.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Schaltet man zu einem Widerstand einen weiteren parallel, sinkt der Gesamtwiderstand.`,
      a: true,
      e: T`Richtig: Es gibt einen zusätzlichen Weg für den Strom; der Ersatzwiderstand wird kleiner als der kleinste Einzelwiderstand.`,
    },
    {
      l: 2,
      q: T`Was gilt für zwei unterschiedlich helle Lampen in Reihenschaltung?`,
      o: [
        [T`Durch beide fließt derselbe Strom; an der helleren liegt die größere Spannung`, true, T`$P = U\cdot I$ mit gleichem $I$: Die hellere Lampe hat das größere $U$ und den größeren Widerstand.`],
        [T`Durch die hellere fließt mehr Strom`, false, T`In Reihe ist die Stromstärke überall gleich.`],
        [T`An beiden liegt dieselbe Spannung`, false, T`Das gilt nur bei gleichen Widerständen.`],
        [T`Die erste Lampe im Stromkreis ist immer heller`, false, T`Die Reihenfolge spielt keine Rolle.`],
      ],
    },
    {
      l: 3,
      q: T`$R_1 = 10\,\Omega$ liegt in Reihe mit einer Parallelschaltung aus $R_2 = R_3 = 20\,\Omega$. Gesamtwiderstand?`,
      o: [
        [T`$20\,\Omega$`, true, T`$R_{23} = 20/2 = 10\,\Omega$, dann $10 + 10 = 20\,\Omega$.`],
        [T`$50\,\Omega$`, false, T`Alles in Reihe addiert.`],
        [T`$5\,\Omega$`, false, T`Alle drei als parallel betrachtet.`],
        [T`$30\,\Omega$`, false, T`$R_{23}$ falsch als $20\,\Omega$ angenommen.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Bei vier gleichen Widerständen $R$ in Parallelschaltung beträgt der Gesamtwiderstand $4R$.`,
      a: false,
      e: T`Falsch: $1/R_\text{ges} = 4/R \Rightarrow R_\text{ges} = R/4$.`,
    },
  ],
};
