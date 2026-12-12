# Roadmap und Stand

Jede Session liest diese Datei zu Beginn und aktualisiert sie am Ende.

## Aktueller Stand

- **2026-12-12:** Projekt aufgesetzt (Vite + React + TypeScript, Git, `CLAUDE.md`). Die Startseite zeigt
  die fünf Sektoren als Platzhalter. Es ist noch nichts spielbar.

## Nächste Schritte (der Reihe nach)

- [x] 0. Grundgerüst: Projekt, Git, `CLAUDE.md`, Startseite mit Sektoren
- [ ] 1. Erste Sammlung «Hauptstädte Europas»: Import-Skript aus Wikidata, Spielmodi Multiple Choice und Eintippen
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

## Entscheidungen

- Web-App statt nativer App: läuft auf PC und Handy, kein App Store, SVG-Karten sind im Browser einfach.
- Kein Backend, solange kein Sync zwischen Geräten nötig ist.
- Projekt liegt lokal (nicht in OneDrive).
