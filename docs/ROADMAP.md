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
- **2026-12-13:** Chemie: «Chemische Elemente» ist spielbar (alle 118 Elemente aus Wikidata) in allen drei
  Modi. Multiple Choice und Eintippen: Symbol ↔ Element, Ordnungszahl ↔ Element. Statt einer Karte gibt es ein
  leeres, anklickbares **Periodensystem** (Modus «Periodensystem»): Element, Symbol oder Ordnungszahl wird
  gezeigt, man klickt das Feld an. Periodensystem und Sammlung entstehen aus einem Skript
  (`npm run import:elemente`), Periode und Gruppe jedes Elements kommen aus Wikidata.
- **2026-12-13:** Elemente einer Elementgruppe zuordnen («Fluor → Halogene»): neue Fragen Element →
  Elementgruppe und Symbol → Elementgruppe (Multiple Choice und Eintippen), 11 Gruppen «nach Spalten» aus
  Wikidata. Die Wunschliste des Benutzers ist mit seinen Antworten nachgeführt.
- **2026-12-13:** Die App ist online: https://dueckm.github.io/wissens-app/ (GitHub Pages, öffentliches
  Repository `dueckm/wissens-app`). Jeder Push auf `main` baut und veröffentlicht sie neu.
- **2026-12-13:** Hauptstadt als Punkt: In allen 7 Hauptstädte-Sammlungen gibt es die Fragerichtung
  «Hauptstadt → Punkt». Alle Hauptstädte der Karte sind Punkte, man klickt den gesuchten an («Wo liegt diese
  Hauptstadt? Dublin»). Bis zu 3 Versuche, ein Fehlklick nennt die Stadt («Das ist London»), danach blinkt
  der gesuchte Punkt. Die Auswertung zeigt die eingefärbten Punkte. Koordinaten aus Wikidata.
- **2026-12-13:** Neuer Sektor **Musik** mit dem ersten **Spiel auf Zeit**: «Noten lesen auf Zeit». Eine ganze Note
  im Violin- oder Bassschlüssel wird gezeigt, man drückt ihren deutschen Namen; 30 Sekunden, richtig +1, falsch −2.
  Level einfach: Violin c¹–c³, Bass C–c¹, ohne Vorzeichen, Knöpfe c d e f g a h. Level schwierig: Violin e–e³,
  Bass G₁–g¹, oft mit Vorzeichnung (alle 15 Dur-Vorzeichnungen bis 7 ♯ / 7 ♭), zusätzlich je eine Knopfreihe mit
  ♭ (ces … b) und ♯ (cis … his). Schlüssel wählbar (Violin, Bass, gemischt). Nach der Runde ein eigener
  Bildschirm mit Ergebnis, Rangliste aller Versuche (6 Listen: Level × Schlüssel, im Browser gespeichert) und den
  Fehlern als kleine Notenbilder. Daten und Zeichen erzeugt `npm run import:noten` (LilyPond, tonal, Bravura).
  Zeitrunde und Rangliste sind allgemein gebaut (`src/core/timed.ts`, `src/games/`), Kopfrechnen kann sie übernehmen.
- **2026-12-13:** Noten lesen mit der Tastatur (Wunsch des Benutzers, für schnellere Eingabe): 1–7 = c bis h (auch
  Ziffernblock), Q W E R T Z U = ces bis b, A S D F G H J = cis bis his. Die Taste steht klein auf jedem Knopf
  (auf Handy und Tablet ausgeblendet).
- **2026-12-13:** Neues Thema **Analysis** (Sektor Mathematik), erster Schritt: Sammlung «Einheitskreis: Sinus und
  Kosinus» mit 10 Winkeln (−90°, −60°, −45°, −30°, 0°, 30°, 45°, 60°, 90°, 180°), je in Grad und Bogenmass. Modus
  «Einheitskreis»: Winkel (Grad oder Bogenmass) oder Koordinaten (cos, sin) werden gezeigt, man klickt den Punkt
  auf dem Kreis an (wie «Hauptstadt als Punkt»). Multiple Choice: Grad/Bogenmass → Sinus/Kosinus, Grad ↔ Bogenmass,
  Koordinaten → Grad/Bogenmass. Kein Eintippen. Die Werte berechnet `npm run import:einheitskreis`. Die ganze
  Analysis-Wunschliste des Benutzers (12 Punkte) steht in der Wunschliste unten als Ausbauplan.
