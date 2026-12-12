# Roadmap und Stand

Jede Session liest diese Datei zu Beginn und aktualisiert sie am Ende.

## Aktueller Stand

- **2026-12-12:** Projekt aufgesetzt (Vite + React + TypeScript, Git, `CLAUDE.md`). Die Startseite zeigt
  die fünf Sektoren als Platzhalter.
- **2026-12-12:** «Hauptstädte Europas» ist spielbar (49 Länder aus Wikidata). Start → Geografie → Sammlung →
  Einstellungen (Richtung Land ↔ Hauptstadt, Multiple Choice oder Eintippen, 10 Fragen oder alle) →
  Runde mit Rückmeldung nach jeder Frage → Auswertung mit Fehlerliste. Noch kein gespeicherter Fortschritt.
- **2026-12-12:** Kartenmodus für Europa: Jedes Land ist eine eigene, anklickbare Fläche (Kreise für
  Kleinstaaten). Bis zu 3 Versuche pro Land, Stecknadel an der Klickstelle, die Karte füllt sich während der
  Runde (grün / gelb / rot), Auswertung mit eingefärbter Karte. «Karte» ist bei Sammlungen mit Karte der
  voreingestellte Modus. Fragen: «Wo liegt dieses Land?» und «In welchem Land liegt diese Hauptstadt?».
- **2026-12-12:** Karte zoom- und verschiebbar: Mausrad/Trackpad, Ziehen, zwei Finger auf dem Handy und
  Knöpfe + / − / ↺ (ganze Karte). Der Zoom bleibt während der ganzen Runde erhalten. Auch die Auswertungskarte
  lässt sich zoomen. Damit sind Kleinstaaten auf dem Handy antippbar.

## Nächste Schritte (der Reihe nach)

- [x] 0. Grundgerüst: Projekt, Git, `CLAUDE.md`, Startseite mit Sektoren
- [x] 1. Erste Sammlung «Hauptstädte Europas»: Import-Skript aus Wikidata, Spielmodi Multiple Choice und Eintippen
- [ ] 2. Fortschritt speichern (localStorage, Leitner-Boxen) und pro Sammlung anzeigen, wie viel man beherrscht
- [ ] 3. Kartenmodus: ~~Europa~~ (erledigt), Schweizer Kantone (swisstopo), Weltkarte (gleiches Skript, anderer Ausschnitt)
- [ ] 4. Mathematik: Kopfrechnen auf Zeit (generierte Aufgaben, Bestzeiten)
- [ ] 5. Chemie: Periodensystem (Kartenmodus wiederverwenden)
- [ ] 6. Physik und Elektrotechnik (Einheiten, Konstanten, Schaltzeichen, Farbcodes)
- [ ] 7. PWA: aufs Handy installierbar, offline spielbar
- [ ] Optional: GitHub als Backup und GitHub Pages, damit die App online erreichbar ist

## Ideen für später

- Flaggen-Sammlungen pro Kontinent
- Streaks, Abzeichen, Speedruns («alle 26 Kantone»)
- Nachschlage-Ansicht pro Sammlung
- Lernmodus mit Zusatzinfo nach jeder Antwort
- Eintippen: gebräuchliche Nebenformen akzeptieren («Kyjiw» für Kiew, «Chișinău» für Kischinau, «Moldawien»).
  Die Wikidata-Aliasse taugen dafür nicht ungefiltert (enthalten z.B. «Stadtmauer» für San Marino).
- Auswertung: «Nur die Fehler nochmals üben»
- Kartenmodus mit Hauptstadt-Punkten (Koordinaten aus Wikidata P625) statt ganzer Länder
- Zeit und Bestzeit pro Kartenrunde (Speedrun «alle 49 Länder»)

## Entscheidungen

