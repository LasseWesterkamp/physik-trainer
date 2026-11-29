const T = String.raw;

export default {
  id: 'atom',
  title: 'Atommodelle, Atomkern und Isotope',
  short: 'Atombau',
  area: 'kern',
  grade: '9/10',
  summary: 'Von Dalton bis Bohr, Rutherfords Streuversuch, Protonen und Neutronen, Ordnungs- und Massenzahl, Isotope',
  explain: T`
<h3>Atommodelle</h3>
<ul>
<li><b>Dalton</b> (um 1800): Atome als unteilbare Kugeln; jedes Element hat eigene Atome.</li>
<li><b>Thomson</b> (1897, Entdeckung des Elektrons): „Rosinenkuchenmodell“: positive Masse mit eingelagerten Elektronen.</li>
<li><b>Rutherford</b> (1911): Streuversuch mit α-Teilchen an Goldfolie. Fast alle fliegen durch, wenige werden stark abgelenkt → winziger, positiv geladener, massereicher <b>Kern</b> und eine fast leere Hülle.</li>
<li><b>Bohr</b> (1913): Elektronen auf festen Bahnen/Schalen mit bestimmten Energien (Erklärung der Linienspektren).</li>
</ul>
<svg class="fig" viewBox="0 0 320 150" role="img" aria-label="Rutherfordscher Streuversuch: die meisten Alpha-Teilchen durchdringen die Goldfolie">
  <rect x="150" y="15" width="8" height="120" class="soft"/><text x="154" y="148" text-anchor="middle" class="small">Goldfolie</text>
  <path d="M20,40 L300,40 M20,60 L300,60 M20,90 L300,92 M20,110 L300,110" class="thin"/>
  <path d="M20,75 L150,75 L60,140" class="c3"/>
  <path d="M20,100 L150,100 L300,135" class="c2"/>
  <text x="20" y="30" class="small">α-Teilchen</text>
</svg>
<p>Größenverhältnis: Atom $\approx 10^{-10}\,\mathrm{m}$, Kern $\approx 10^{-15}$ bis $10^{-14}\,\mathrm{m}$. Der Kern ist etwa 10 000- bis 100 000-mal kleiner, enthält aber über 99,9 % der Masse.</p>

<h3>Aufbau des Kerns</h3>
<p>Der Kern besteht aus <b>Protonen</b> (positiv) und <b>Neutronen</b> (neutral), zusammen <b>Nukleonen</b>. Zusammengehalten werden sie von der starken Kernkraft.</p>
$$^{A}_{Z}\mathrm{X}: \quad Z = \text{Protonenzahl (Ordnungszahl)}, \quad A = \text{Massenzahl}, \quad N = A - Z$$
<p>Im neutralen Atom ist die Elektronenzahl gleich $Z$. Das Element wird allein durch $Z$ festgelegt.</p>

<h3>Isotope</h3>
<p>Isotope sind Atome desselben Elements (gleiches $Z$) mit unterschiedlicher Neutronenzahl, z. B. $^{12}_{6}\mathrm{C}$ und $^{14}_{6}\mathrm{C}$ oder $^{235}_{92}\mathrm{U}$ und $^{238}_{92}\mathrm{U}$. Chemisch verhalten sie sich gleich, im Kern können sie sich stark unterscheiden (stabil oder radioaktiv).</p>

<h3>Typische Fehler</h3>
<ul>
<li>Massenzahl = Neutronenzahl angenommen. Richtig: $A = Z + N$.</li>
<li>Isotope mit Ionen verwechselt: Ionen haben eine andere <i>Elektronen</i>zahl.</li>
<li>Rutherfords Ergebnis falsch gedeutet: Gerade dass <i>fast alle</i> Teilchen durchfliegen, zeigt, dass das Atom fast leer ist.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Bausteine des Atomkerns`, b: T`Protonen (positiv) und Neutronen (neutral) = Nukleonen` },
    { l: 1, f: T`Ordnungszahl $Z$`, b: T`Anzahl der Protonen; legt das Element fest` },
    { l: 1, f: T`Massenzahl $A$`, b: T`Anzahl der Nukleonen: $A = Z + N$` },
    { l: 1, f: T`Isotope`, b: T`Atome eines Elements (gleiches $Z$) mit verschiedener Neutronenzahl` },
    { l: 2, f: T`Ergebnis des Rutherford-Versuchs`, b: T`Winziger, positiv geladener Kern mit fast der gesamten Masse; Atom ist fast leer` },
    { l: 2, f: T`Größe von Atom und Kern`, b: T`Atom $\sim 10^{-10}\,\mathrm{m}$, Kern $\sim 10^{-15}\,\mathrm{m}$` },
    { l: 2, f: T`Thomsonsches Atommodell`, b: T`„Rosinenkuchen“: Elektronen in gleichmäßig verteilter positiver Ladung` },
    { l: 2, f: T`Bohrsches Atommodell`, b: T`Elektronen auf festen Bahnen mit bestimmten Energien; erklärt Linienspektren` },
    { l: 3, f: T`Atomare Masseneinheit`, b: T`$1\,\mathrm{u} = 1{,}66\cdot 10^{-27}\,\mathrm{kg}$ (≈ Masse eines Nukleons)` },
  ],
  questions: [
    {
      l: 1,
      q: T`Wie viele Neutronen hat $^{56}_{26}\mathrm{Fe}$?`,
      o: [
        [T`30`, true, T`$N = A - Z = 56 - 26$.`],
        [T`26`, false, T`Das ist die Protonenzahl.`],
        [T`56`, false, T`Das ist die Massenzahl (alle Nukleonen).`],
        [T`82`, false, T`$A + Z$ ergibt keinen Sinn.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Isotope eines Elements haben dieselbe Anzahl an Protonen.`,
      a: true,
      e: T`Richtig: Sie unterscheiden sich nur in der Neutronenzahl.`,
    },
    {
      l: 1,
      q: T`Was legt fest, um welches Element es sich handelt?`,
      o: [
        [T`Die Protonenzahl`, true, T`$Z$ bestimmt die Stellung im Periodensystem.`],
        [T`Die Neutronenzahl`, false, T`Verschiedene Neutronenzahlen ergeben nur verschiedene Isotope.`],
        [T`Die Massenzahl`, false, T`Verschiedene Elemente können dieselbe Massenzahl haben (z. B. $^{14}\mathrm{C}$ und $^{14}\mathrm{N}$).`],
        [T`Die Anzahl der Elektronen`, false, T`Ionen haben eine andere Elektronenzahl, bleiben aber dasselbe Element.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Im Atomkern befinden sich Protonen, Neutronen und Elektronen.`,
      a: false,
      e: T`Falsch: Elektronen befinden sich in der Atomhülle.`,
    },
    {
      l: 2,
      q: T`Was schloss Rutherford daraus, dass fast alle α-Teilchen die Goldfolie ungehindert durchdrangen?`,
      o: [
        [T`Das Atom ist größtenteils leer`, true, T`Nur selten trifft ein α-Teilchen den winzigen Kern.`],
        [T`Gold ist durchsichtig für Teilchen`, false, T`Einige Teilchen wurden stark abgelenkt, die Folie ist also nicht „durchsichtig“.`],
        [T`Die Atome sind massive Kugeln`, false, T`Dann würden viel mehr Teilchen abgelenkt.`],
        [T`α-Teilchen sind ungeladen`, false, T`α-Teilchen sind zweifach positiv geladen.`],
      ],
    },
    {
      l: 2,
      q: T`Warum wurden einige α-Teilchen stark zurückgestreut?`,
      o: [
        [T`Sie trafen fast zentral auf den positiv geladenen, massereichen Kern und wurden abgestoßen`, true, T`Elektrische Abstoßung gleichnamiger Ladungen.`],
        [T`Sie stießen mit Elektronen zusammen`, false, T`Elektronen sind viel zu leicht, um α-Teilchen umzukehren.`],
        [T`Sie wurden von Neutronen angezogen`, false, T`Neutronen sind neutral; Neutronen waren damals noch gar nicht bekannt.`],
        [T`Die Folie war zu dick`, false, T`Die Folie war extrem dünn (wenige hundert Atomlagen).`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`$^{14}_{6}\mathrm{C}$ und $^{14}_{7}\mathrm{N}$ sind Isotope.`,
      a: false,
      e: T`Falsch: Sie haben unterschiedliche Protonenzahlen, also sind es verschiedene Elemente (gleiche Massenzahl: „Isobare“).`,
    },
    {
      l: 2,
      q: T`Wäre ein Atomkern so groß wie eine Kirsche ($1\,\mathrm{cm}$), wie groß wäre etwa das ganze Atom?`,
      o: [
        [T`etwa $1\,\mathrm{km}$`, true, T`Faktor $\approx 10^5$: $1\,\mathrm{cm}\cdot 10^5 = 1\,\mathrm{km}$.`],
        [T`etwa $1\,\mathrm{m}$`, false, T`Faktor 100 ist viel zu klein.`],
        [T`etwa $10\,\mathrm{cm}$`, false, T`Das Atom ist viel größer im Vergleich zum Kern.`],
        [T`etwa $1000\,\mathrm{km}$`, false, T`Faktor $10^8$ ist zu groß.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Ion $^{24}_{12}\mathrm{Mg}^{2+}$: Wie viele Elektronen hat es?`,
      o: [
        [T`10`, true, T`Neutral hätte es 12; zweifach positiv heißt 2 Elektronen weniger.`],
        [T`12`, false, T`Das wäre das neutrale Atom.`],
        [T`14`, false, T`Positive Ionen haben Elektronen abgegeben, nicht aufgenommen.`],
        [T`22`, false, T`$24 - 2$: Massenzahl und Elektronenzahl haben nichts direkt miteinander zu tun.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Mit dem Bohrschen Atommodell lassen sich die Linienspektren von Gasen erklären.`,
      a: true,
      e: T`Richtig: Beim Übergang zwischen Energieniveaus wird Licht genau einer Energie (Frequenz) ausgesandt.`,
    },
  ],
};
