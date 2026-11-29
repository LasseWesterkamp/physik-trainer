const T = String.raw;

export default {
  id: 'kernenergie',
  title: 'Kernspaltung, Kernfusion und Strahlenschutz',
  short: 'Kernenergie',
  area: 'kern',
  grade: '9/10',
  summary: 'Kernspaltung und Kettenreaktion, Kernkraftwerk, Kernfusion in der Sonne, Dosis, Strahlenschutzregeln',
  explain: T`
<h3>Kernspaltung</h3>
<p>Ein langsames Neutron wird von ${'U'}-235 eingefangen; der Kern spaltet sich in zwei mittelschwere Kerne, setzt 2–3 neue Neutronen und etwa $200\,\mathrm{MeV}$ Energie frei:</p>
$$^{235}_{92}\mathrm{U} + {}^{1}_{0}n \to {}^{141}_{56}\mathrm{Ba} + {}^{92}_{36}\mathrm{Kr} + 3\,{}^{1}_{0}n$$
<svg class="fig" viewBox="0 0 330 130" role="img" aria-label="Kettenreaktion: ein Neutron spaltet einen Kern, die freiwerdenden Neutronen spalten weitere">
  <circle cx="20" cy="65" r="4" class="solid"/><path d="M24,65 L60,65" class="thin"/>
  <circle cx="75" cy="65" r="13" class="fill2"/>
  <path d="M88,60 L140,25 M88,65 L140,65 M88,70 L140,105" class="thin"/>
  <circle cx="155" cy="25" r="11" class="fill2"/><circle cx="155" cy="65" r="11" class="fill2"/><circle cx="155" cy="105" r="11" class="fill2"/>
  <path d="M166,22 L215,8 M166,28 L215,36 M166,62 L215,56 M166,68 L215,78 M166,102 L215,96 M166,108 L215,122" class="thin"/>
  <circle cx="226" cy="8" r="7" class="fill2"/><circle cx="226" cy="36" r="7" class="fill2"/><circle cx="226" cy="56" r="7" class="fill2"/><circle cx="226" cy="78" r="7" class="fill2"/><circle cx="226" cy="96" r="7" class="fill2"/><circle cx="226" cy="122" r="7" class="fill2"/>
  <text x="250" y="68" class="small">Kettenreaktion</text>
</svg>
<p>Die frei werdenden Neutronen können weitere Kerne spalten (<b>Kettenreaktion</b>). Im Kernkraftwerk wird sie <b>kontrolliert</b>: Moderator (Wasser) bremst die Neutronen, Steuerstäbe (Cadmium, Bor) fangen überschüssige ab. Die Wärme erzeugt Dampf → Turbine → Generator. Problem: radioaktiver Abfall mit sehr langen Halbwertszeiten.</p>

<h3>Kernfusion</h3>
<p>Leichte Kerne verschmelzen zu schwereren, z. B. in der Sonne Wasserstoff zu Helium. Dafür braucht es extrem hohe Temperaturen (Millionen Kelvin), damit die Kerne die elektrische Abstoßung überwinden. Die Energie stammt aus dem <b>Massendefekt</b>: $E = \Delta m\cdot c^2$.</p>

<h3>Strahlenschutz</h3>
<p>Die biologische Wirkung wird mit der <b>Äquivalentdosis</b> in Sievert (Sv) angegeben. Natürliche Strahlenbelastung in Deutschland: ca. $2$–$4\,\mathrm{mSv}$ pro Jahr.</p>
<ul>
<li><b>Abstand</b> halten: Die Dosisleistung einer punktförmigen Quelle sinkt mit $1/r^2$ (doppelter Abstand → ein Viertel).</li>
<li><b>Abschirmen</b> (Blei, Beton, Wasser).</li>
<li><b>Aufenthaltsdauer</b> kurz halten: Dosis = Dosisleistung · Zeit.</li>
<li><b>Aktivität</b> so klein wie möglich; Inkorporation (Einatmen, Verschlucken) vermeiden.</li>
</ul>

<h3>Typische Fehler</h3>
<ul>
<li>Kernspaltung und Kernfusion verwechselt.</li>
<li>Gedacht, beim Abstandsgesetz halbiere sich die Dosisleistung bei doppeltem Abstand. Sie sinkt auf ein Viertel.</li>
<li>Becquerel (Aktivität der Quelle) und Sievert (Wirkung im Körper) gleichgesetzt.</li>
</ul>`,
  cards: [
    { l: 1, f: T`Kernspaltung`, b: T`Schwerer Kern (z. B. U-235) wird durch ein Neutron in zwei mittelschwere Kerne gespalten; Energie und 2–3 Neutronen werden frei` },
    { l: 1, f: T`Kernfusion`, b: T`Leichte Kerne verschmelzen zu einem schwereren (z. B. in der Sonne H → He)` },
    { l: 1, f: T`Die vier Regeln des Strahlenschutzes`, b: T`Abstand, Abschirmung, Aufenthaltsdauer kurz, Aktivität gering (+ keine Inkorporation)` },
    { l: 1, f: T`Einheit der Äquivalentdosis`, b: T`Sievert ($\mathrm{Sv}$)` },
    { l: 2, f: T`Natürliche Strahlenbelastung in Deutschland`, b: T`ca. $2$–$4\,\mathrm{mSv}$ pro Jahr` },
    { l: 2, f: T`Aufgabe des Moderators`, b: T`Bremst schnelle Neutronen ab, damit sie U-235 spalten können` },
    { l: 2, f: T`Aufgabe der Steuerstäbe`, b: T`Absorbieren Neutronen und regeln so die Kettenreaktion` },
    { l: 2, f: T`Abstandsgesetz`, b: T`Dosisleistung $\sim \dfrac{1}{r^2}$` },
    { l: 3, f: T`Energie aus dem Massendefekt`, b: T`$E = \Delta m\cdot c^2$` },
    { l: 3, f: T`Energie pro Spaltung von U-235`, b: T`ca. $200\,\mathrm{MeV}$` },
  ],
  questions: [
    {
      l: 1,
      q: T`Welcher Vorgang liefert die Energie der Sonne?`,
      o: [
        [T`Kernfusion von Wasserstoff zu Helium`, true, T`Im Sonnenkern verschmelzen Wasserstoffkerne bei ca. 15 Millionen K.`],
        [T`Kernspaltung von Uran`, false, T`Die Sonne besteht fast nur aus Wasserstoff und Helium.`],
        [T`Verbrennung von Wasserstoff mit Sauerstoff`, false, T`Eine chemische Verbrennung würde nur wenige tausend Jahre reichen.`],
        [T`Radioaktiver Zerfall`, false, T`Der spielt für die Sonnenenergie keine Rolle.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Verdoppelt man den Abstand zu einer punktförmigen Strahlungsquelle, sinkt die Dosisleistung auf ein Viertel.`,
      a: true,
      e: T`Richtig: Abstandsgesetz $\sim 1/r^2$.`,
    },
    {
      l: 1,
      q: T`Welche Maßnahme gehört NICHT zum Strahlenschutz?`,
      o: [
        [T`Die Quelle mit der Hand näher heranholen, um sie besser zu sehen`, true, T`Abstand halten ist eine der wichtigsten Regeln.`],
        [T`Eine Bleiabschirmung verwenden`, false, T`Abschirmung ist eine Schutzregel.`],
        [T`Möglichst kurz in der Nähe bleiben`, false, T`Kurze Aufenthaltsdauer ist eine Schutzregel.`],
        [T`Im Labor nicht essen und trinken`, false, T`Das verhindert Inkorporation.`],
      ],
    },
    {
      l: 1,
      tf: true,
      q: T`Bei der Kernspaltung werden neue Neutronen frei, die weitere Kerne spalten können.`,
      a: true,
      e: T`Richtig: Das ermöglicht die Kettenreaktion.`,
    },
    {
      l: 2,
      q: T`Wozu dienen die Steuerstäbe in einem Kernreaktor?`,
      o: [
        [T`Sie fangen Neutronen ein und regeln die Kettenreaktion`, true, T`Tiefer eingefahren → weniger Spaltungen.`],
        [T`Sie bremsen die Neutronen ab`, false, T`Das macht der Moderator.`],
        [T`Sie enthalten den Brennstoff`, false, T`Der Brennstoff steckt in den Brennstäben.`],
        [T`Sie kühlen den Reaktor`, false, T`Gekühlt wird mit Wasser (Kühlmittel).`],
      ],
    },
    {
      l: 2,
      q: T`Was ist der Unterschied zwischen Becquerel und Sievert?`,
      o: [
        [T`Bq: Zerfälle pro Sekunde der Quelle; Sv: biologische Wirkung im Körper`, true, T`Aktivität beschreibt die Quelle, Äquivalentdosis die Wirkung.`],
        [T`Beide messen dasselbe`, false, T`Es sind verschiedene Größen.`],
        [T`Bq misst die Dosis, Sv die Halbwertszeit`, false, T`Die Halbwertszeit wird in Zeiteinheiten angegeben.`],
        [T`Sv misst die Anzahl der Kerne`, false, T`Sievert ist eine Dosiseinheit ($\mathrm{J/kg}$).`],
      ],
    },
    {
      l: 2,
      tf: true,
      q: T`Bei der Kernfusion müssen die Kerne die elektrische Abstoßung ihrer positiven Ladungen überwinden.`,
      a: true,
      e: T`Richtig: Deshalb sind extrem hohe Temperaturen nötig.`,
    },
    {
      l: 2,
      q: T`Welches Problem ist mit Kernkraftwerken besonders verbunden?`,
      o: [
        [T`Langlebiger radioaktiver Abfall`, true, T`Manche Spaltprodukte und Transurane strahlen tausende Jahre.`],
        [T`Hoher CO₂-Ausstoß im Betrieb`, false, T`Im Betrieb wird kaum CO₂ ausgestoßen.`],
        [T`Sie brauchen Sonnenlicht`, false, T`Kernkraftwerke sind unabhängig vom Wetter.`],
        [T`Sie erzeugen Wechselstrom mit falscher Frequenz`, false, T`Sie speisen ganz normal ins Netz ein.`],
      ],
    },
    {
      l: 3,
      q: T`Bei einer Fusion wird ein Massendefekt von $\Delta m = 3{,}1\cdot 10^{-29}\,\mathrm{kg}$ frei. Welcher Energie entspricht das?`,
      o: [
        [T`ca. $2{,}8\cdot 10^{-12}\,\mathrm{J}$ ($\approx 17{,}5\,\mathrm{MeV}$)`, true, T`$E = \Delta m c^2 = 3{,}1\cdot 10^{-29}\cdot 9\cdot 10^{16}\,\mathrm{J}$.`],
        [T`ca. $9{,}3\cdot 10^{-21}\,\mathrm{J}$`, false, T`Nur mit $c$ statt $c^2$ multipliziert.`],
        [T`ca. $2{,}8\cdot 10^{12}\,\mathrm{J}$`, false, T`Vorzeichen des Exponenten vertauscht.`],
        [T`$0\,\mathrm{J}$, Masse kann nicht in Energie umgewandelt werden`, false, T`Genau das beschreibt $E = mc^2$.`],
      ],
    },
    {
      l: 3,
      tf: true,
      q: T`Bei der Spaltung eines U-235-Kerns wird etwa millionenfach mehr Energie frei als bei einer chemischen Reaktion eines Moleküls.`,
      a: true,
      e: T`Richtig: ca. $200\,\mathrm{MeV}$ gegenüber wenigen $\mathrm{eV}$ bei chemischen Reaktionen.`,
    },
  ],
};