- **2026-12-13:** Analysis Punkt 2: Spiel auf Zeit **«Graphen erkennen auf Zeit»**. Ein Funktionsgraph mit Raster und
  Zahlen an den Achsen wird gezeigt, man drückt die Formel: x, x², x³, √x, 1/x, |x| (Tasten 1–6), eˣ, ln x, sin x,
  cos x, tan x (Tasten Q–T). 30 Sekunden, richtig +1, falsch −2, Rangliste pro Level. Level einfach: immer x von −4
  bis 4. Level schwierig: zufälliger Massstab (x von −1 bis 1 bis −16 bis 16), man muss die Zahlen lesen. Nach der
  Runde die Fehler als kleine Graphen. Die Punktzahl heisst jetzt bei 1 «1 Punkt» (auch bei «Noten lesen»).

## Nächste Schritte (der Reihe nach)

- [x] 0. Grundgerüst: Projekt, Git, `CLAUDE.md`, Startseite mit Sektoren
- [x] 1. Erste Sammlung «Hauptstädte Europas»: Import-Skript aus Wikidata, Spielmodi Multiple Choice und Eintippen
- [ ] 2. Fortschritt speichern (localStorage, Leitner-Boxen) und pro Sammlung anzeigen, wie viel man beherrscht
- [x] 3. Kartenmodus: Europa, Schweizer Kantone, Weltkarte («Hauptstädte der Welt»), alle Kontinente
- [ ] 4. Mathematik: Kopfrechnen auf Zeit (generierte Aufgaben, Bestzeiten). Zeitrunde und Rangliste gibt es schon
  (`src/core/timed.ts`, `src/games/`, siehe «Noten lesen auf Zeit»)
- [x] 5. Chemie: Periodensystem (Kartenmodus wiederverwenden)
- [ ] 6. Physik und Elektrotechnik (Einheiten, Konstanten, Schaltzeichen, Farbcodes)
- [ ] 7. PWA: aufs Handy installierbar, offline spielbar

**Nächster Schritt (Wunsch des Benutzers, 2026-12-13):** Die klaren Punkte sind fertig. Jetzt mit dem
Benutzer alle Punkte der Wunschliste durchgehen, die mit «später» markiert sind, und «Grössenordnungen»
klären. Schritt 2 (Fortschritt) bleibt offen.
**Analysis (seit 2026-12-13):** Punkte 1 (Einheitskreis) und 2 (Graphen erkennen) sind fertig. Nächster Punkt der
Analysis-Liste: 3. «Verschiebungen und Skalierungen von Graphen erkennen» (vorher mit dem Benutzer klären, z.B. f(x − a),
f(x) + b, a·f(x), f(a·x), Spiegelungen; Graph `src/components/FunctionGraph.tsx` wiederverwenden).
- [x] GitHub als Backup und GitHub Pages: https://dueckm.github.io/wissens-app/ (2026-12-13)

## Wunschliste des Benutzers (2026-12-13)

Lose Sammlung des Benutzers, nach Sektoren geordnet. Die Abkürzungen stammen aus seinem Studium:
ITET = Informationstechnologie und Elektrotechnik, ANAL = Analysis, Linalg = lineare Algebra,
MatWis = Materialwissenschaft, PSE = Periodensystem der Elemente. «(offen)» heisst: vor dem Umsetzen
nachfragen, was genau gemeint ist und woher die Daten kommen. «(später)» heisst: Der Benutzer will das
nochmals besprechen, wenn die klaren Punkte erledigt sind. Antworten des Benutzers vom 2026-12-13 sind
eingearbeitet.

- **Geografie:** Kantone (erledigt), Hauptstädte (erledigt), Hauptstadt als Punkt auf der Karte
  anklicken (erledigt), Flaggen Europa und Welt (Flagge
  zeigen → Land auf der Karte anklicken), deutsche Bundesländer, russische Oblaste (Föderationssubjekte).
  Gestrichen: Städte Deutschlands und der Schweiz (der Benutzer meinte die Hauptstädte als Punkt).
