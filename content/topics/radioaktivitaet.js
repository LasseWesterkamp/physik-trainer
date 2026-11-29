const T = String.raw;

export default {
  id: 'radioaktivitaet',
  title: 'Radioaktive Strahlung und Zerfallsgleichungen',
  short: 'Radioaktivität',
  area: 'kern',
  grade: '9/10',
  summary: 'Alpha-, Beta- und Gammastrahlung, Eigenschaften, Nachweis mit dem Zählrohr, Zerfallsgleichungen',
  explain: T`
<h3>Radioaktivität</h3>
<p>Instabile Atomkerne wandeln sich spontan um und senden dabei ionisierende Strahlung aus. Der Zeitpunkt des Zerfalls eines einzelnen Kerns ist <b>zufällig</b> und durch äußere Einflüsse (Temperatur, Druck, chemische Bindung) nicht beeinflussbar.</p>

<h3>Strahlungsarten</h3>
<ul>
<li><b>α-Strahlung</b>: Heliumkerne $^{4}_{2}\mathrm{He}$, zweifach positiv. Stark ionisierend, geringe Reichweite (wenige cm Luft, ein Blatt Papier stoppt sie).</li>
<li><b>β⁻-Strahlung</b>: schnelle Elektronen aus dem Kern (ein Neutron wandelt sich in ein Proton um: $n \to p + e^- + \bar\nu$). Reichweite einige Meter Luft, wenige mm Aluminium.</li>
<li><b>γ-Strahlung</b>: energiereiche elektromagnetische Strahlung, ungeladen. Sehr durchdringend, wird durch dickes Blei oder Beton nur geschwächt.</li>
</ul>
<svg class="fig" viewBox="0 0 340 130" role="img" aria-label="Abschirmung: Papier stoppt Alpha, Aluminium stoppt Beta, Blei schwächt Gamma">
  <rect x="110" y="10" width="6" height="110" class="soft"/><text x="113" y="127" text-anchor="middle" class="small">Papier</text>
  <rect x="190" y="10" width="12" height="110" class="soft"/><text x="196" y="127" text-anchor="middle" class="small">Alu</text>
  <rect x="270" y="10" width="28" height="110" class="solid"/><text x="284" y="127" text-anchor="middle" class="small">Blei</text>
  <path d="M20,30 L108,30" class="c3"/><text x="20" y="24" class="small">α</text>
  <path d="M20,65 L188,65" class="c2"/><text x="20" y="59" class="small">β</text>
  <path d="M20,100 L330,100" class="curve"/><path d="M298,100 L330,100" class="dash"/><text x="20" y="94" class="small">γ</text>
</svg>

<h3>Zerfallsgleichungen</h3>
<p>Massenzahl und Ladung bleiben erhalten (Summe oben und unten links = rechts).</p>
$$\alpha:\; {}^{A}_{Z}\mathrm{X} \to {}^{A-4}_{Z-2}\mathrm{Y} + {}^{4}_{2}\mathrm{He} \qquad \beta^-:\; {}^{A}_{Z}\mathrm{X} \to {}^{A}_{Z+1}\mathrm{Y} + {}^{0}_{-1}e$$
<p>Beispiel: $^{226}_{88}\mathrm{Ra} \to {}^{222}_{86}\mathrm{Rn} + {}^{4}_{2}\mathrm{He}$. Beim γ-Zerfall ändern sich $A$ und $Z$ nicht; der Kern gibt nur Energie ab.</p>

<h3>Nachweis</h3>
<p>Geiger-Müller-Zählrohr: Strahlung ionisiert das Füllgas, es entsteht ein Stromimpuls. Die <b>Nullrate</b> (natürliche Hintergrundstrahlung) muss von Messwerten abgezogen werden.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Beim β⁻-Zerfall die Massenzahl verringert. Sie bleibt gleich; $Z$ steigt um 1.</li>
<li>Gedacht, bestrahlte Gegenstände würden selbst radioaktiv. Durch α-, β-, γ-Strahlung passiert das nicht.</li>
<li>Gedacht, γ-Strahlung lasse sich vollständig abschirmen. Sie wird nur geschwächt.</li>
</ul>`,
  cards: [
    { l: 1, f: T`α-Strahlung`, b: T`Heliumkerne $^{4}_{2}\mathrm{He}$; kurze Reichweite, durch Papier abschirmbar` },
    { l: 1, f: T`β⁻-Strahlung`, b: T`Schnelle Elektronen aus dem Kern; durch wenige mm Aluminium abschirmbar` },
    { l: 1, f: T`γ-Strahlung`, b: T`Energiereiche elektromagnetische Strahlung; sehr durchdringend, durch Blei geschwächt` },
    { l: 1, f: T`Nachweisgerät für radioaktive Strahlung`, b: T`Geiger-Müller-Zählrohr` },
    { l: 2, f: T`α-Zerfall: Änderung von $A$ und $Z$`, b: T`$A - 4$, $Z - 2$` },
    { l: 2, f: T`β⁻-Zerfall: Änderung von $A$ und $Z$`, b: T`$A$ bleibt, $Z + 1$ (Neutron → Proton + Elektron)` },
    { l: 2, f: T`Nullrate`, b: T`Zählrate durch natürliche Umgebungsstrahlung ohne Präparat` },
    { l: 2, f: T`Erhaltungsgrößen bei Kernumwandlungen`, b: T`Massenzahl (Nukleonenzahl) und Ladung` },
    { l: 3, f: T`Ablenkung im Magnetfeld`, b: T`α und β in entgegengesetzte Richtungen (β stärker, da viel leichter); γ wird nicht abgelenkt` },
  ],
  questions: [
    {
      l: 1,
      q: T`Welche Strahlung wird schon von einem Blatt Papier abgeschirmt?`,
      o: [
        [T`α-Strahlung`, true, T`α-Teilchen sind groß, zweifach geladen und geben ihre Energie auf kurzer Strecke ab.`],
        [T`β-Strahlung`, false, T`β durchdringt Papier; man braucht einige mm Aluminium.`],
        [T`γ-Strahlung`, false, T`γ ist sehr durchdringend.`],
        [T`Alle drei`, false, T`Nur α wird von Papier gestoppt.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`γ-Strahlung wird in elektrischen und magnetischen Feldern nicht abgelenkt.`,
      a: true,
      e: T`Richtig: γ-Strahlung ist ungeladen (elektromagnetische Welle).`,
    },
    {
      l: 1,
      q: T`Was ist ein α-Teilchen?`,
      o: [
        [T`Ein Heliumkern aus 2 Protonen und 2 Neutronen`, true, T`$^{4}_{2}\mathrm{He}$.`],
        [T`Ein Elektron`, false, T`Das ist ein β⁻-Teilchen.`],
        [T`Ein Lichtquant`, false, T`Das ist γ-Strahlung.`],
        [T`Ein einzelnes Neutron`, false, T`Neutronenstrahlung ist eine eigene Strahlungsart.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Durch Erhitzen kann man den radioaktiven Zerfall eines Stoffes beschleunigen.`,
      a: false,
      e: T`Falsch: Der Kernzerfall lässt sich durch Temperatur, Druck oder chemische Reaktionen praktisch nicht beeinflussen.`,
    },
    {
      l: 2,
      q: T`$^{238}_{92}\mathrm{U}$ zerfällt durch α-Zerfall. Welcher Kern entsteht?`,
      o: [
        [T`$^{234}_{90}\mathrm{Th}$`, true, T`$A - 4 = 234$, $Z - 2 = 90$ (Thorium).`],
        [T`$^{238}_{93}\mathrm{Np}$`, false, T`Das wäre ein β⁻-Zerfall.`],
        [T`$^{234}_{92}\mathrm{U}$`, false, T`Die Ordnungszahl muss sich um 2 verringern.`],
        [T`$^{236}_{90}\mathrm{Th}$`, false, T`Die Massenzahl sinkt um 4, nicht um 2.`],
      ],
    },
    {
      l: 2,
      q: T`Was passiert im Kern beim β⁻-Zerfall?`,
      o: [
        [T`Ein Neutron wandelt sich in ein Proton um; ein Elektron wird ausgesandt`, true, T`$n \to p + e^- + \bar\nu$: $Z$ steigt um 1, $A$ bleibt.`],
        [T`Ein Elektron aus der Hülle wird herausgeschleudert`, false, T`Das β-Elektron stammt aus dem Kern.`],
        [T`Ein Proton wandelt sich in ein Neutron um`, false, T`Das passiert beim β⁺-Zerfall.`],
        [T`Der Kern gibt ein Heliumteilchen ab`, false, T`Das ist der α-Zerfall.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Beim γ-Zerfall ändern sich Massenzahl und Ordnungszahl nicht.`,
      a: true,
      e: T`Richtig: Der Kern geht nur von einem angeregten in einen energieärmeren Zustand über.`,
    },
    {
      l: 2,
      q: T`Ein Zählrohr misst mit Präparat $340$ Impulse pro Minute, ohne Präparat $25$. Welche Zählrate stammt vom Präparat?`,
      o: [
        [T`$315$ pro Minute`, true, T`Nullrate abziehen: $340 - 25$.`],
        [T`$365$ pro Minute`, false, T`Die Nullrate muss abgezogen, nicht addiert werden.`],
        [T`$340$ pro Minute`, false, T`Die Nullrate wurde nicht berücksichtigt.`],
        [T`$13{,}6$ pro Minute`, false, T`Dividiert statt subtrahiert.`],
      ],
    },
    {
      l: 3,
      q: T`$^{226}_{88}\mathrm{Ra}$ zerfällt nacheinander durch α, α, β⁻. Welche Massenzahl und Ordnungszahl hat der entstehende Kern?`,
      o: [
        [T`$A = 218$, $Z = 85$`, true, T`$226 - 8 = 218$; $88 - 4 + 1 = 85$ (Astat).`],
        [T`$A = 218$, $Z = 84$`, false, T`Der β⁻-Zerfall erhöht $Z$ um 1.`],
        [T`$A = 217$, $Z = 85$`, false, T`Beim β⁻-Zerfall bleibt $A$ gleich.`],
        [T`$A = 222$, $Z = 86$`, false, T`Das ist nach nur einem α-Zerfall (Radon).`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Bestrahlte Lebensmittel werden durch γ-Strahlung selbst radioaktiv.`,
      a: false,
      e: T`Falsch: γ-Strahlung (in den üblichen Energien) wandelt keine Kerne um; die Lebensmittel werden nicht radioaktiv.`,
    },
  ],
};
