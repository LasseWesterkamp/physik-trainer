const T = String.raw;

export default {
  id: 'masse-dichte',
  title: 'Masse, Volumen und Dichte',
  short: 'Dichte',
  area: 'mech',
  grade: '7/8',
  summary: 'Masse als Trägheit und Schwere, Volumenbestimmung, Dichte von Stoffen',
  explain: T`
<h3>Masse</h3>
<p>Die Masse $m$ (Einheit $\mathrm{kg}$) beschreibt, wie <b>träge</b> und wie <b>schwer</b> ein Körper ist. Sie ist ortsunabhängig: Auf dem Mond hat ein Körper dieselbe Masse, aber eine kleinere Gewichtskraft.</p>

<h3>Volumen</h3>
<p>Quader: $V = a\cdot b\cdot c$. Unregelmäßige Körper: Überlaufmethode oder Differenzmethode im Messzylinder. Das verdrängte Wasservolumen ist gleich dem Körpervolumen.</p>
<svg class="fig" viewBox="0 0 300 150" role="img" aria-label="Differenzmethode im Messzylinder">
  <g>
    <rect x="40" y="20" width="50" height="115" class="soft"/>
    <rect x="41" y="75" width="48" height="59" class="area"/>
    <text x="96" y="79" class="small">V₁</text>
    <text x="65" y="148" text-anchor="middle" class="small">vorher</text>
  </g>
  <g>
    <rect x="170" y="20" width="50" height="115" class="soft"/>
    <rect x="171" y="55" width="48" height="79" class="area"/>
    <rect x="183" y="105" width="24" height="22" class="solid"/>
    <text x="226" y="59" class="small">V₂</text>
    <text x="195" y="148" text-anchor="middle" class="small">nachher</text>
  </g>
  <text x="250" y="95" class="small">V = V₂ − V₁</text>
</svg>

<h3>Dichte</h3>
$$\rho = \frac{m}{V} \qquad [\rho] = 1\,\mathrm{\tfrac{kg}{m^3}} \qquad 1\,\mathrm{\tfrac{g}{cm^3}} = 1000\,\mathrm{\tfrac{kg}{m^3}}$$
<p>Die Dichte ist eine <b>Stoffeigenschaft</b>: Ein großer und ein kleiner Eisenwürfel haben dieselbe Dichte. Richtwerte: Wasser $1{,}0\,\mathrm{\tfrac{g}{cm^3}}$, Aluminium $2{,}7$, Eisen $7{,}9$, Gold $19{,}3$, Holz etwa $0{,}5$, Luft $0{,}0013$.</p>

<h3>Typische Fehler</h3>
<ul>
<li>„Schwer“ und „dicht“ verwechselt: Ein großer Holzbalken ist schwerer als ein Eisennagel, hat aber die kleinere Dichte.</li>
<li>g/cm³ und kg/m³ ohne Faktor 1000 umgerechnet.</li>
<li>Masse und Gewichtskraft gleichgesetzt: Masse in kg, Gewichtskraft in N.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Formel der Dichte`, b: T`$\rho = \dfrac{m}{V}$` },
    { l: 1, f: T`Dichte von Wasser`, b: T`$1{,}0\,\mathrm{\tfrac{g}{cm^3}} = 1000\,\mathrm{\tfrac{kg}{m^3}}$` },
    { l: 1, f: T`SI-Einheit der Masse`, b: T`Kilogramm ($\mathrm{kg}$)` },
    { l: 1, f: T`Volumen eines Quaders`, b: T`$V = a\cdot b\cdot c$` },
    { l: 2, f: T`$1\,\mathrm{\tfrac{g}{cm^3}}$ in $\mathrm{\tfrac{kg}{m^3}}$`, b: T`$1000\,\mathrm{\tfrac{kg}{m^3}}$` },
    { l: 2, f: T`Differenzmethode`, b: T`Körper in Messzylinder tauchen: $V = V_\text{nachher} - V_\text{vorher}$` },
    { l: 2, f: T`Masse aus Dichte und Volumen`, b: T`$m = \rho\cdot V$` },
    { l: 2, f: T`Zwei Eigenschaften der Masse`, b: T`Trägheit (Widerstand gegen Bewegungsänderung) und Schwere (wird von der Erde angezogen)` },
    { l: 3, f: T`Dichte von Eisen / Aluminium / Gold`, b: T`ca. $7{,}9$ / $2{,}7$ / $19{,}3\,\mathrm{\tfrac{g}{cm^3}}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Ein Würfel hat die Masse $270\,\mathrm{g}$ und das Volumen $100\,\mathrm{cm^3}$. Welche Dichte hat er?`,
      o: [
        [T`$2{,}7\,\mathrm{\tfrac{g}{cm^3}}$`, true, T`$\rho = 270/100 = 2{,}7$ (Aluminium).`],
        [T`$27\,000\,\mathrm{\tfrac{g}{cm^3}}$`, false, T`$m\cdot V$ statt $m/V$.`],
        [T`$0{,}37\,\mathrm{\tfrac{g}{cm^3}}$`, false, T`$V/m$ statt $m/V$.`],
        [T`$2{,}7\,\mathrm{\tfrac{kg}{m^3}}$`, false, T`Einheit falsch: $2{,}7\,\mathrm{g/cm^3} = 2700\,\mathrm{kg/m^3}$.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein großes und ein kleines Stück Eisen haben dieselbe Dichte.`,
      a: true,
      e: T`Richtig: Die Dichte ist eine Stoffeigenschaft. Doppelte Masse heißt auch doppeltes Volumen.`,
    },
    {
      l: 1,
      tf: true,
      q: T`Auf dem Mond hat ein Astronaut eine kleinere Masse als auf der Erde.`,
      a: false,
      e: T`Falsch: Die Masse ist überall gleich. Kleiner ist nur die Gewichtskraft, weil der Ortsfaktor auf dem Mond kleiner ist.`,
    },
    {
      l: 1,
      q: T`Ein Stein wird in einen Messzylinder mit $40\,\mathrm{ml}$ Wasser getaucht, danach zeigt er $55\,\mathrm{ml}$. Welches Volumen hat der Stein?`,
      o: [
        [T`$15\,\mathrm{cm^3}$`, true, T`$55 - 40 = 15\,\mathrm{ml} = 15\,\mathrm{cm^3}$.`],
        [T`$55\,\mathrm{cm^3}$`, false, T`Das ist Wasser plus Stein.`],
        [T`$95\,\mathrm{cm^3}$`, false, T`Addiert statt subtrahiert.`],
        [T`$40\,\mathrm{cm^3}$`, false, T`Das ist nur das Wasser.`],
      ],
    },
    {
      l: 2,
      q: T`Warum schwimmt ein Holzbalken auf Wasser?`,
      o: [
        [T`Seine Dichte ist kleiner als die von Wasser`, true, T`Körper mit $\rho_K < \rho_\text{Fl}$ schwimmen.`],
        [T`Er ist leichter als das Wasser im Becken`, false, T`Entscheidend ist nicht die Gesamtmasse des Wassers, sondern der Vergleich der Dichten.`],
        [T`Er hat eine kleine Masse`, false, T`Auch ein tonnenschwerer Baumstamm schwimmt. Ein kleiner Eisennagel sinkt dagegen.`],
        [T`Holz zieht Wasser an`, false, T`Das hat mit Schwimmen nichts zu tun.`],
      ],
    },
    {
      l: 2,
      q: T`Welche Masse hat $1\,\mathrm{m^3}$ Luft ($\rho \approx 1{,}3\,\mathrm{\tfrac{kg}{m^3}}$)?`,
      o: [
        [T`etwa $1{,}3\,\mathrm{kg}$`, true, T`$m = \rho V = 1{,}3\,\mathrm{kg/m^3}\cdot 1\,\mathrm{m^3}$.`],
        [T`etwa $1{,}3\,\mathrm{g}$`, false, T`Das wäre die Masse von $1\,\mathrm{l}$ Luft.`],
        [T`$0\,\mathrm{kg}$, Luft hat keine Masse`, false, T`Luft besteht aus Teilchen und hat eine Masse.`],
        [T`etwa $1300\,\mathrm{kg}$`, false, T`$1300\,\mathrm{kg/m^3}$ wäre eher die Dichte von Kunststoff, nicht von Luft.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`$7{,}9\,\mathrm{\tfrac{g}{cm^3}}$ sind dasselbe wie $7900\,\mathrm{\tfrac{kg}{m^3}}$.`,
      a: true,
      e: T`Richtig: $1\,\mathrm{g/cm^3} = \dfrac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}} = 1000\,\mathrm{kg/m^3}$.`,
    },
    {
      l: 2,
      q: T`Zwei Würfel gleicher Größe: einer aus Aluminium, einer aus Eisen. Welche Aussage stimmt?`,
      o: [
        [T`Der Eisenwürfel hat die größere Masse`, true, T`Gleiches Volumen, größere Dichte → größere Masse.`],
        [T`Beide haben dieselbe Masse`, false, T`Nur das Volumen ist gleich; die Dichten unterscheiden sich.`],
        [T`Der Aluminiumwürfel hat die größere Masse`, false, T`Aluminium ($2{,}7\,\mathrm{g/cm^3}$) hat eine kleinere Dichte als Eisen ($7{,}9$).`],
        [T`Der Eisenwürfel hat das größere Volumen`, false, T`Laut Aufgabe sind beide gleich groß.`],
      ],
    },
    {
      l: 3,
      q: T`Eine „Goldkette“ hat $m = 38{,}6\,\mathrm{g}$ und verdrängt $4\,\mathrm{cm^3}$ Wasser. Was folgt daraus?`,
      o: [
        [T`$\rho = 9{,}65\,\mathrm{g/cm^3}$: kein reines Gold`, true, T`Reines Gold hätte $19{,}3\,\mathrm{g/cm^3}$; es ist also eine Legierung oder ein anderes Metall.`],
        [T`$\rho = 19{,}3\,\mathrm{g/cm^3}$: echtes Gold`, false, T`$38{,}6/4 = 9{,}65$, nicht 19,3. Für echtes Gold dürfte die Kette nur $2\,\mathrm{cm^3}$ verdrängen.`],
        [T`$\rho = 0{,}10\,\mathrm{g/cm^3}$: Kunststoff`, false, T`Hier wurde $V/m$ statt $m/V$ gerechnet.`],
        [T`Man kann die Dichte ohne Waage nicht bestimmen`, false, T`Masse und Volumen sind beide gegeben, also kann man die Dichte berechnen.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Wird ein Gas in einer Spritze zusammengedrückt, bleibt seine Masse gleich, aber seine Dichte steigt.`,
      a: true,
      e: T`Richtig: Gleiche Teilchenzahl, kleineres Volumen. $\rho = m/V$ wird größer.`,
    },
  ],
};