- Web-App statt nativer App: läuft auf PC und Handy, kein App Store, SVG-Karten sind im Browser einfach.
- Kein Backend, solange kein Sync zwischen Geräten nötig ist.
- Projekt liegt lokal (nicht in OneDrive).
- Import-Skripte sind TypeScript und laufen direkt mit Node 24 (`npm run import:<sammlung>`), ohne Zusatzpaket.
  Sie prüfen die Daten streng und schreiben bei Unklarheiten nichts. Die erzeugte Datei nennt die Abfrage in `source`.
- «Europa» = was Wikidata dem Kontinent Europa zuordnet (P30), und nur Einträge vom Typ «Land» oder
  «souveräner Staat». Dadurch sind Russland, Türkei, Kasachstan, Georgien, Zypern und Kosovo dabei,
  Armenien und Aserbaidschan nicht. Färöer, Gibraltar, Guernsey usw. fallen heraus. Keine Handkorrekturen.
- Doppelte ISO-Codes entscheidet das Skript nur mit ausdrücklichem Eintrag in `PREFERRED_ITEM`
  (bisher NL → Q55 «Niederlande» statt «Königreich der Niederlande»).
- Namen sind die deutschen Wikidata-Bezeichnungen, ß wird zu ss. Daher z.B. «Moldau» / «Kischinau», «Kiew».
- Eintippen ist tolerant: Gross-/Kleinschreibung, Leerzeichen, Bindestriche, Akzente, ß/ss und ae/oe/ue
  zählen nicht als Fehler. Weicht die Schreibweise ab, zeigt die App die genaue an.
- Navigation per Hash-Routing (`#/geografie`, `#/sammlung/<id>`), damit Links und Zurück-Taste ohne Server gehen.
- Karten kommen aus Natural Earth (Public Domain), 1:10 Mio., Variante «Sicht Deutschland» (POV DEU) v5.1.2.
  Diese Sicht passt zur Schweizer Haltung und zu den Wikidata-Daten: Kosovo eigenes Land, Krim bei der Ukraine,
  Zypern ganze Insel. `scripts/import-karten.ts` prüft das mit Stichpunkten und bricht sonst ab.
  Projektion: flächentreu azimutal mit Mittelpunkt 10° O / 52° N (wie ETRS89-LAEA). d3-geo nur als
  Entwicklungs-Abhängigkeit für das Skript; die App lädt die fertigen SVG-Pfade (eigene Datei, erst bei Bedarf).
- Seterra dient nur als Vorbild für das Spielprinzip (Land anklicken, mehrere Versuche, Karte füllt sich,
  Kreise für Kleinstaaten). Grafik, Farben und Gestaltung sind eigene; nichts von Seterra kopiert.
- Kartenmodus: «richtig» in der Auswertung heisst «beim ersten Klick». Nach 3 Fehlklicks wird das Land gezeigt.
- Zoom ändert nur die `viewBox` des SVG (eigener Code in `src/maps/zoom.ts` und `useZoomPan.ts`, keine
  Bibliothek). Kreise und Stecknadel behalten auf dem Bildschirm ihre Grösse, Grenzlinien bleiben gleich dünn.
  Wer mehr als 5 Pixel zieht, verschiebt; das zählt nicht als Klick. Höchstens 8-fach. Die Zoom-Knöpfe liegen
  unten rechts, weil dort auf der Europakarte nur graue Umgebung ist.
- Erzeugte Datendateien importieren ihre Typen mit `.ts`-Endung, damit Skripte sie direkt laden können
  (z.B. prüft `import-karten.ts`, ob jedes Land der Sammlung eine Fläche hat).
- Typen: `QuestionType.label` ist jetzt die Frage über dem Wert (kein `{prompt}`-Platzhalter mehr, wegen
  Artikeln wie «die Schweiz»). Neu: `Collection.fieldLabels` und `ModeId`. Später: `Collection.mapId`
  wurde zu `Collection.map` (Karten-ID, `labelField`, Kartenfragen), `ModeId` hat `'map'`,
  `AnswerResult.wrongClicks` zählt Fehlklicks im Kartenmodus.
