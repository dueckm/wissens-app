# Roadmap und Stand

Jede Session liest diese Datei zu Beginn und aktualisiert sie am Ende.

## Aktueller Stand

- **2026-12-12:** Projekt aufgesetzt (Vite + React + TypeScript, Git, `CLAUDE.md`). Die Startseite zeigt
  die fünf Sektoren als Platzhalter.
- **2026-12-12:** «Hauptstädte Europas» ist spielbar (49 Länder aus Wikidata). Start → Geografie → Sammlung →
  Einstellungen (Richtung Land ↔ Hauptstadt, Multiple Choice oder Eintippen, 10 Fragen oder alle) →
  Runde mit Rückmeldung nach jeder Frage → Auswertung mit Fehlerliste. Noch kein gespeicherter Fortschritt.

## Nächste Schritte (der Reihe nach)

- [x] 0. Grundgerüst: Projekt, Git, `CLAUDE.md`, Startseite mit Sektoren
- [x] 1. Erste Sammlung «Hauptstädte Europas»: Import-Skript aus Wikidata, Spielmodi Multiple Choice und Eintippen
- [ ] 2. Fortschritt speichern (localStorage, Leitner-Boxen) und pro Sammlung anzeigen, wie viel man beherrscht
- [ ] 3. Kartenmodus mit den 26 Schweizer Kantonen, danach Weltkarte (Länder anklicken)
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
- Typen: `QuestionType.label` ist jetzt die Frage über dem Wert (kein `{prompt}`-Platzhalter mehr, wegen
  Artikeln wie «die Schweiz»). Neu: `Collection.fieldLabels` und `ModeId`.
