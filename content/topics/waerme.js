const T = String.raw;

export default {
  id: 'waerme',
  title: 'Wärme, Wärmekapazität und Wärmeübertragung',
  short: 'Wärme',
  area: 'owa',
  grade: '9/10',
  summary: 'Thermische Energie, spezifische Wärmekapazität, Mischungstemperatur, Schmelz- und Verdampfungswärme, Wärmetransport',
  explain: T`
<h3>Wärme und thermische Energie</h3>
<p><b>Wärme</b> $Q$ ist Energie, die aufgrund eines Temperaturunterschieds von einem Körper auf einen anderen übertragen wird, immer vom wärmeren zum kälteren Körper. Einheit: Joule.</p>

<h3>Spezifische Wärmekapazität</h3>
$$Q = c\cdot m\cdot\Delta T$$
<p>$c$ gibt an, wie viel Energie nötig ist, um $1\,\mathrm{kg}$ eines Stoffes um $1\,\mathrm{K}$ zu erwärmen. Wasser hat mit $c_W = 4{,}19\,\mathrm{\tfrac{kJ}{kg\,K}}$ einen besonders großen Wert (Wärmespeicher, mildes Küstenklima). Zum Vergleich: Aluminium $0{,}90$, Eisen $0{,}45$, Kupfer $0{,}38\,\mathrm{\tfrac{kJ}{kg\,K}}$.</p>

<h3>Phasenübergänge</h3>
<p>Beim Schmelzen und Verdampfen wird Energie aufgenommen, ohne dass die Temperatur steigt: $Q = q_s\cdot m$ bzw. $Q = q_v\cdot m$. Wasser: $q_s = 334\,\mathrm{\tfrac{kJ}{kg}}$, $q_v = 2257\,\mathrm{\tfrac{kJ}{kg}}$.</p>
<svg class="fig" viewBox="0 0 320 170" role="img" aria-label="Temperatur-Zeit-Diagramm beim Erhitzen von Eis mit zwei waagerechten Plateaus">
  <line x1="40" y1="150" x2="300" y2="150" class="axis"/><line x1="40" y1="150" x2="40" y2="10" class="axis"/>
  <path d="M40,140 L70,110 L120,110 L160,50 L250,50 L285,20" class="curve"/>
  <text x="70" y="104" class="small">Schmelzen (0 °C)</text><text x="168" y="44" class="small">Sieden (100 °C)</text>
  <text x="10" y="18" class="lbl">ϑ</text><text x="288" y="166" class="lbl">t</text>
</svg>

<h3>Mischungstemperatur</h3>
<p>Ohne Verluste gibt der wärmere Körper so viel Wärme ab, wie der kältere aufnimmt:</p>
$$c_1 m_1 (\vartheta_1 - \vartheta_M) = c_2 m_2 (\vartheta_M - \vartheta_2)$$

<h3>Wärmeübertragung</h3>
<ul>
<li><b>Wärmeleitung</b>: Energie wird von Teilchen zu Teilchen weitergegeben (Metalle leiten gut, Luft und Styropor schlecht).</li>
<li><b>Wärmeströmung (Konvektion)</b>: Erwärmtes Material strömt selbst (Heizkörper, Meeresströmungen). Nur in Flüssigkeiten und Gasen.</li>
<li><b>Wärmestrahlung</b>: Infrarotstrahlung, auch durch das Vakuum (Sonne).</li>
</ul>

<h3>Typische Fehler</h3>
<ul>
<li>Masse in g statt kg eingesetzt, wenn $c$ in $\mathrm{J/(kg\,K)}$ gegeben ist.</li>
<li>„Kälte fließt“: Es fließt immer Energie vom warmen zum kalten Körper.</li>
<li>Bei der Mischungstemperatur Vorzeichen verwechselt oder einfach den Mittelwert gebildet (gilt nur bei gleichen $c\cdot m$).</li>
</ul>`,
  cards: [
    { l: 1, f: T`Richtung der Wärmeübertragung`, b: T`Immer vom wärmeren zum kälteren Körper` },
    { l: 1, f: T`Drei Arten der Wärmeübertragung`, b: T`Wärmeleitung, Wärmeströmung (Konvektion), Wärmestrahlung` },
    { l: 1, f: T`Grundgleichung der Wärmelehre`, b: T`$Q = c\cdot m\cdot\Delta T$` },
    { l: 2, f: T`Spezifische Wärmekapazität von Wasser`, b: T`$c_W = 4{,}19\,\mathrm{\tfrac{kJ}{kg\,K}}$` },
    { l: 2, f: T`Welche Wärmeübertragung funktioniert im Vakuum?`, b: T`Nur die Wärmestrahlung` },
    { l: 2, f: T`Spezifische Schmelzwärme von Eis`, b: T`$q_s = 334\,\mathrm{\tfrac{kJ}{kg}}$` },
    { l: 2, f: T`Energiebilanz bei Mischung (ohne Verluste)`, b: T`Abgegebene Wärme = aufgenommene Wärme` },
    { l: 3, f: T`Spezifische Verdampfungswärme von Wasser`, b: T`$q_v = 2257\,\mathrm{\tfrac{kJ}{kg}}$` },
    { l: 3, f: T`Mischungstemperatur zweier Wassermengen`, b: T`$\vartheta_M = \dfrac{m_1\vartheta_1 + m_2\vartheta_2}{m_1 + m_2}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Wie gelangt die Energie der Sonne zur Erde?`,
      o: [
        [T`Durch Wärmestrahlung`, true, T`Nur Strahlung kann sich durch das Vakuum des Weltraums ausbreiten.`],
        [T`Durch Wärmeleitung`, false, T`Dafür bräuchte es Materie zwischen Sonne und Erde.`],
        [T`Durch Wärmeströmung`, false, T`Strömung braucht ein Medium (Flüssigkeit oder Gas).`],
        [T`Durch Schall`, false, T`Schall transportiert kaum Energie und breitet sich nicht im Vakuum aus.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Metalllöffel in heißem Tee wird schnell warm, weil Metall die Wärme gut leitet.`,
      a: true,
      e: T`Richtig: Metalle sind gute Wärmeleiter (freie Elektronen).`,
    },
    {
      l: 1,
      q: T`Warum fühlt sich Metall bei Raumtemperatur kälter an als Holz?`,
      o: [
        [T`Metall leitet die Wärme der Hand schneller ab`, true, T`Beide haben dieselbe Temperatur; das Metall entzieht der Haut schneller Energie.`],
        [T`Metall ist kälter als Holz`, false, T`Nach längerer Zeit im Raum haben beide Raumtemperatur.`],
        [T`Metall gibt Kälte ab`, false, T`Es gibt keine „Kälte“, die fließt; Energie fließt von der Hand ins Metall.`],
        [T`Holz erzeugt Wärme`, false, T`Holz erzeugt keine Wärme; es leitet nur schlecht.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Heizkörper erwärmt einen Raum vor allem durch Wärmeströmung (Konvektion).`,
      a: true,
      e: T`Richtig: Die erwärmte Luft steigt auf, kühlt ab und sinkt wieder. So entsteht eine Luftwalze.`,
    },
    {
      l: 2,
      q: T`Wie viel Energie braucht man, um $2\,\mathrm{kg}$ Wasser um $10\,\mathrm{K}$ zu erwärmen?`,
      o: [
        [T`ca. $84\,\mathrm{kJ}$`, true, T`$Q = 4{,}19\cdot 2\cdot 10\,\mathrm{kJ} \approx 83{,}8\,\mathrm{kJ}$.`],
        [T`ca. $8{,}4\,\mathrm{kJ}$`, false, T`Faktor 10 vergessen.`],
        [T`ca. $84\,\mathrm{J}$`, false, T`kJ und J verwechselt.`],
        [T`ca. $21\,\mathrm{kJ}$`, false, T`Durch 2 geteilt statt multipliziert.`],
      ],
    },
    {
      l: 2,
      q: T`Warum ist das Klima an Küsten milder als im Landesinneren?`,
      o: [
        [T`Wasser hat eine große spezifische Wärmekapazität und speichert viel Energie`, true, T`Es erwärmt sich im Sommer langsam und gibt im Winter lange Wärme ab.`],
        [T`Weil es dort mehr regnet`, false, T`Regen ist nicht der Hauptgrund für die ausgeglichenen Temperaturen.`],
        [T`Weil Wasser die Sonne reflektiert`, false, T`Wasser reflektiert eher wenig; entscheidend ist die Wärmespeicherung.`],
        [T`Weil der Wind immer vom Meer kommt`, false, T`Der Wind spielt mit, die Ursache ist aber die große Wärmekapazität des Wassers.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Mischt man $1\,\mathrm{kg}$ Wasser von $20\,{}^\circ\mathrm{C}$ mit $1\,\mathrm{kg}$ Wasser von $60\,{}^\circ\mathrm{C}$, ergibt sich (ohne Verluste) $40\,{}^\circ\mathrm{C}$.`,
      a: true,
      e: T`Richtig: Gleiche Massen desselben Stoffes → arithmetisches Mittel.`,
    },
    {
      l: 2,
      q: T`Eis von $0\,{}^\circ\mathrm{C}$ wird erwärmt, bis es geschmolzen ist. Was passiert mit der Temperatur währenddessen?`,
      o: [
        [T`Sie bleibt bei $0\,{}^\circ\mathrm{C}$`, true, T`Die Energie wird zum Aufbrechen der Gitterstruktur verwendet (Schmelzwärme).`],
        [T`Sie steigt gleichmäßig an`, false, T`Erst wenn alles geschmolzen ist, steigt die Temperatur wieder.`],
        [T`Sie sinkt`, false, T`Bei Energiezufuhr sinkt die Temperatur nicht.`],
        [T`Sie springt sofort auf $4\,{}^\circ\mathrm{C}$`, false, T`$4\,{}^\circ\mathrm{C}$ ist nur die Temperatur der größten Dichte von Wasser.`],
      ],
    },
    {
      l: 3,
      q: T`$200\,\mathrm{g}$ Wasser von $80\,{}^\circ\mathrm{C}$ werden mit $300\,\mathrm{g}$ Wasser von $20\,{}^\circ\mathrm{C}$ gemischt. Mischungstemperatur (ohne Verluste)?`,
      o: [
        [T`$44\,{}^\circ\mathrm{C}$`, true, T`$\vartheta_M = (0{,}2\cdot 80 + 0{,}3\cdot 20)/0{,}5 = 22/0{,}5 = 44$.`],
        [T`$50\,{}^\circ\mathrm{C}$`, false, T`Einfacher Mittelwert, ohne die verschiedenen Massen zu berücksichtigen.`],
        [T`$56\,{}^\circ\mathrm{C}$`, false, T`Massen vertauscht.`],
        [T`$100\,{}^\circ\mathrm{C}$`, false, T`Temperaturen addiert; die Mischung kann nicht wärmer werden als der wärmste Teil.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Um $1\,\mathrm{kg}$ Wasser von $100\,{}^\circ\mathrm{C}$ vollständig zu verdampfen, braucht man mehr Energie als um es von $0\,{}^\circ\mathrm{C}$ auf $100\,{}^\circ\mathrm{C}$ zu erwärmen.`,
      a: true,
      e: T`Richtig: $2257\,\mathrm{kJ}$ gegenüber $419\,\mathrm{kJ}$, also mehr als das Fünffache.`,
    },
  ],
};