- **Mathematik:** Kopfrechnen («Quick Maths», Schritt 4), Zweierpotenzen, Quadratzahlen,
  Skalar- und Vektorprodukt, Determinanten (was passiert beim Vertauschen oder Ändern von Zeilen), Rang,
  Grössenordnungen (offen). Gestrichen: Dezimalzahlen.
  - **Analysis (ANAL, neues grosses Thema, 2026-12-13):** «humble von Anfang an», Schritt für Schritt. Die
    Reihenfolge ist der Ausbauplan des Benutzers:
    1. Einheitskreis: Winkel ↔ Sinus ↔ Kosinus. (erledigt 2026-12-13; später denkbar: alle 16 Winkel, Tangens,
       Spiel auf Zeit)
    2. Funktionen und ihre Graphen erkennen. (erledigt 2026-12-13 als Spiel auf Zeit; später denkbar: Arkus- und
       Hyperbelfunktionen, umgekehrt Formel → Graph)
    3. Verschiebungen und Skalierungen von Graphen erkennen.
    4. Standardableitungen abrufen.
    5. Stammfunktionen und Standardintegrale abrufen.
    6. Integrationsmethode auswählen.
    7. Standardgrenzwerte erkennen.
    8. Wachstum von Logarithmen, Potenzen, Exponentialfunktionen und Fakultäten vergleichen.
    9. Taylorentwicklungen der Standardfunktionen.
    10. Passenden Konvergenztest für Reihen auswählen.
    11. Komplexe Zahlen: kartesische Form ↔ Polarform, Betrag und Argument.
    12. Gerade, ungerade und periodische Funktionen erkennen.
- **Chemie:** Element tracken (erledigt: im Periodensystem anklicken und einer Elementgruppe zuordnen),
  gängige Moleküle (Name ↔ Formel), Reaktionstypen, funktionelle Gruppen.
- **Werkstoffe (MatWis):** Fachbegriffe Deutsch ↔ Englisch (später), Spannungs-Dehnungs-Kurven (später),
  Phasendiagramme (später), Werkstoff → Werkstoffklasse.
- **Physik und Elektrotechnik:** Grösse ↔ Formelzeichen ↔ Einheit, Gesetze aus dem Formelbüchlein
  (später), Schaltzeichen, SI-Präfixe, Einheiten umrechnen, Diagramme deuten (später).
- **Musik (neuer Sektor):** Noten lesen auf Zeit («Quick Notenlesen», erledigt).

## Ideen für später

- Flaggen-Sammlungen pro Kontinent
- Streaks, Abzeichen, Speedruns («alle 26 Kantone»)
- Nachschlage-Ansicht pro Sammlung
- Lernmodus mit Zusatzinfo nach jeder Antwort
- Eintippen: gebräuchliche Nebenformen akzeptieren («Kyjiw» für Kiew, «Chișinău» für Kischinau, «Moldawien»).
  Die Wikidata-Aliasse taugen dafür nicht ungefiltert (enthalten z.B. «Stadtmauer» für San Marino).
- Auswertung: «Nur die Fehler nochmals üben»
- Zeit und Bestzeit pro Kartenrunde (Speedrun «alle 49 Länder»)
- Kantone: Kantonswappen (offene Lizenz prüfen), Bezirke oder Gemeinden eines Kantons
- Eintippen bei «A / B»: nach richtiger Teilantwort auch die andere zeigen («Herisau / Trogen»)
- Kleinere Seen auf der Europakarte (Genfersee, Bodensee …); heute erst ab 5000 km²
- Kartenmodus: Meldung bei Namen in der Mehrzahl stimmt nicht («Das ist Cookinseln», auch Niederlande,
  Malediven, Vereinigte Staaten …). Lösung z.B. «Angeklickt: Cookinseln»
- Weltkarte auf dem Handy im Hochformat ist nur ca. 150 px hoch: Hinweis «Handy quer halten» oder eine
  höhere Karte (z.B. ohne Arktis) prüfen
