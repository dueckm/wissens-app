// Gemeinsame Datentypen. Alle Sektoren, Sammlungen und Spielmodi bauen darauf auf.
// Änderungen nur bewusst und mit Plan: siehe CLAUDE.md.

export type SectorId = 'geografie' | 'mathematik' | 'chemie' | 'physik' | 'elektrotechnik'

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
  /** ID der anklickbaren Karte, falls die Sammlung im Kartenmodus spielbar ist. */
  mapId?: string
}

/** Spielmodus: Antwort aus vier Vorschlägen wählen oder selbst eintippen. */
export type ModeId = 'choice' | 'typing'

/** Lernstand eines Eintrags für eine Fragestellung (Leitner-System). */
export interface ItemProgress {
  /** Leitner-Box 0–5: richtig → eine Box höher, falsch → zurück auf 0. */
  box: number
  correct: number
  wrong: number
  /** Zeitpunkt der letzten Abfrage (ms seit 1970). */
  lastSeen: number
}
