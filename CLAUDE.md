# Wissens-App

Lern- und Quiz-App für Allgemeinwissen: Geografie, Mathematik, Chemie, Physik, Elektrotechnik, Musik.
Ziel ist, ganze Wissensgebiete **vollständig** zu beherrschen (z.B. alle Flaggen, alle Kantone).
Das Spielprinzip ähnelt Karten-Quiz-Spielen, aber die App hat einen eigenen Namen, ein eigenes
Design und eigene bzw. offen lizenzierte Grafiken. Nichts von bestehenden Spielen kopieren.

**Zu Beginn jeder Session: [docs/ROADMAP.md](docs/ROADMAP.md) lesen.** Dort stehen der aktuelle Stand
und der nächste Schritt.

## Wofür die App da ist

| Interesse | Feature |
|---|---|
| Wissensdurst | Lernmodus mit kurzer Zusatzinfo nach jeder Antwort |
| Enzyklopädisches Wissen | Nachschlage-Ansicht pro Sammlung (alle Flaggen, Periodensystem) |
| Sammelleidenschaft | Fortschritt pro Sammlung («47/47 ✓»), Abzeichen, Leitner-Wiederholung bis alles sitzt |
| Quizbegeisterung | Zeitmodus, Bestzeiten, Streaks, Speedruns |

## Stack

- React 19 + TypeScript + Vite, Linter: oxlint
- Fortschritt lokal im Browser (localStorage), kein Server, kein Login
- Online auf GitHub Pages: https://dueckm.github.io/wissens-app/ (Repository `dueckm/wissens-app`, öffentlich).
  Jeder Push auf `main` baut und veröffentlicht die App (`.github/workflows/deploy.yml`).
- Später: PWA (aufs Handy installierbar, offline)

Befehle:
- `npm run dev`: Entwicklungsserver auf http://localhost:5173 (für Claude: `.claude/launch.json`, Name `wissens-app`)
- `npm run build`: Typprüfung und Build, muss fehlerfrei laufen
- `npm run lint`: muss fehlerfrei laufen
- `npm run import:<sammlung>`: Import-Skript aus `scripts/` ausführen (TypeScript, läuft direkt mit Node 24)

## Architektur: eine Quiz-Engine, austauschbare Inhalte

Hauptstädte, Flaggen, Kantone und Elemente funktionieren alle gleich: Eine **Sammlung** von
Einträgen mit Eigenschaften wird in verschiedenen **Spielmodi** abgefragt.

- `src/core/`: gemeinsame Typen (`types.ts`), Sektoren (`sectors.ts`), Quiz-Engine (`quiz.ts`, `answer.ts`), Spiele auf Zeit
  (`timed.ts`) und Ranglisten im Browser (`leaderboard.ts`), später Fortschritt
- `src/data/<sektor>/<sammlung>.ts`: **eine Datei pro Sammlung**, per Skript erzeugt und in `src/data/index.ts`
  eingetragen. Eine neue Sammlung braucht keine Änderung an der Engine.
- `src/modes/`: Spielmodi für Sammlungen: Multiple Choice, Eintippen, Auf Karte klicken
- `src/games/`: **Spiele auf Zeit** mit erzeugten Aufgaben statt fester Einträge (z.B. `notenlesen/`), Liste in
  `index.ts`. Jedes Spiel beschreibt sich mit `defineGame` (`src/core/timed.ts`); Zeitrunde, Wertung und Rangliste
  (`src/screens/TimedGameScreen.tsx`, `LeaderboardScreen.tsx`) sind für alle gleich. Kopfrechnen kommt auch hierhin.
  Funktionsgraphen: Kurve berechnen mit `src/core/plot.ts`, zeichnen mit `src/components/FunctionGraph.tsx`
  (Beispiel `src/games/graphen/`).
- `src/screens/`: Bildschirme (Start, Sektor, Sammlung, Quiz); `src/components/`: wiederverwendbare Bausteine;
  `src/router.ts`: Hash-Routing
- `src/maps/`: anklickbare SVG-Grafiken (`ClickableMap.tsx`, Daten per Skript erzeugt, Liste in `index.ts`). Das sind
  nicht nur Landkarten, sondern auch Periodensystem, Einheitskreis, Farbcodes usw. (Linien und Beschriftungen:
  `MapShape.line`, `MapData.labels`)
- `scripts/`: Import-Skripte, die Sammlungen und Karten aus offenen Quellen erzeugen (gemeinsame Wikidata-Hilfen in `scripts/lib/`)

Die Typen in `src/core/types.ts` sind ein erster Entwurf. Die erste Feature-Session darf sie anpassen,
danach nur noch bewusst und mit Plan ändern, weil alle Sammlungen darauf aufbauen.

## Regeln

- **Faktendaten nie aus dem Gedächtnis schreiben.** Sammlungen werden per Skript in `scripts/` aus einer
  Quelle importiert (z.B. Wikidata). Jede Sammlung nennt ihre Quelle im Feld `source`. Falsche Fakten
  würden falsch auswendig gelernt.
