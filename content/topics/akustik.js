const T = String.raw;

export default {
  id: 'akustik',
  title: 'Schall, Frequenz und Amplitude',
  short: 'Akustik',
  area: 'owa',
  grade: '7/8',
  summary: 'Schallentstehung und -ausbreitung, Tonhöhe und Lautstärke, Schallgeschwindigkeit, Wellenlänge, Echo',
  explain: T`
<h3>Schallentstehung und -ausbreitung</h3>
<p>Schall entsteht durch <b>schwingende Körper</b> (Saite, Stimmbänder, Lautsprechermembran). Er breitet sich als Druckwelle in einem Medium aus (Luft, Wasser, Festkörper), im Vakuum <b>nicht</b>.</p>
<p>Schallgeschwindigkeit: Luft (20 °C) $c \approx 343\,\mathrm{\tfrac{m}{s}}$, Wasser $\approx 1480\,\mathrm{\tfrac{m}{s}}$, Stahl $\approx 5000\,\mathrm{\tfrac{m}{s}}$.</p>

<h3>Frequenz und Amplitude</h3>
<svg class="fig" viewBox="0 0 330 150" role="img" aria-label="Zwei Schwingungen: hoher leiser und tiefer lauter Ton">
  <line x1="10" y1="40" x2="320" y2="40" class="thin"/>
  <path d="M10,40 Q20,25 30,40 T50,40 T70,40 T90,40 T110,40 T130,40 T150,40 T170,40 T190,40 T210,40 T230,40 T250,40 T270,40 T290,40 T310,40" class="curve"/>
  <text x="10" y="12" class="small">hoher, leiser Ton (große Frequenz, kleine Amplitude)</text>
  <line x1="10" y1="110" x2="320" y2="110" class="thin"/>
  <path d="M10,110 Q40,70 70,110 T130,110 T190,110 T250,110 T310,110" class="c2"/>
  <text x="10" y="145" class="small">tiefer, lauter Ton (kleine Frequenz, große Amplitude)</text>
</svg>
<ul>
<li><b>Frequenz</b> $f = \dfrac{1}{T}$ (Schwingungen pro Sekunde, Hertz) bestimmt die <b>Tonhöhe</b>. Hörbereich des Menschen: ca. $16\,\mathrm{Hz}$ bis $20\,\mathrm{kHz}$. Darüber Ultraschall, darunter Infraschall.</li>
<li><b>Amplitude</b> (maximale Auslenkung) bestimmt die <b>Lautstärke</b>; gemessen wird der Schallpegel in Dezibel (dB). +10 dB ≈ doppelt so laut empfunden.</li>
<li>Ton: reine Sinusschwingung; Klang: Grundton plus Obertöne; Geräusch: unregelmäßig.</li>
</ul>

<h3>Wellenlänge und Echo</h3>
$$c = \lambda\cdot f \qquad s_\text{Echo} = \frac{c\cdot t}{2}$$

<h3>Typische Fehler</h3>
<ul>
<li>Lautstärke mit Tonhöhe verwechselt.</li>
<li>Beim Echo den Faktor ½ vergessen (der Schall läuft hin <i>und</i> zurück).</li>
<li>„Im Weltraum hört man Explosionen.“ Ohne Medium gibt es keinen Schall.</li>
<li>Gedacht, hohe Töne seien schneller. Die Schallgeschwindigkeit hängt nicht von der Frequenz ab.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Wie entsteht Schall?`, b: T`Durch schwingende Körper; Ausbreitung als Druckwelle in einem Medium` },
    { l: 1, f: T`Frequenz bestimmt …`, b: T`… die Tonhöhe` },
    { l: 1, f: T`Amplitude bestimmt …`, b: T`… die Lautstärke` },
    { l: 1, f: T`Schallgeschwindigkeit in Luft`, b: T`ca. $343\,\mathrm{\tfrac{m}{s}}$ (bei 20 °C)` },
    { l: 2, f: T`Hörbereich des Menschen`, b: T`ca. $16\,\mathrm{Hz}$ bis $20\,\mathrm{kHz}$` },
    { l: 2, f: T`Frequenz und Periodendauer`, b: T`$f = \dfrac{1}{T}$` },
    { l: 2, f: T`Wellengleichung`, b: T`$c = \lambda\cdot f$` },
    { l: 2, f: T`Entfernung beim Echo`, b: T`$s = \dfrac{c\cdot t}{2}$` },
    { l: 3, f: T`Ton, Klang, Geräusch`, b: T`Ton: Sinusschwingung; Klang: Grundton + Obertöne; Geräusch: unregelmäßige Schwingung` },
  ],
  questions: [
    {
      l: 1,
      q: T`Warum kann man auf dem Mond keine Schallwellen hören?`,
      o: [
        [T`Es gibt dort keine Luft, die den Schall weiterleitet`, true, T`Schall braucht ein Medium.`],
        [T`Die Schwerkraft ist zu klein`, false, T`Die Schwerkraft hat nichts mit der Schallausbreitung zu tun.`],
        [T`Es ist zu kalt`, false, T`Die Temperatur ändert die Schallgeschwindigkeit, verhindert aber nicht die Ausbreitung.`],
        [T`Der Schall ist dort zu schnell`, false, T`Ohne Medium gibt es überhaupt keinen Schall.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Je größer die Frequenz, desto höher ist der Ton.`,
      a: true,
      e: T`Richtig: Die Frequenz bestimmt die Tonhöhe.`,
    },
    {
      l: 1,
      q: T`Eine Gitarrensaite wird stärker angeschlagen. Was ändert sich?`,
      o: [
        [T`Die Amplitude, der Ton wird lauter`, true, T`Die Tonhöhe bleibt gleich.`],
        [T`Die Frequenz, der Ton wird höher`, false, T`Die Frequenz hängt von Länge, Spannung und Masse der Saite ab, nicht von der Stärke des Anschlags.`],
        [T`Die Schallgeschwindigkeit`, false, T`Die hängt vom Medium ab.`],
        [T`Nichts`, false, T`Die Lautstärke ändert sich.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ultraschall hat eine Frequenz unterhalb von $16\,\mathrm{Hz}$.`,
      a: false,
      e: T`Falsch: Ultraschall liegt oberhalb von $20\,\mathrm{kHz}$; unterhalb von $16\,\mathrm{Hz}$ liegt Infraschall.`,
    },
    {
      l: 2,
      q: T`Ein Ton hat die Frequenz $440\,\mathrm{Hz}$. Wie groß ist seine Wellenlänge in Luft ($343\,\mathrm{m/s}$)?`,
      o: [
        [T`ca. $78\,\mathrm{cm}$`, true, T`$\lambda = c/f = 343/440\,\mathrm{m} \approx 0{,}78\,\mathrm{m}$.`],
        [T`ca. $1{,}28\,\mathrm{m}$`, false, T`$f/c$ statt $c/f$ und falsch gedeutet.`],
        [T`ca. $151\,\mathrm{km}$`, false, T`$c\cdot f$ statt $c/f$.`],
        [T`$440\,\mathrm{m}$`, false, T`Frequenz und Wellenlänge verwechselt.`],
      ],
    },
    {
      l: 2,
      q: T`Nach einem Ruf hört man das Echo von einer Felswand nach $2\,\mathrm{s}$. Wie weit ist die Wand entfernt?`,
      o: [
        [T`ca. $343\,\mathrm{m}$`, true, T`$s = 343\cdot 2/2$.`],
        [T`ca. $686\,\mathrm{m}$`, false, T`Hin- und Rückweg nicht berücksichtigt.`],
        [T`ca. $172\,\mathrm{m}$`, false, T`Durch 4 geteilt.`],
        [T`ca. $2\,\mathrm{km}$`, false, T`Viel zu groß.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Ein Schallpegel von $90\,\mathrm{dB}$ wird etwa doppelt so laut empfunden wie $80\,\mathrm{dB}$.`,
      a: true,
      e: T`Richtig: +10 dB entsprechen etwa einer Verdopplung der empfundenen Lautstärke (und der zehnfachen Schallintensität).`,
    },
    {
      l: 2,
      q: T`Ein Oszilloskop zeigt eine Periodendauer von $2\,\mathrm{ms}$. Welche Frequenz hat der Ton?`,
      o: [
        [T`$500\,\mathrm{Hz}$`, true, T`$f = 1/T = 1/0{,}002\,\mathrm{s}$.`],
        [T`$2\,\mathrm{Hz}$`, false, T`ms nicht umgerechnet und Kehrwert vergessen.`],
        [T`$0{,}5\,\mathrm{Hz}$`, false, T`$1/2$ gerechnet, ohne die Millisekunden zu berücksichtigen.`],
        [T`$2000\,\mathrm{Hz}$`, false, T`Mit $T = 0{,}5\,\mathrm{ms}$ verwechselt.`],
      ],
    },
    {
      l: 3,
      q: T`Warum hört man bei einem Gewitter den Donner erst nach dem Blitz?`,
      o: [
        [T`Licht ist fast eine Million Mal schneller als Schall`, true, T`Der Blitz ist praktisch sofort zu sehen, der Donner braucht ca. 3 s pro km.`],
        [T`Der Donner entsteht später als der Blitz`, false, T`Beide entstehen gleichzeitig; der Donner ist die Druckwelle der erhitzten Luft.`],
        [T`Schall wird von Wolken aufgehalten`, false, T`Die Verzögerung kommt von der Laufzeit.`],
        [T`Hohe Töne kommen zuerst an`, false, T`Die Schallgeschwindigkeit hängt praktisch nicht von der Frequenz ab.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Schall breitet sich in Wasser schneller aus als in Luft.`,
      a: true,
      e: T`Richtig: In Wasser etwa $1480\,\mathrm{m/s}$, also gut viermal so schnell wie in Luft.`,
    },
  ],
};
