const T = String.raw;

export default {
  id: 'energie-mechanik',
  title: 'Energieerhaltung in der Mechanik',
  short: 'Energieerhaltung',
  area: 'k11',
  grade: '11',
  summary: 'Mechanische Energieformen, Energieerhaltungssatz mit und ohne Reibung, Arbeit, Leistung P = F·v',
  explain: T`
<h3>Mechanische Energieformen</h3>
$$E_\text{pot} = m g h \qquad E_\text{kin} = \tfrac12 m v^2 \qquad E_\text{Spann} = \tfrac12 D s^2$$
<p>Die Höhe $h$ wird von einem frei gewählten Nullniveau aus gemessen. Nur Energie<i>differenzen</i> sind physikalisch eindeutig.</p>

<h3>Energieerhaltungssatz</h3>
<p>In einem abgeschlossenen System ohne Reibung bleibt die mechanische Energie konstant:</p>
$$E_\text{pot,1} + E_\text{kin,1} + E_\text{Sp,1} = E_\text{pot,2} + E_\text{kin,2} + E_\text{Sp,2}$$
<p>Mit Reibung wird ein Teil in thermische Energie umgewandelt: $E_\text{mech,1} = E_\text{mech,2} + W_R$ mit $W_R = F_R\cdot s$.</p>
<svg class="fig" viewBox="0 0 330 160" role="img" aria-label="Achterbahn mit Energieumwandlung von Höhen- in Bewegungsenergie">
  <path d="M10,30 C60,30 80,140 150,140 C210,140 220,70 260,70 C290,70 300,110 320,110" class="curve"/>
  <circle cx="20" cy="30" r="6" class="fill2"/><text x="28" y="22" class="small">Lageenergie maximal, v = 0</text>
  <circle cx="150" cy="140" r="6" class="fill2"/><text x="160" y="128" class="small">Bewegungsenergie maximal</text>
  <line x1="10" y1="146" x2="320" y2="146" class="dash"/><text x="300" y="140" class="small">h = 0</text>
</svg>

<h3>Arbeit</h3>
<p>Wirkt eine konstante Kraft unter dem Winkel $\varphi$ zum Weg: $W = F\cdot s\cdot\cos\varphi$. Steht die Kraft senkrecht zum Weg, wird keine Arbeit verrichtet. Arbeit ist übertragene Energie: $W = \Delta E$.</p>

<h3>Leistung</h3>
$$P = \frac{W}{t} = \frac{\Delta E}{t} \qquad \text{bei konstanter Geschwindigkeit: } P = F\cdot v$$

<h3>Typische Fehler</h3>
<ul>
<li>Bei der Spannenergie $D\cdot s$ statt $\tfrac12 D s^2$ verwendet.</li>
<li>Vergessen, dass am höchsten Punkt eines schiefen Wurfs noch kinetische Energie vorhanden ist.</li>
<li>Bei Reibung den Energieerhaltungssatz „verletzt“ gesehen. Die Energie steckt in der thermischen Energie.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Spannenergie einer Feder`, b: T`$E = \tfrac12 D s^2$` },
    { l: 1, f: T`Energieerhaltung ohne Reibung`, b: T`$E_\text{pot} + E_\text{kin} + E_\text{Sp}$ = konstant` },
    { l: 2, f: T`Arbeit bei schräg wirkender Kraft`, b: T`$W = F\cdot s\cdot\cos\varphi$` },
    { l: 2, f: T`Leistung bei konstanter Geschwindigkeit`, b: T`$P = F\cdot v$` },
    { l: 2, f: T`Reibungsarbeit`, b: T`$W_R = F_R\cdot s = \mu F_N\cdot s$` },
    { l: 2, f: T`Energiebilanz mit Reibung`, b: T`$E_\text{mech,Anfang} = E_\text{mech,Ende} + W_R$` },
    { l: 2, f: T`Arbeit einer Kraft senkrecht zum Weg`, b: T`$W = 0$ (z. B. Gewichtskraft bei waagerechter Bewegung)` },
    { l: 3, f: T`Federpistole senkrecht nach oben: Steighöhe`, b: T`$\tfrac12 D s^2 = m g h \Rightarrow h = \dfrac{D s^2}{2 m g}$` },
    { l: 3, f: T`Mindesthöhe für einen Looping (Radius $r$, reibungsfrei)`, b: T`$h = 2{,}5\,r$ (oben muss $v^2 \ge g r$ sein)` },
  ],
  questions: [
    {
      l: 1,
      q: T`Eine Feder ($D = 200\,\mathrm{N/m}$) wird um $10\,\mathrm{cm}$ gespannt. Welche Spannenergie hat sie?`,
      o: [
        [T`$1\,\mathrm{J}$`, true, T`$E = \tfrac12\cdot 200\cdot 0{,}1^2 = 1\,\mathrm{J}$.`],
        [T`$20\,\mathrm{J}$`, false, T`$D\cdot s$: Faktor $\tfrac12$ und Quadrat fehlen.`],
        [T`$2\,\mathrm{J}$`, false, T`Faktor $\tfrac12$ vergessen.`],
        [T`$10\,000\,\mathrm{J}$`, false, T`cm nicht in m umgerechnet.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Pendel schwingt (ohne Reibung) immer wieder auf dieselbe Höhe zurück.`,
      a: true,
      e: T`Richtig: Die mechanische Energie bleibt erhalten; im Umkehrpunkt ist sie vollständig Lageenergie.`,
    },
    {
      l: 1,
      q: T`Wo hat eine Achterbahn-Gondel (ohne Reibung) die größte Geschwindigkeit?`,
      o: [
        [T`Am tiefsten Punkt der Bahn`, true, T`Dort ist $E_\text{pot}$ minimal, also $E_\text{kin}$ maximal.`],
        [T`Am höchsten Punkt`, false, T`Dort ist die Lageenergie am größten und die Bewegungsenergie am kleinsten.`],
        [T`Überall gleich`, false, T`Die Energieformen wandeln sich ineinander um.`],
        [T`Am Ende der Fahrt`, false, T`Das hängt nur von der Höhe ab, nicht von der Position auf der Strecke.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Beim Tragen eines Koffers über einen waagerechten Flur verrichtet man (physikalisch) keine Arbeit am Koffer.`,
      a: true,
      e: T`Richtig: Die Haltekraft wirkt senkrecht zum Weg ($\cos 90^\circ = 0$); Höhe und Geschwindigkeit des Koffers bleiben gleich.`,
    },
    {
      l: 2,
      q: T`Ein Auto fährt mit $20\,\mathrm{m/s}$ gegen eine Fahrwiderstandskraft von $600\,\mathrm{N}$. Welche Leistung muss der Motor abgeben?`,
      o: [
        [T`$12\,\mathrm{kW}$`, true, T`$P = F\cdot v = 600\cdot 20\,\mathrm{W}$.`],
        [T`$30\,\mathrm{W}$`, false, T`$F/v$ statt $F\cdot v$.`],
        [T`$1{,}2\,\mathrm{kW}$`, false, T`Faktor 10 vertan.`],
        [T`$120\,\mathrm{kW}$`, false, T`Faktor 10 vertan.`],
      ],
    },
    {
      l: 2,
      q: T`Ein Wagen rollt mit Reibung einen Hügel hinunter. Was gilt für seine Geschwindigkeit unten im Vergleich zum reibungsfreien Fall?`,
      o: [
        [T`Sie ist kleiner, weil ein Teil der Energie in Wärme umgewandelt wird`, true, T`$\tfrac12 mv^2 = mgh - W_R$.`],
        [T`Sie ist gleich`, false, T`Die Reibungsarbeit fehlt dann in der kinetischen Energie.`],
        [T`Sie ist größer`, false, T`Reibung bremst immer.`],
        [T`Er kommt gar nicht unten an`, false, T`Bei kleiner Reibung rollt er trotzdem hinunter.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Die Lageenergie eines Körpers hat einen eindeutig festgelegten Wert, unabhängig vom Nullniveau.`,
      a: false,
      e: T`Falsch: $h$ wird von einem frei gewählten Nullniveau gemessen. Eindeutig sind nur Energiedifferenzen.`,
    },
    {
      l: 2,
      q: T`Ein Körper wird mit $50\,\mathrm{N}$ unter $60^\circ$ zur Bewegungsrichtung $4\,\mathrm{m}$ weit gezogen. Welche Arbeit wird verrichtet?`,
      o: [
        [T`$100\,\mathrm{J}$`, true, T`$W = 50\cdot 4\cdot\cos 60^\circ = 100\,\mathrm{J}$.`],
        [T`$200\,\mathrm{J}$`, false, T`Winkel nicht berücksichtigt.`],
        [T`$173\,\mathrm{J}$`, false, T`$\sin$ statt $\cos$ verwendet.`],
        [T`$0\,\mathrm{J}$`, false, T`Nur bei $90^\circ$ wäre die Arbeit null.`],
      ],
    },
    {
      l: 3,
      q: T`Aus welcher Mindesthöhe muss ein Wagen reibungsfrei starten, um einen Looping mit $r = 4\,\mathrm{m}$ zu durchfahren?`,
      o: [
        [T`$10\,\mathrm{m}$`, true, T`$h = 2{,}5\,r$: oben $v^2 = gr$, Energie: $mgh = mg\cdot 2r + \tfrac12 m g r$.`],
        [T`$8\,\mathrm{m}$`, false, T`$2r$ reicht nicht: Der Wagen hätte oben keine Geschwindigkeit und würde herunterfallen.`],
        [T`$4\,\mathrm{m}$`, false, T`Das ist nur der Radius.`],
        [T`$12\,\mathrm{m}$`, false, T`$3r$ ist mehr als nötig.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Ein Körper wird von derselben Höhe einmal senkrecht und einmal über eine reibungsfreie Rampe nach unten gebracht. Er kommt beide Male gleich schnell unten an.`,
      a: true,
      e: T`Richtig: Ohne Reibung hängt die Endgeschwindigkeit nur vom Höhenunterschied ab ($v = \sqrt{2gh}$), nicht vom Weg.`,
    },
  ],
};
