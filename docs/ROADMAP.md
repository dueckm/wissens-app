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
- **2026-12-12:** «Schweizer Kantone» ist spielbar (26 Kantone aus Wikidata) in allen drei Modi. Fragen:
  Kanton ↔ Hauptort, Kürzel ↔ Kanton und auf der Karte Kanton, Hauptort oder Kürzel. Die Schweizer Karte
  zeigt die Kantone (swisstopo), die Seen ab 10 km² (BAFU) und die Nachbarländer (Natural Earth).
  Eintippen akzeptiert jetzt auch fehlende Punkte («St Gallen»). Die Karte füllt auf breiten Bildschirmen
  den Platz ohne seitliche Ränder.
- **2026-12-12:** «Hauptstädte der Welt» ist spielbar (202 Länder aus Wikidata) in allen drei Modi, mit einer
  Weltkarte (Natural Earth, Equal-Earth-Projektion, ohne Antarktis, grosse Seen ab 5000 km² blau). Europa und
  Welt entstehen aus einem gemeinsamen Skript (`npm run import:hauptstaedte`). Länder mit mehreren
  Hauptstädten zeigen alle («La Paz / Sucre»). Die Weltkarte lässt sich bis 32-fach zoomen, damit die
  Klick-Kreise der Karibik- und Pazifikinseln auf dem Handy getrennt antippbar sind. Eintippen ignoriert jetzt
  auch Apostrophe («NDjamena», «St Georges»).
- **2026-12-12:** Hauptstädte aller Kontinente sind spielbar, jede Sammlung mit eigener Karte: Afrika (54),
  Asien (48), Nordamerika mit Mittelamerika und Karibik (26), Südamerika (12), Ozeanien (16). Alle Länderkarten
  (auch Europa) zeigen Seen ab 5000 km². Die Zoom-Knöpfe liegen jetzt unter der Karte neben dem Hinweis, weil
  sie auf Welt- und Kontinentkarten sonst Länder verdeckten (z.B. Neuseeland, Zypern, Osttimor).
  **Damit ruht die Geografie vorerst; als Nächstes kommen auf Wunsch des Benutzers die Naturwissenschaften.**

## Nächste Schritte (der Reihe nach)

- [x] 0. Grundgerüst: Projekt, Git, `CLAUDE.md`, Startseite mit Sektoren
- [x] 1. Erste Sammlung «Hauptstädte Europas»: Import-Skript aus Wikidata, Spielmodi Multiple Choice und Eintippen
- [ ] 2. Fortschritt speichern (localStorage, Leitner-Boxen) und pro Sammlung anzeigen, wie viel man beherrscht
- [x] 3. Kartenmodus: Europa, Schweizer Kantone, Weltkarte («Hauptstädte der Welt»), alle Kontinente
- [ ] 4. Mathematik: Kopfrechnen auf Zeit (generierte Aufgaben, Bestzeiten)
- [ ] 5. Chemie: Periodensystem (Kartenmodus wiederverwenden)
- [ ] 6. Physik und Elektrotechnik (Einheiten, Konstanten, Schaltzeichen, Farbcodes)
- [ ] 7. PWA: aufs Handy installierbar, offline spielbar

**Nächster Schritt (Wunsch des Benutzers, 2026-12-12):** Naturwissenschaften beginnen, also Schritt 5
(Chemie, Periodensystem) oder 6 (Physik und Elektrotechnik); zu Beginn der Session fragen, welcher.
Schritt 2 (Fortschritt) bleibt offen.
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
- Kantone: Kantonswappen (offene Lizenz prüfen), Bezirke oder Gemeinden eines Kantons
- Eintippen bei «A / B»: nach richtiger Teilantwort auch die andere zeigen («Herisau / Trogen»)
- Kleinere Seen auf der Europakarte (Genfersee, Bodensee …); heute erst ab 5000 km²
- Kartenmodus: Meldung bei Namen in der Mehrzahl stimmt nicht («Das ist Cookinseln», auch Niederlande,
  Malediven, Vereinigte Staaten …). Lösung z.B. «Angeklickt: Cookinseln»
- Weltkarte auf dem Handy im Hochformat ist nur ca. 150 px hoch: Hinweis «Handy quer halten» oder eine
  höhere Karte (z.B. ohne Arktis) prüfen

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
  Wer mehr als 5 Pixel zieht, verschiebt; das zählt nicht als Klick. Höchstens 8-fach, ausser die Karte
  sagt etwas anderes (`MapData.maxZoom`, Weltkarte 32-fach, Nordamerika 16-fach). Die Zoom-Knöpfe liegen
  unter der Karte rechts neben dem Hinweis bzw. der Legende (`footer` von `ClickableMap`). Früher lagen sie
  unten rechts auf der Karte; auf Welt- und Kontinentkarten verdeckten sie dort Länder.
- Kantone: ID = Kürzel aus dem ISO-3166-2-Code (`CH-ZH` → `ZH`). Name = deutsche Wikidata-Bezeichnung ohne
  «Kanton » davor. Hat ein Kanton laut Wikidata mehrere gleichrangige Hauptorte (Appenzell Ausserrhoden:
  Herisau, Trogen), gelten alle: Anzeige «Herisau / Trogen». Beim Eintippen zählt jeder einzeln. Keine
  Wahl von Hand.
