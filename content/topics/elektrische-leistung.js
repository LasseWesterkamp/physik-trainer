const T = String.raw;

export default {
  id: 'elektrische-leistung',
  title: 'Elektrische Energie und Leistung',
  short: 'El. Leistung',
  area: 'elek',
  grade: '9/10',
  summary: 'P = U·I, elektrische Energie, Kilowattstunde, Stromkosten, Sicherungen',
  explain: T`
<h3>Elektrische Leistung</h3>
$$P = U\cdot I \qquad [P] = 1\,\mathrm{W} = 1\,\mathrm{V\,A}$$
<p>Mit $U = R\cdot I$ folgt außerdem $P = I^2 R = \dfrac{U^2}{R}$.</p>

<h3>Elektrische Energie</h3>
$$E = P\cdot t = U\cdot I\cdot t$$
<p>Im Haushalt rechnet man in Kilowattstunden: $1\,\mathrm{kWh} = 3{,}6\cdot 10^6\,\mathrm{J}$. Kosten = Energie in kWh · Preis pro kWh.</p>
<svg class="fig" viewBox="0 0 320 120" role="img" aria-label="Balken: Leistung mal Zeit ergibt Energie">
  <rect x="20" y="40" width="200" height="50" class="area"/>
  <path d="M20,40 L220,40 L220,90 L20,90 Z" class="thin"/>
  <text x="120" y="70" text-anchor="middle">E = P · t</text>
  <path d="M10,40 L10,90" class="thin"/><text x="4" y="70" text-anchor="end" class="lbl">P</text>
  <path d="M20,100 L220,100" class="thin"/><text x="120" y="115" text-anchor="middle" class="lbl">t</text>
  <text x="235" y="60" class="small">z. B. 2 kW · 0,5 h</text><text x="235" y="76" class="small">= 1 kWh</text>
</svg>

<h3>Sicherungen</h3>
<p>Eine Sicherung unterbricht den Stromkreis, wenn die Stromstärke zu groß wird (Überlast oder Kurzschluss). Haushaltssicherung $16\,\mathrm{A}$ bei $230\,\mathrm{V}$ → maximal $P = 230\cdot 16 \approx 3{,}7\,\mathrm{kW}$ pro Stromkreis.</p>

<h3>Typische Fehler</h3>
<ul>
<li>Watt und Wattstunden verwechselt.</li>
<li>Bei Kosten die Zeit in Minuten nicht in Stunden umgerechnet.</li>
<li>Bei $P = U^2/R$ das Quadrat vergessen.</li>
<li>Gedacht, eine größere Leistung bedeute immer mehr Energie. Es kommt auch auf die Zeit an.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Elektrische Leistung`, b: T`$P = U\cdot I$` },
    { l: 1, f: T`Elektrische Energie`, b: T`$E = P\cdot t = U\cdot I\cdot t$` },
    { l: 1, f: T`Einheit der Leistung`, b: T`Watt, $1\,\mathrm{W} = 1\,\mathrm{V\cdot A} = 1\,\mathrm{J/s}$` },
    { l: 2, f: T`$1\,\mathrm{kWh}$ in Joule`, b: T`$3{,}6\cdot 10^6\,\mathrm{J}$` },
    { l: 2, f: T`Leistung mit Widerstand und Strom`, b: T`$P = I^2\cdot R$` },
    { l: 2, f: T`Leistung mit Widerstand und Spannung`, b: T`$P = \dfrac{U^2}{R}$` },
    { l: 2, f: T`Aufgabe einer Sicherung`, b: T`Unterbricht den Stromkreis bei zu großer Stromstärke (Überlast, Kurzschluss)` },
    { l: 3, f: T`Maximale Leistung an einer 16-A-Sicherung (230 V)`, b: T`$P = 230\,\mathrm{V}\cdot 16\,\mathrm{A} \approx 3{,}7\,\mathrm{kW}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Ein Föhn arbeitet an $230\,\mathrm{V}$ mit $8\,\mathrm{A}$. Welche Leistung hat er?`,
      o: [
        [T`$1840\,\mathrm{W}$`, true, T`$P = 230\cdot 8$.`],
        [T`$28{,}75\,\mathrm{W}$`, false, T`Dividiert statt multipliziert.`],
        [T`$238\,\mathrm{W}$`, false, T`Addiert statt multipliziert.`],
        [T`$1840\,\mathrm{J}$`, false, T`Joule ist eine Energieeinheit.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Eine $10\,\mathrm{W}$-LED, die $100\,\mathrm{h}$ leuchtet, verbraucht $1\,\mathrm{kWh}$.`,
      a: true,
      e: T`Richtig: $10\,\mathrm{W}\cdot 100\,\mathrm{h} = 1000\,\mathrm{Wh} = 1\,\mathrm{kWh}$.`,
    },
    {
      l: 1,
      q: T`Was bezahlt man beim Stromanbieter?`,
      o: [
        [T`Die elektrische Energie (in kWh)`, true, T`Der Zähler misst die übertragene Energie.`],
        [T`Die Leistung (in kW)`, false, T`Die Leistung allein sagt nichts darüber, wie lange ein Gerät lief.`],
        [T`Die Stromstärke (in A)`, false, T`Die Stromstärke wird nicht abgerechnet.`],
        [T`Die Anzahl der Elektronen`, false, T`Elektronen werden nicht verbraucht; sie bleiben im Stromkreis.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Ein Gerät mit größerer Leistung verbraucht immer mehr Energie als eines mit kleinerer Leistung.`,
      a: false,
      e: T`Falsch: $E = P\cdot t$. Ein $2000\,\mathrm{W}$-Wasserkocher, der 3 Minuten läuft, braucht weniger als ein $60\,\mathrm{W}$-Fernseher, der 3 Stunden läuft.`,
    },
    {
      l: 2,
      q: T`Ein Wasserkocher ($2\,\mathrm{kW}$) läuft $6\,\mathrm{min}$. Strompreis $0{,}35\,\text{€/kWh}$. Was kostet das?`,
      o: [
        [T`$7\,\text{ct}$`, true, T`$E = 2\,\mathrm{kW}\cdot 0{,}1\,\mathrm{h} = 0{,}2\,\mathrm{kWh}$; $0{,}2\cdot 0{,}35\,\text{€} = 0{,}07\,\text{€}$.`],
        [T`$4{,}20\,\text{€}$`, false, T`Minuten als Stunden gerechnet ($2\cdot 6\cdot 0{,}35$).`],
        [T`$0{,}7\,\text{ct}$`, false, T`Faktor 10 vertan.`],
        [T`$70\,\text{ct}$`, false, T`$6\,\mathrm{min}$ sind $0{,}1\,\mathrm{h}$, nicht $1\,\mathrm{h}$.`],
      ],
    },
    {
      l: 2,
      q: T`Welche Stromstärke fließt durch eine $60\,\mathrm{W}$-Lampe an $230\,\mathrm{V}$?`,
      o: [
        [T`ca. $0{,}26\,\mathrm{A}$`, true, T`$I = P/U = 60/230$.`],
        [T`ca. $3{,}8\,\mathrm{A}$`, false, T`$U/P$ statt $P/U$.`],
        [T`$13\,800\,\mathrm{A}$`, false, T`Multipliziert statt dividiert.`],
        [T`$60\,\mathrm{A}$`, false, T`Leistung und Stromstärke verwechselt.`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Halbiert man bei einem ohmschen Widerstand die Spannung, sinkt die Leistung auf ein Viertel.`,
      a: true,
      e: T`Richtig: $P = U^2/R$, also $(1/2)^2 = 1/4$. Auch $I$ halbiert sich, und $P = U\cdot I$.`,
    },
    {
      l: 2,
      q: T`An einem Stromkreis mit $16\,\mathrm{A}$-Sicherung (230 V) laufen schon ein Heizlüfter ($2\,\mathrm{kW}$) und eine Mikrowelle ($1\,\mathrm{kW}$). Darf zusätzlich ein Föhn ($1{,}2\,\mathrm{kW}$) laufen?`,
      o: [
        [T`Nein, die Sicherung löst aus`, true, T`Gesamt $4{,}2\,\mathrm{kW}$ → $I = 4200/230 \approx 18{,}3\,\mathrm{A} > 16\,\mathrm{A}$.`],
        [T`Ja, die Spannung bleibt ja 230 V`, false, T`Die Spannung bleibt gleich, aber die Ströme der parallelen Geräte addieren sich.`],
        [T`Ja, $4{,}2\,\mathrm{kW}$ ist weniger als $16\,\mathrm{kW}$`, false, T`$16$ ist die Stromstärke in Ampere, keine Leistung.`],
        [T`Ja, weil die Geräte in Reihe geschaltet sind`, false, T`Im Haushalt sind Geräte parallel geschaltet.`],
      ],
    },
    {
      l: 3,
      q: T`Ein Heizdraht hat bei Betriebstemperatur $R = 46\,\Omega$ und liegt an $230\,\mathrm{V}$. Welche Leistung hat er?`,
      o: [
        [T`$1150\,\mathrm{W}$`, true, T`$P = U^2/R = 52\,900/46 = 1150\,\mathrm{W}$.`],
        [T`$5\,\mathrm{W}$`, false, T`Das ist die Stromstärke $U/R = 5\,\mathrm{A}$, keine Leistung.`],
        [T`$10\,580\,\mathrm{W}$`, false, T`$U\cdot R$ gerechnet.`],
        [T`$0{,}2\,\mathrm{W}$`, false, T`$R/U$ gerechnet.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Bei gleichem Strom wird in einem Draht mit doppeltem Widerstand doppelt so viel Wärme pro Sekunde frei.`,
      a: true,
      e: T`Richtig: $P = I^2 R$, bei gleichem $I$ also $P\sim R$.`,
    },
  ],
};