- Periodensystem: Symbol im Feld zeigen, sobald ein Element gefunden ist; nach der Runde nach
  Elementgruppen einfärben
- Periodensystem auf dem Handy im Hochformat: Felder nur ca. 18 px gross, ohne Zoom knapp antippbar
- Elemente eintippen: Gross-/Kleinschreibung beim Symbol zählt heute nicht («co» gilt als richtig, «CO» ist
  aber Kohlenmonoxid). Hinweis bei falscher Grossschreibung prüfen
- Elemente eintippen: Nebennamen akzeptieren («Jod», «Wismut», «Kobalt»). Die Wikidata-Aliasse enthalten
  auch Symbole und alte Schreibweisen, deshalb nur gefiltert
- Kantonshauptorte als Punkte auf der Schweizer Karte (gleicher Punktmodus wie bei den Hauptstädten)
- Punktmodus: umgekehrte Frage «Welche Stadt ist das?» (Punkt blinkt, Name eintippen oder auswählen)
- Noten lesen: Vorzeichen direkt vor der Note
  (Versetzungszeichen, Auflösungszeichen); weitere Schlüssel (Alt, Tenor); Tonart benennen («Welche Tonart hat
  diese Vorzeichnung?»)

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
- Elemente = Wikidata «chemisches Element» (Q11344) ohne «hypothetisches Element» (Q1299291): genau
  Ordnungszahl 1 bis 118. ID = Symbol (`Fe`). Name = deutsche Wikidata-Bezeichnung (Iod, Bismut, Caesium).
  Periode und Gruppe: Das Element ist «Teil von» (P361) einer Periode bzw. Gruppe, deren Nummer als
  Qualifikator P1545 bei «ist ein» steht. Das Skript bricht ab bei Lücken, doppelten Feldern oder einer
  f-Zeile, die nicht genau 15 Elemente hat.
- Periodensystem: 18 Spalten wie in den meisten Schulbüchern. Regel: In einer Periode mit Elementen ohne
  Gruppe (f-Block) kommen diese und alle Elemente der Gruppe 3 in eine Zeile unter der Tabelle (La–Lu, Ac–Lr);
  in Gruppe 3 steht dort ein grauer, nicht anklickbarer Platzhalter. Wikidata setzt sowohl La als auch Lu
  (und Ac, Lr) in Gruppe 3, so muss die App diesen Fachstreit nicht entscheiden. Die Felder sind leer
  (wie eine stumme Karte). Die Grafik ist eigene Darstellung, erzeugt von `scripts/import-elemente.ts`.
- Elementgruppen «nach Spalten» (Wahl des Benutzers, statt «nach Art» wie Halbmetalle/Nichtmetalle, wo
  Wikidata für Po, Nh, Fl, Mc, Lv keine Angabe hat): Alkalimetalle, Erdalkalimetalle, Borgruppe,
  Kohlenstoffgruppe, Stickstoffgruppe, Chalkogene, Halogene, Edelgase, Übergangsmetalle, Lanthanoide,
  Actinoide. Regel: die erste Gruppe aus `CATEGORY_ITEMS` (`import-elemente.ts`), von der das Element laut
  Wikidata «Teil» ist (P361). Nichtmetalle steht zuletzt als Ausweichgruppe, deshalb ist Wasserstoff
  «Nichtmetalle» (steht in Gruppe 1, ist aber kein Alkalimetall). Namen aus Wikidata. Die umgekehrte Frage
  (Gruppe → Element) gibt es nicht, weil sie mehrere richtige Antworten hätte.
- Kartenmodus für Nicht-Landkarten: `CollectionMap.title` benennt den Modus («Periodensystem», sonst
  «Karte»), `MapData.plain` gibt neutralen statt Meer-Hintergrund. Eine Grafik ohne fremde Quelle hat leere
  `credits`; dann steht nirgends «Karte: …». Meldungen sind neutral («X blinkt», «Wird geladen …»).
