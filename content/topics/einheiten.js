const T = String.raw;

export default {
  id: 'einheiten',
  title: 'Größen, Einheiten und Zehnerpotenzen',
  short: 'Einheiten',
  area: 'grund',
  grade: '5/6',
  summary: 'Physikalische Größen, SI-Einheiten, Vorsätze, Umrechnen, wissenschaftliche Schreibweise',
  explain: T`
<h3>Physikalische Größe = Zahlenwert · Einheit</h3>
<p>Beispiel: $s = 4{,}5\,\mathrm{km}$. Größe $s$ (Formelzeichen kursiv), Zahlenwert $4{,}5$, Einheit $\mathrm{km}$. Ohne Einheit ist eine Angabe physikalisch wertlos.</p>

<h3>SI-Basiseinheiten (Auswahl)</h3>
<ul>
<li>Länge: Meter $\mathrm{m}$ · Masse: Kilogramm $\mathrm{kg}$ · Zeit: Sekunde $\mathrm{s}$</li>
<li>Stromstärke: Ampere $\mathrm{A}$ · Temperatur: Kelvin $\mathrm{K}$ · Stoffmenge: Mol $\mathrm{mol}$</li>
</ul>
<p>Abgeleitete Einheiten: $1\,\mathrm{N} = 1\,\mathrm{\tfrac{kg\,m}{s^2}}$, $1\,\mathrm{J} = 1\,\mathrm{N\,m}$, $1\,\mathrm{W} = 1\,\mathrm{\tfrac{J}{s}}$, $1\,\mathrm{Pa} = 1\,\mathrm{\tfrac{N}{m^2}}$.</p>

<h3>Vorsätze</h3>
<svg class="fig" viewBox="0 0 360 70" role="img" aria-label="Zahlenstrahl der Vorsätze von nano bis Giga">
  <line x1="10" y1="35" x2="350" y2="35" class="axis"/>
  <g text-anchor="middle">
    <line x1="25" y1="29" x2="25" y2="41" class="axis"/><text x="25" y="22">n</text><text x="25" y="58" class="small">10⁻⁹</text>
    <line x1="70" y1="29" x2="70" y2="41" class="axis"/><text x="70" y="22">µ</text><text x="70" y="58" class="small">10⁻⁶</text>
    <line x1="115" y1="29" x2="115" y2="41" class="axis"/><text x="115" y="22">m</text><text x="115" y="58" class="small">10⁻³</text>
    <line x1="150" y1="29" x2="150" y2="41" class="axis"/><text x="150" y="22">c</text><text x="150" y="58" class="small">10⁻²</text>
    <line x1="185" y1="29" x2="185" y2="41" class="axis"/><text x="185" y="22">–</text><text x="185" y="58" class="small">10⁰</text>
    <line x1="225" y1="29" x2="225" y2="41" class="axis"/><text x="225" y="22">k</text><text x="225" y="58" class="small">10³</text>
    <line x1="275" y1="29" x2="275" y2="41" class="axis"/><text x="275" y="22">M</text><text x="275" y="58" class="small">10⁶</text>
    <line x1="325" y1="29" x2="325" y2="41" class="axis"/><text x="325" y="22">G</text><text x="325" y="58" class="small">10⁹</text>
  </g>
</svg>
<p>nano $10^{-9}$, mikro $10^{-6}$, milli $10^{-3}$, zenti $10^{-2}$, dezi $10^{-1}$, kilo $10^{3}$, Mega $10^{6}$, Giga $10^{9}$.</p>

<h3>Umrechnen</h3>
<ul>
<li>Länge: $1\,\mathrm{km} = 1000\,\mathrm{m}$, $1\,\mathrm{m} = 100\,\mathrm{cm}$</li>
<li>Fläche: Faktor quadrieren! $1\,\mathrm{m^2} = 100^2\,\mathrm{cm^2} = 10\,000\,\mathrm{cm^2}$</li>
<li>Volumen: Faktor hoch drei! $1\,\mathrm{m^3} = 1000\,\mathrm{dm^3} = 1000\,\mathrm{l}$, $1\,\mathrm{cm^3} = 1\,\mathrm{ml}$</li>
<li>Zeit: $1\,\mathrm{h} = 60\,\mathrm{min} = 3600\,\mathrm{s}$</li>
<li>Geschwindigkeit: $1\,\mathrm{\tfrac{m}{s}} = 3{,}6\,\mathrm{\tfrac{km}{h}}$</li>
</ul>
<p>Trick: Einheit als Faktor behandeln und ersetzen, z. B. $72\,\mathrm{\tfrac{km}{h}} = 72\cdot\dfrac{1000\,\mathrm{m}}{3600\,\mathrm{s}} = 20\,\mathrm{\tfrac{m}{s}}$.</p>

<h3>Wissenschaftliche Schreibweise</h3>
<p>$Zahl = a\cdot 10^n$ mit $1 \le a < 10$. Beispiel: $0{,}00042\,\mathrm{m} = 4{,}2\cdot 10^{-4}\,\mathrm{m}$. Beim Multiplizieren Exponenten addieren, beim Dividieren subtrahieren.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Flächen und Volumen mit dem Längenfaktor umgerechnet ($1\,\mathrm{m^2} \ne 100\,\mathrm{cm^2}$).</li>
<li>Groß-/Kleinschreibung verwechselt: $\mathrm{m}$ (milli) vs. $\mathrm{M}$ (Mega), $\mathrm{mW}$ vs. $\mathrm{MW}$.</li>
<li>Gramm statt Kilogramm in Formeln eingesetzt: Die SI-Einheit der Masse ist das Kilogramm.</li>
<li>Beim Umrechnen in die falsche Richtung multipliziert: kleinere Einheit → größere Zahl.</li>
</ul>`,
  cards: [
    { l: 1, f: T`SI-Einheit der Masse`, b: T`Kilogramm, $\mathrm{kg}$` },
    { l: 1, f: T`Vorsatz „milli“`, b: T`$\mathrm{m} = 10^{-3}$, z. B. $1\,\mathrm{mm} = 10^{-3}\,\mathrm{m}$` },
    { l: 1, f: T`Vorsatz „mikro“`, b: T`$\mu = 10^{-6}$, z. B. $1\,\mu\mathrm{m} = 10^{-6}\,\mathrm{m}$` },
    { l: 1, f: T`Vorsatz „Mega“`, b: T`$\mathrm{M} = 10^{6}$` },
    { l: 1, f: T`$1\,\mathrm{h}$ in Sekunden`, b: T`$3600\,\mathrm{s}$` },
    { l: 2, f: T`$1\,\mathrm{m^2}$ in $\mathrm{cm^2}$`, b: T`$10\,000\,\mathrm{cm^2}$ (Faktor $100^2$)` },
    { l: 2, f: T`$1\,\mathrm{m^3}$ in Litern`, b: T`$1000\,\mathrm{l}$; außerdem $1\,\mathrm{l} = 1\,\mathrm{dm^3}$ und $1\,\mathrm{ml} = 1\,\mathrm{cm^3}$` },
    { l: 2, f: T`Newton in SI-Basiseinheiten`, b: T`$1\,\mathrm{N} = 1\,\mathrm{\tfrac{kg\cdot m}{s^2}}$` },
    { l: 2, f: T`Wissenschaftliche Schreibweise`, b: T`$a\cdot 10^n$ mit $1 \le a < 10$, z. B. $0{,}0035 = 3{,}5\cdot 10^{-3}$` },
    { l: 3, f: T`Joule in SI-Basiseinheiten`, b: T`$1\,\mathrm{J} = 1\,\mathrm{N\,m} = 1\,\mathrm{\tfrac{kg\cdot m^2}{s^2}}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Wie viele Meter sind $3{,}2\,\mathrm{km}$?`,
      o: [
        [T`$3200\,\mathrm{m}$`, true, T`$1\,\mathrm{km} = 1000\,\mathrm{m}$, also $3{,}2\cdot 1000$.`],
        [T`$320\,\mathrm{m}$`, false, T`Faktor 100 statt 1000 verwendet.`],
        [T`$0{,}0032\,\mathrm{m}$`, false, T`In die falsche Richtung umgerechnet (geteilt statt multipliziert).`],
        [T`$32\,000\,\mathrm{m}$`, false, T`Eine Null zu viel (Faktor 10 000).`],
      ],
    },
    {
      l: 1,
      q: T`Welche ist eine SI-Basiseinheit?`,
      o: [
        [T`Ampere`, true, T`Die Stromstärke ist eine Basisgröße mit der Basiseinheit Ampere.`],
        [T`Newton`, false, T`Newton ist abgeleitet: $1\,\mathrm{N} = 1\,\mathrm{kg\,m/s^2}$.`],
        [T`Volt`, false, T`Volt ist abgeleitet ($1\,\mathrm{V} = 1\,\mathrm{W/A}$).`],
        [T`Gramm`, false, T`Basiseinheit der Masse ist das Kilogramm, nicht das Gramm.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`$1\,\mathrm{ml}$ ist genauso viel wie $1\,\mathrm{cm^3}$.`,
      a: true,
      e: T`Richtig: $1\,\mathrm{l} = 1\,\mathrm{dm^3} = 1000\,\mathrm{cm^3}$, also $1\,\mathrm{ml} = 1\,\mathrm{cm^3}$.`,
    },
    {
      l: 1,
      tf: true,
      q: T`$5\,\mathrm{mW}$ und $5\,\mathrm{MW}$ bezeichnen dieselbe Leistung.`,
      a: false,
      e: T`Falsch: m = milli = $10^{-3}$, M = Mega = $10^{6}$. Der Unterschied ist der Faktor $10^9$.`,
    },
    {
      l: 2,
      q: T`Wie viele $\mathrm{cm^2}$ sind $1\,\mathrm{m^2}$?`,
      o: [
        [T`$10\,000\,\mathrm{cm^2}$`, true, T`$1\,\mathrm{m^2} = (100\,\mathrm{cm})^2 = 10\,000\,\mathrm{cm^2}$.`],
        [T`$100\,\mathrm{cm^2}$`, false, T`Hier wurde nur der Längenfaktor genommen; bei Flächen muss man ihn quadrieren.`],
        [T`$1000\,\mathrm{cm^2}$`, false, T`$1000$ ist der Faktor für Volumen ($\mathrm{dm^3}$ zu $\mathrm{m^3}$), nicht für Flächen in cm².`],
        [T`$1\,000\,000\,\mathrm{cm^2}$`, false, T`Das wäre $100^3$, also der Volumenfaktor für $\mathrm{cm^3}$.`],
      ],
    },
    {
      l: 2,
      q: T`Wie schreibt man $0{,}000\,58\,\mathrm{m}$ in wissenschaftlicher Schreibweise?`,
      o: [
        [T`$5{,}8\cdot 10^{-4}\,\mathrm{m}$`, true, T`Komma um 4 Stellen nach rechts → Exponent $-4$.`],
        [T`$5{,}8\cdot 10^{4}\,\mathrm{m}$`, false, T`Vorzeichen des Exponenten falsch: kleine Zahlen haben negative Exponenten.`],
        [T`$58\cdot 10^{-5}\,\mathrm{m}$`, false, T`Mathematisch gleich, aber nicht normiert ($1 \le a < 10$ verletzt).`],
        [T`$5{,}8\cdot 10^{-3}\,\mathrm{m}$`, false, T`Eine Stelle zu wenig gezählt: $5{,}8\cdot10^{-3} = 0{,}0058$.`],
      ],
    },
    {
      l: 2,
      q: T`$1{,}5\,\mathrm{l}$ Wasser sind wie viel $\mathrm{m^3}$?`,
      o: [
        [T`$1{,}5\cdot 10^{-3}\,\mathrm{m^3}$`, true, T`$1\,\mathrm{l} = 1\,\mathrm{dm^3} = 10^{-3}\,\mathrm{m^3}$.`],
        [T`$1{,}5\cdot 10^{-2}\,\mathrm{m^3}$`, false, T`Faktor 100 statt 1000; beim Volumen ist dm → m der Faktor $10^3$.`],
        [T`$1500\,\mathrm{m^3}$`, false, T`Falsche Richtung: $\mathrm{m^3}$ ist größer als ein Liter, die Zahl muss kleiner werden.`],
        [T`$0{,}15\,\mathrm{m^3}$`, false, T`Das wären 150 Liter.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`$\left(2\cdot 10^{3}\right)\cdot\left(4\cdot 10^{-5}\right) = 8\cdot 10^{-2}$`,
      a: true,
      e: T`Richtig: $2\cdot 4 = 8$ und $10^{3}\cdot 10^{-5} = 10^{3+(-5)} = 10^{-2}$.`,
    },
    {
      l: 3,
      q: T`Welche Einheit ergibt sich für $\dfrac{\mathrm{kg}\cdot\mathrm{m}^2}{\mathrm{s}^3}$?`,
      o: [
        [T`Watt`, true, T`$\mathrm{kg\,m^2/s^2} = \mathrm{J}$, geteilt durch $\mathrm{s}$ ergibt $\mathrm{J/s} = \mathrm{W}$.`],
        [T`Joule`, false, T`Joule wäre $\mathrm{kg\,m^2/s^2}$; hier steht aber $\mathrm{s^3}$.`],
        [T`Newton`, false, T`Newton ist $\mathrm{kg\,m/s^2}$, also nur $\mathrm{m}^1$.`],
        [T`Pascal`, false, T`Pascal ist $\mathrm{N/m^2} = \mathrm{kg/(m\,s^2)}$.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Wassertropfen hat das Volumen $0{,}05\,\mathrm{ml}$. Wie viele Tropfen passen in $1\,\mathrm{m^3}$?`,
      o: [
        [T`$2\cdot 10^{7}$`, true, T`$1\,\mathrm{m^3} = 10^6\,\mathrm{ml}$; $10^6 : 0{,}05 = 2\cdot 10^7$.`],
        [T`$2\cdot 10^{4}$`, false, T`Hier wurde $1\,\mathrm{m^3} = 1000\,\mathrm{ml}$ angenommen. Das sind aber $1000$ Liter.`],
        [T`$5\cdot 10^{4}$`, false, T`Multipliziert statt dividiert und den Faktor falsch genommen.`],
        [T`$2\cdot 10^{5}$`, false, T`Mit $10^4\,\mathrm{ml}$ pro $\mathrm{m^3}$ gerechnet (Flächenfaktor statt Volumenfaktor).`],
      ],
    },
  ],
};
