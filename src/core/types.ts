// Gemeinsame Datentypen. Alle Sektoren, Sammlungen und Spielmodi bauen darauf auf.
// Änderungen nur bewusst und mit Plan: siehe CLAUDE.md.

export type SectorId = 'geografie' | 'mathematik' | 'chemie' | 'physik' | 'elektrotechnik' | 'musik'

export interface Sector {
  id: SectorId
  title: string
  description: string
  icon: string
}

/** Ein abfragbarer Eintrag, z.B. ein Land, ein Kanton oder ein chemisches Element. */
export interface Item {
  /** Stabile ID, z.B. "CH", "ZH" oder "Fe". Der Lernfortschritt hängt daran: nie umbenennen. */
  id: string
  /** Abfragbare Eigenschaften, z.B. { name: 'Schweiz', capital: 'Bern' }. */
  fields: Record<string, string>
  /** Optionale Zusatzinfo, die im Lernmodus nach der Antwort erscheint. */
  info?: string
  /** Orte des Eintrags für Punktfragen, z.B. die Hauptstadt (mehrere bei gleichrangigen Hauptstädten). */
  points?: ItemPoint[]
}

/** Ein Ort mit Namen und Lage, z.B. eine Hauptstadt. */
export interface ItemPoint {
  name: string
  /** Geografische Länge und Breite in Grad (WGS84), z.B. [7.4474, 46.948] für Bern. */
  lonLat: [number, number]
}

/** Eine Fragestellung innerhalb einer Sammlung, z.B. Land → Hauptstadt. */
export interface QuestionType {
  id: string
  /** Frage, die über dem Wert von `promptField` steht, z.B. «Wie heisst die Hauptstadt?». */
  label: string
  promptField: string
  answerField: string
}

/** Eine Sammlung, die man vollständig beherrschen kann, z.B. «Hauptstädte Europas». */
export interface Collection {
  id: string
  sector: SectorId
  title: string
  items: Item[]
  /** Anzeigenamen der Felder, z.B. { name: 'Land', capital: 'Hauptstadt' }. */
  fieldLabels: Record<string, string>
  questions: QuestionType[]
  /** Herkunft der Daten (URL), damit jeder Fakt nachprüfbar ist. */
  source: string
  /** Kartenmodus, falls die Item-IDs Flächen einer Karte in src/maps/ sind. */
  map?: CollectionMap
  /**
   * Spielmodi, die die Sammlung anbietet (ohne Angabe: alle, die passen). Z.B. ohne Eintippen, wenn die Antworten
   * schwer einzutippen sind (√3/2).
   */
  modes?: ModeId[]
}

/** Kartenmodus einer Sammlung: welche Karte und welche Fragen. */
export interface CollectionMap {
  /** ID der Karte, z.B. 'europa' (siehe src/maps/index.ts). */
  id: string
  /** Name des Modus, falls es keine Landkarte ist, z.B. «Periodensystem» (ohne Angabe: «Karte»). */
  title?: string
  /** Feld, das eine angeklickte Fläche benennt, z.B. 'name' → «Das ist Italien». */
  labelField: string
  questions: MapQuestion[]
}

/** Eine Frage im Kartenmodus: Der Wert von `promptField` wird gezeigt, die Antwort ist ein Klick. */
export interface MapQuestion {
  id: string
  /** z.B. «Wo liegt dieses Land?» */
  label: string
  promptField: string
  /**
   * Was man anklickt: die Fläche des Eintrags (Standard) oder einen seiner Punkte (`Item.points`, z.B. die
   * Hauptstadt). Für Punkte braucht die Karte `MapData.points`, und `promptField` nennt den Ort selbst
   * (z.B. das Feld mit der Hauptstadt).
   */
  target?: 'area' | 'point'
}

/** Spielmodus: aus vier Vorschlägen wählen, selbst eintippen oder auf der Karte anklicken. */
export type ModeId = 'choice' | 'typing' | 'map'

/** Lernstand eines Eintrags für eine Fragestellung (Leitner-System). */
export interface ItemProgress {
  /** Leitner-Box 0–5: richtig → eine Box höher, falsch → zurück auf 0. */
  box: number
  correct: number
  wrong: number
  /** Zeitpunkt der letzten Abfrage (ms seit 1970). */
  lastSeen: number
}