- Hauptstadt als Punkt: Koordinaten aus Wikidata (P625 der Hauptstadt). Hat eine Hauptstadt mehrere
  Koordinaten, gilt der Mittelwert, wenn sie höchstens 5 km auseinander liegen (Amman 2.2 km, Damaskus
  0 km); sonst bricht `import-hauptstaedte.ts` ab, ebenso bei fehlender Koordinate. `import-karten.ts`
  rechnet die Punkte mit derselben Projektion wie die Länder in Kartenpixel um (`MapData.points`) und bricht
  ab, wenn einer ausserhalb der Karte liegt. Die Schweizer Karte hat keine Punkte.
- Punktmodus, Klick: Nicht das Element unter der Maus zählt, sondern der Abstand. Getroffen sind alle Punkte
  im Umkreis von 12 Bildschirmpixeln, die höchstens 4 Pixel weiter weg sind als der nächste. Ist der gesuchte
  dabei, ist es richtig; sonst nennt die Meldung den nächsten. Grund: Manche Hauptstädte liegen fast
  aufeinander (Rom / Vatikanstadt 3 km, Jerusalem / Ostjerusalem 1 km, Kinshasa / Brazzaville 7 km). Rom und
  Vatikanstadt liegen auf der Europakarte 0.4 Kartenpixel auseinander, auch bei 8-fachem Zoom nur ca. 2
  Bildschirmpixel; ein Klick zählt deshalb immer für beide. Ein Klick neben alle Punkte bewirkt nichts.
  Länder sind im Punktmodus nur Hintergrund (kein Hover, nicht anklickbar). Punkte behalten beim Zoomen
  ihre Grösse. Bei Ländern mit mehreren Hauptstädten (La Paz / Sucre) zählt jeder ihrer Punkte.
- Typen für Punkte: `Item.points` (Name und Länge/Breite), `MapQuestion.target` (`'area'` oder `'point'`,
  ohne Angabe Fläche), `MapData.points` (projizierte Punkte mit Item-ID und Name). Bei Punktfragen ist die
  Antwort der Ort selbst (`promptField`). `ClickableMap.onSelect` liefert eine Liste von Treffern.
- Typen: `QuestionType.label` ist jetzt die Frage über dem Wert (kein `{prompt}`-Platzhalter mehr, wegen
  Artikeln wie «die Schweiz»). Neu: `Collection.fieldLabels` und `ModeId`. Später: `Collection.mapId`
  wurde zu `Collection.map` (Karten-ID, `labelField`, Kartenfragen), `ModeId` hat `'map'`,
  `AnswerResult.wrongClicks` zählt Fehlklicks im Kartenmodus.
- Spiele auf Zeit (`src/games/`, Typ `TimedGame` in `src/core/timed.ts`): keine Sammlung mit festen Einträgen,
  sondern `newTask` lost jede Aufgabe neu aus. Ein Spiel nennt Dauer, Abzug, Einstellungen (Auswahlknöpfe),
  Antwortknöpfe in Reihen (mit Tasten) und ein `Prompt`-Bild. Wertung: richtig +1, falsch −Abzug (kann negativ
  werden), Treffsicherheit = richtig / alle Antworten. Nach einem Fehler steht die Lösung 0.8 s (die Zeit läuft
  weiter), dann kommt die nächste Aufgabe. Vor der Runde 3-2-1. `src/core/types.ts` bekam nur `SectorId` 'musik'.
- Ranglisten: im Browser (`localStorage`, Schlüssel `wissens-app.rangliste.<spiel>.<einstellungen>`, z.B.
  `notenlesen.schwierig.bass`), eine Liste pro Kombination der Einstellungen, alle Versuche (höchstens 500).
  Reihenfolge: Punkte, bei Gleichstand Treffsicherheit, dann der ältere Versuch. Angezeigt: Top 10 und der eigene
  Versuch, umschaltbar zwischen den Listen. Spiel-IDs und Einstellungswerte nie umbenennen.