- Item-IDs sind stabil (z.B. ISO-Codes `CH`, Kantonskürzel `ZH`, Elementsymbole `Fe`). Der Fortschritt
  hängt daran, deshalb nie umbenennen.
- Karten und Grafiken nur mit offener Lizenz. Quelle und Lizenz im Abschnitt «Quellen» unten eintragen.
- UI-Texte auf Deutsch in Schweizer Schreibweise (ss statt ß). Code-Bezeichner und Datenfelder auf Englisch.
- Klein und fertig statt breit und halb: ein Bereich wird spielbar, bevor der nächste beginnt.

## Arbeitsweise: eine Session pro Feature

1. Zu Beginn [docs/ROADMAP.md](docs/ROADMAP.md) lesen und den nächsten offenen Schritt nehmen (oder den, den der Benutzer nennt).
2. Grössere Features zuerst planen (Plan-Modus) und den Plan bestätigen lassen.
3. Nach Änderungen: `npm run build` und `npm run lint` ausführen und die UI im Browser prüfen.
4. Am Ende: `docs/ROADMAP.md` aktualisieren (erledigt abhaken, Stand und Entscheidungen notieren), dann committen
   und pushen. Der Push aktualisiert die Website.
5. Nacheinander arbeiten, solange das Fundament (Engine, Fortschritt, Kartenmodus) entsteht. Parallele
   Sessions erst für unabhängige Sammlungen.

## Quellen (offene Daten)

- Wikidata Query Service: Länder, Hauptstädte (samt Koordinaten), Kantone, chemische Elemente samt Periode und Gruppe. https://query.wikidata.org/ (CC0).
  Das Periodensystem als Grafik ist selbst erzeugt (`scripts/import-elemente.ts`), keine fremde Vorlage.
- Einheitskreis (Mathematik): keine fremde Quelle, berechnet von `scripts/import-einheitskreis.ts`. sin und cos aus
  `Math.sin`/`Math.cos`; der exakte Wert ±√k/2 wird daraus bestimmt (4·sin² muss ganzzahlig sein), jeder angezeigte
  Ausdruck («−√3/2», «−π/3») wird mit einem eigenen Parser zurückgerechnet und muss auf 1e-12 stimmen, dazu
  sin² + cos² = 1. Die Grafik (Kreis, Achsen, Punkte) ist eigene Darstellung.
- Funktionsgraphen («Graphen erkennen auf Zeit»): keine fremde Quelle. Jeder Graph wird im Browser aus der
  Rechenvorschrift berechnet (`Math.log`, `Math.sqrt`, `Math.tan` …, `src/core/plot.ts`); Darstellung eigene
  (`src/components/FunctionGraph.tsx`).
- Natural Earth: Weltkarte, Länder 1:10 Mio., Sicht Deutschland (POV DEU) v5.1.2, und Seen 1:10 Mio. (`ne_10m_lakes`) v5.1.2. https://www.naturalearthdata.com/ (Public Domain). Import: `scripts/import-karten.ts`
- swisstopo swissBOUNDARIES3D Kantonsgrenzen (Ebene `ch.swisstopo.swissboundaries3d-kanton-flaeche.fill`, über https://api3.geo.admin.ch). https://www.swisstopo.admin.ch/de/landschaftsmodell-swissboundaries3d (offene Daten, Quelle angeben). Import: `scripts/import-karten.ts`
- BAFU Seen (Auszug VECTOR25 von swisstopo, Ebene `ch.bafu.vec25-seen`, über https://api3.geo.admin.ch): Seen auf der Schweizer Karte (kostenlos, Quelle angeben)
- flag-icons: Flaggen als SVG. https://github.com/lipis/flag-icons (MIT)
- LilyPond 2.26.0 (Notensatzprogramm, GPL; nur als Faktenquelle gelesen): deutsche Notennamen (`scm/define-note-names.scm`),
  Lage von Violin- und Bassschlüssel (`scm/parser-clef.scm`), Reihenfolge der Vorzeichen (`ly/engraver-init.ly`) und
  ihre Höhe in der Vorzeichnung (`scm/define-grobs.scm`). https://gitlab.com/lilypond/lilypond/-/tree/v2.26.0. Import: `scripts/import-noten.ts`
- tonal (MIT, nur im Import-Skript): Dur-Tonart zu jeder Vorzeichnung und Gegenprüfung der Vorzeichen. https://github.com/tonaljs/tonal
- Bravura 1.482 (Notenschrift von Steinberg, SIL Open Font License 1.1): Violin- und Bassschlüssel, ganze Note, Kreuz und b
  als SVG-Pfade, Linienstärken. https://github.com/steinbergmedia/bravura. Zeichennummern aus SMuFL 1.4 (W3C,
  https://github.com/w3c/smufl). Das Notenbild selbst ist eigene Darstellung (`src/games/notenlesen/Staff.tsx`).
