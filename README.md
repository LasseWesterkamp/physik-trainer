# Physik-Trainer

Lern-Web-App zum Wiederholen des gesamten Physikstoffs bis einschließlich Klasse 11 (Gymnasium G9, Kerncurriculum Niedersachsen), gedacht für den Physik-LK.

- **32 Themen** in 6 Bereichen (Grundwerkzeuge, Mechanik & Energie, Elektrik & Magnetismus, Optik/Akustik/Wärme, Atom- & Kernphysik, Klasse 11), filterbar nach Klassenstufe 5/6, 7/8, 9/10, 11
- pro Thema: **Erklärseite** (Formeln mit KaTeX, SVG-Skizzen, typische Fehler), **Formel-Karteikarten**, **Verständnisfragen** (Multiple Choice und Wahr/Falsch, mit Erklärung jeder Antwort) und **Rechenaufgaben-Generatoren** (Zufallszahlen, Eingabe mit Einheit, Toleranz ±2 %, Lösungsweg Schritt für Schritt)
- **Niveau** 1 (Grundlagen), 2 (Standard), 3 (LK) oder automatisch angepasst
- **Spaced Repetition** (Leitner-System) mit „Heute fällig“, **Fortschritts-Dashboard**, **gemischter Test** mit Zeitlimit und Auswertung
- **PWA**: aufs Handy installierbar, funktioniert offline
- **Sync** zwischen Geräten über Supabase (optional)

Kein Build-Schritt: reines HTML, CSS und JavaScript (ES-Module). KaTeX und das Supabase-SDK kommen vom CDN und werden vom Service Worker für die Offline-Nutzung zwischengespeichert.

## Lokal starten

Ein beliebiger statischer Webserver reicht, z. B. mit Python:

```powershell
python -m http.server 8000
```

Dann <http://localhost:8000> öffnen. Der Service Worker ist auf `localhost` absichtlich deaktiviert, damit Änderungen sofort sichtbar sind.

## Tests

```powershell
node tests/run.mjs
```

Der Test

- prüft alle Inhalte auf Vollständigkeit (mindestens 8 Karten, 10 Fragen, 3 Generatoren pro Thema, Erklärungen zu allen Antwortoptionen, SVG-Skizze, Abschnitt „Typische Fehler“),
- lässt **jeden Generator 400-mal** mit festen Zufallssamen laufen und rechnet jedes Ergebnis mit einer **unabhängigen Formel** (`verify`) nach,
- prüft, dass die Werte realistisch sind (Bereich `range`, keine Division durch null, keine negativen Massen usw.) und dass die Antwortprüfung ±2 % akzeptiert und 10 % ablehnt,
- rendert alle Formeln mit KaTeX, wenn das Paket installiert ist (`npm install katex --no-save`).

Ohne Node gibt es denselben Inhalts- und Generatortest im Browser unter `/tests/`.

GitHub Actions führt die Tests bei jedem Push auf `main` aus und veröffentlicht die Seite nur, wenn alles grün ist (`.github/workflows/pages.yml`).

## Inhalte ergänzen

Jedes Thema besteht aus zwei Dateien:

| Datei | Inhalt |
|---|---|
| `content/topics/<id>.js` | Metadaten, Erklärseite (HTML mit `$…$`-Formeln), Karteikarten, Verständnisfragen |
| `generators/<id>.js` | Rechenaufgaben-Generatoren |

Neue Themen trägst du in `content/modules.js` ein. Die Bereiche und Klassenstufen stehen in `content/index.js`.

**Karteikarte:** `{ l: 2, f: T\`Vorderseite\`, b: T\`Rückseite\` }` (`l` = Stufe 1–3)

**Multiple Choice:** `{ l: 1, q: T\`Frage\`, o: [[T\`Antwort\`, true, T\`Warum richtig\`], [T\`Antwort\`, false, T\`Warum falsch\`], …] }`

**Wahr/Falsch:** `{ l: 1, tf: true, q: T\`Aussage\`, a: false, e: T\`Erklärung\` }`

**Generator:**

```js
{
  level: 2, title: 'Bremsweg', range: [3, 250], positive: ['v0kmh', 'a'],
  make(r) {            // r: Zufallsgenerator (r.step, r.int, r.pick …)
    return { params, text, ask, answer, unit: 'm', steps: [['Ansatz', T`…`], …] };
  },
  verify: (params) => /* unabhängige Nachrechnung */,
}
```

Wichtig:

- Neue Elemente immer **ans Ende** der Listen hängen. Die IDs (`thema:c3`, `thema:q5`, `thema:g2`) ergeben sich aus der Position; sonst passt der gespeicherte Fortschritt nicht mehr.
- In `T\`…\``-Strings nie `${}` schreiben, für Kernsymbole also `$^{14}_{6}\mathrm{C}$` statt `${}^{14}…`.
- Einheiten stehen in `src/units.js`.

## Supabase-Sync einrichten

Die Schritt-für-Schritt-Anleitung steht in [`supabase/ANLEITUNG.md`](supabase/ANLEITUNG.md), das SQL in [`supabase/schema.sql`](supabase/schema.sql). Danach trägst du Projekt-URL und anon/publishable Key in `src/config.js` ein. Ohne diese Werte läuft die App vollständig lokal.

## Aufbau

```
index.html, styles.css, sw.js, manifest.webmanifest, icons/
src/        app.js (Router), views/, items.js (Karte/Frage/Aufgabe), session.js,
            store.js (lokaler Speicher), srs.js (Leitner), sync.js (Supabase),
            units.js (Einheiten, Zahleneingabe, Antwortprüfung), gen-utils.js
content/    index.js, modules.js, topics/*.js
generators/ *.js
tests/      checks.js, run.mjs (Node), index.html (Browser)
supabase/   schema.sql, ANLEITUNG.md
```