- Eintippen: Eine Lösung «A / B» akzeptiert A oder B allein; Punkte und Apostrophe (’ ' ʻ) zählen nicht.
- «Welt» = alle Einträge vom Typ «Land» oder «souveräner Staat» mit ISO-Code, gleiche Regel wie Europa ohne
  Kontinent: 202 Länder, auch Taiwan, Palästina, Kosovo, Vatikanstadt, Cookinseln, Niue, Aruba, Curaçao und
  Sint Maarten. Europa ist die Teilmenge mit Kontinent Europa; beide kommen aus derselben Abfrage.
- Namen: deutsche Wikidata-Bezeichnung, sonst die mehrsprachige (`mul`), z.B. «Abuja», «St. John's».
  Mehrere gleichrangige Hauptstädte (Bolivien, Sri Lanka, Südafrika, Eswatini, Jemen, Palästina) gelten
  alle, wie bei den Kantonen. Bewusste Namenswahl nur über `PREFERRED_NAME` und nur mit einem Namen, den
  Wikidata als deutsche Bezeichnung, deutschen Alias oder `de-ch` führt (bisher: «Nauru» statt «Naoero»).
- Weltkarte: Equal Earth mit Mittelpunkt 10° O (Schnittkante 170° W, Fidschi/Samoa/Tonga bleiben ganz),
  57° S bis 84° N, 1400 px breit (ca. 250 KB, gezippt 95 KB). Seen von Natural Earth ab 5000 km², weil
  Natural Earth die Seen (ausser dem Kaspischen Meer) zur Landfläche zählt. Länder, die kleiner als ein
  Zehntelpixel sind (Vatikanstadt), erscheinen nur als Klick-Kreis.
- Klick-Kreise: Massgebend ist die grösste Teilfläche eines Landes (unter 10 px), und der Kreis sitzt auf ihr.
  So bekommen verstreute Inselstaaten (Kiribati, Malediven) einen Kreis. Bei Kiribati liegt er auf Kiritimati,
  der grössten Insel, nicht bei der Hauptstadt Tarawa.
- Schweizer Karte: Kantonsgrenzen von swisstopo (swissBOUNDARIES3D, Datenstand 01.01.2026) und Seen vom
  BAFU, beides über die Schnittstelle api3.geo.admin.ch als GeoJSON. Das Skript dreht falsch herum laufende
  Ringe um und prüft jede Kantonsfläche auf ±1 % gegen die Angabe von swisstopo. Die Kantone von swisstopo und
  von Wikidata müssen genau übereinstimmen.
  Seen ab 10 km² (ganzer See, auch der ausländische Teil) liegen blau obenauf und lassen Klicks zum Kanton
  darunter durch. Nachbarländer aus Natural Earth haben IDs mit Präfix `land-`, weil sich Länder- und
  Kantonscodes überschneiden (FR = Frankreich / Freiburg). Die Schweiz von Natural Earth liegt grau unter den
  Kantonen, damit an der Grenze zwischen den beiden Quellen keine Lücken entstehen.
- Kartenrahmen: Das Seitenverhältnis kommt aus den Kartendaten (CSS-Variable `--map-ratio`). Der Rahmen ist
  höchstens so breit, dass die Karte samt Knopfzeile darunter in die Fensterhöhe passt.
- Kontinente = Wikidata P30, nur «Land» oder «souveräner Staat», wie bei Europa. Russland, Türkei und
  Kasachstan sind in Europa und Asien. Nordamerika schliesst Mittelamerika und die Karibik ein; Nord- und
  Südamerika sind getrennt wie bei Wikidata. Ozeanien = die beiden Wikidata-Einträge «Ozeanien» Q55643 und
  Q538 zusammen. Jedes Land muss einen Kontinent haben, sonst bricht `import-hauptstaedte.ts` ab.
- Kontinentkarten: flächentreu azimutal mit Mittelpunkt im Kontinent (Hilfsfunktion `continentView` in
  `import-karten.ts`), Russland auf der Asienkarte im Norden abgeschnitten, Südamerika im Hochformat und
  700 px breit. Alle Länderkarten zeigen Seen von Natural Earth ab 5000 km².
- Quellenangaben einer Karte: Liste `credits` in `src/maps/index.ts`, angezeigt mit `MapCredits`.
- Erzeugte Datendateien importieren ihre Typen mit `.ts`-Endung, damit Skripte sie direkt laden können
  (z.B. prüft `import-karten.ts`, ob jedes Land der Sammlung eine Fläche hat).
- Typen: `QuestionType.label` ist jetzt die Frage über dem Wert (kein `{prompt}`-Platzhalter mehr, wegen
  Artikeln wie «die Schweiz»). Neu: `Collection.fieldLabels` und `ModeId`. Später: `Collection.mapId`
  wurde zu `Collection.map` (Karten-ID, `labelField`, Kartenfragen), `ModeId` hat `'map'`,
  `AnswerResult.wrongClicks` zählt Fehlklicks im Kartenmodus.