- Noten lesen, Fakten: nicht aus dem Gedächtnis, sondern `scripts/import-noten.ts` liest LilyPond 2.26.0
  (deutsche Notennamen, Lage der Schlüssel, Reihenfolge und Höhe der Vorzeichen) und prüft die Vorzeichnungen
  gegen tonal (Dur-Tonleiter jeder Vorzeichnung). Bricht ab, wenn ein Name fehlt oder doppelt ist oder tonal und
  LilyPond nicht übereinstimmen. Oktaven in Helmholtz-Schreibweise wie der Benutzer (c1 = c¹ = eingestrichenes c,
  G1 = G₁ = Kontra-G).
- Noten lesen, Grafik: Zeichen (Schlüssel, ganze Note, ♯, ♭) aus der Notenschrift Bravura (SIL OFL 1.1), mit
  opentype.js aus der OTF-Datei gelesen und gegen die Bravura-Masse geprüft. Das Notenbild baut `Staff.tsx` im
  Browser aus diesen Teilen (kein Einzelbild pro Note). Ganze Note, damit keine Halsrichtung nötig ist. Die Note
  steht immer an derselben Stelle rechts der breitesten Vorzeichnung, die Bildhöhe ist pro Level fest, damit
  nichts springt.
- Noten lesen, Ablauf (Wahl des Benutzers): Vorzeichnungen kommen in Blöcken von 1 bis 5 Noten (je 20 %); jeder
  neue Block ist zur Hälfte ohne Vorzeichnung, sonst eine der 14 anderen (nie dieselbe zweimal hintereinander).
  Nie zweimal dasselbe Bild hintereinander. Knöpfe deutsch beschriftet (cis, es, b), die Oktave zählt nicht.
- Noten lesen, Prüfung: Ein Prüf-Skript im Browser las nur das gezeichnete Bild (Lage von Note, Linien,
  Schlüssel, Vorzeichen), bestimmte den Namen mit eigenen Regeln und spielte ganze Runden in allen 6
  Einstellungen: alle Antworten richtig, Hilfslinien und Vorzeichnungen wie üblich gesetzt.
- Tasten bei Spielen auf Zeit: `AnswerButton.keys` nennt die Lage der Taste (`KeyboardEvent.code`, z.B. `Digit1`,
  `KeyQ`), nicht das Zeichen. So gilt dieselbe Taste mit jedem Tastaturlayout und mit Shift. Die Schweizer Z-Taste
  heisst dort `KeyY`. Gedrückt halten zählt nur einmal. Noten lesen: Die Tastenreihen entsprechen den Knopfreihen
  (1–7, Q–U, A–J). Die Buchstaben c–h als Tasten gibt es nicht mehr, weil sie mit diesen Reihen kollidieren.
- Analysis, Reihenfolge: Die Wunschliste des Benutzers (Mathematik → Analysis) ist der Ausbauplan, ein Punkt pro
  Session, klein und fertig.
- Einheitskreis, Form (Wahl des Benutzers): nur als Sammlung, kein Spiel auf Zeit. Winkel von −180° (ohne) bis
  180°: Vielfache von 90° überall, Vielfache von 30° und 45° nur im 1. und 4. Quadranten (−90° bis 90°), damit dort
  der Schwerpunkt liegt. Der 4. Quadrant heisst −30°, −45°, −60° (nicht 330° usw.). Das ergibt 10 Winkel. Grad und
  Bogenmass beide. Item-ID = Grad als Text (`-60`, `0`, `180`), nie umbenennen.
- Einheitskreis, Fakten: keine fremde Quelle, sondern `scripts/import-einheitskreis.ts` berechnet alles: Winkel aus
  der Regel oben, sin/cos aus `Math.sin`/`Math.cos`, exakter Wert ±√k/2 (k = 4·v² muss ganzzahlig 0–4 sein),
  Bogenmass als gekürzter Bruch mal π. Ein eigener Parser rechnet jeden angezeigten Text zurück (Abweichung
  < 1e-12), dazu sin² + cos² = 1 und alle Punkte verschieden. Sonst bricht das Skript ab. `source` der Sammlung ist
  der Link auf das Skript auf GitHub.
- Einheitskreis, Schreibweise: echtes Minus, `1/2` statt «½» (passt zu `√2/2`, `√3/2`), Bogenmass `−π/3`, `π`, `0`,
  Punkte als `(cos, sin)`, z.B. `(√3/2, 1/2)`. Sinus allein → Winkel wird nicht gefragt (mehrdeutig: sin 0° =
  sin 180°); Koordinaten → Winkel ist eindeutig.
- Einheitskreis, Modi (Wahl des Benutzers): nur Knöpfe, kein Eintippen (√ ist auf dem Handy mühsam). Dafür neu
  `Collection.modes` (`src/core/types.ts`): Modi, die eine Sammlung anbietet; ohne Angabe wie bisher alle passenden.
- Grafiken mit Linien und Text: `MapShape.line` (nur Linie, ohne Füllung, lässt Klicks durch, Farbe `--muted`) und
  `MapData.labels` (Beschriftung). Erster Einsatz: Kreis, Achsen und «cos»/«sin» beim Einheitskreis. Gedacht auch
  für spätere Graphen (Analysis Punkt 2 und 3).
- Einheitskreis, Prüfung: Ein Prüf-Skript im Browser las nur die gezeigte Frage und die gezeichneten Punkte, rechnete
  den Winkel selbst aus und klickte bzw. wählte die Antwort: alle 3 Kreis- und 8 Multiple-Choice-Richtungen,
  jeweils alle 10 Winkel richtig und jede Frage mit genau einem passenden Knopf. Auf dem Handy (375 px) liegen die
  Punkte 30°/45°/60° ca. 33 px auseinander und sind getrennt antippbar.
- Graphen erkennen, Form (Wahl des Benutzers): Spiel auf Zeit (`src/games/graphen/`, ID `graphen`, Ranglisten
  `graphen.einfach` und `graphen.schwierig`), Knöpfe mit Formel statt Namen, 11 Funktionen (Potenzen, Wurzel,
  Betrag, eˣ, ln x, sin, cos, tan; ohne Arkus- und Hyperbelfunktionen). Nie zweimal dieselbe Funktion hintereinander.
- Graphen erkennen, Level (Wahl des Benutzers): Einfach immer x von −4 bis 4; Schwierig zufällig x bis ±1, ±2, ±4,
  ±8 oder ±16. Immer gleicher Massstab auf beiden Achsen, y = ¾ der Breite, Ursprung in der Mitte. Rasterabstand
  1, 2 oder 5 mal eine Zehnerpotenz (etwa 8 Linien), Zahlen mit Punkt als Dezimalzeichen (de-CH) und echtem
  Minus. Die Kurve muss auf mindestens 20 % der Breite sichtbar sein, sonst wird neu gelost (1/x bei ±1 wäre
  unsichtbar). Bei ±1 sehen sin x und x fast gleich aus; das ist gewollt (Zahlen lesen).
- Funktionsgraphen berechnen (`src/core/plot.ts`): kein Import-Skript, weil nichts importiert wird; der Browser
  rechnet mit `Math.*`. 800 Abtaststellen, x = 0 immer dabei. Unterbruch, wo der Wert keine endliche Zahl ist oder
  zwischen zwei Stellen um mehr als die Bildhöhe springt (Polstelle). Dort sucht eine Halbierung (50 Schritte) den
  Rand bzw. die Polstelle, damit z.B. ln x nahe 0 aus dem Bild fällt statt mitten im Bild aufzuhören.
- Spiele auf Zeit: Die Knopfreihen haben so viele Spalten wie die längste Reihe (CSS-Variable `--answer-columns`).
  Ohne Quellen (`credits: []`) zeigt die Spielseite keine Quellenangabe.
- Graphen erkennen, Prüfung: Ein Prüf-Skript im Browser las nur das Bild (Zahlen an den Achsen → Massstab, Achsen →
  Ursprung, Kurvenpfad → Punkte), verglich mit 11 eigenen Formeln und drückte den passenden Knopf: über 1000
  Aufgaben in beiden Levels, alle 5 Massstäbe, alle richtig. Abweichung der Kurve höchstens 0.005 Pixel, die
  zweitbeste Formel lag immer mindestens 13 Pixel daneben (eindeutig). Auch die Tasten 1–6 und Q–T geprüft.
