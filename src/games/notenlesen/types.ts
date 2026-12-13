// Typen für «Noten lesen auf Zeit». Die Daten dazu erzeugt scripts/import-noten.ts.
//
// Position auf dem Notensystem: in halben Linienabständen, gezählt von der Mittellinie aus, nach oben positiv
// (wie bei LilyPond). Die fünf Linien liegen bei -4, -2, 0, 2, 4; ungerade Zahlen sind Zwischenräume.

export type ClefId = 'treble' | 'bass'
export type LevelId = 'einfach' | 'schwierig'
export type Alteration = 'flat' | 'natural' | 'sharp'

/** Ein Notenschlüssel. */
export interface Clef {
  /** Zeichen aus der Notenschrift, siehe bravura.ts. */
  glyph: 'gClef' | 'fClef'
  /** Position der Linie, auf der der Schlüssel sitzt (G-Linie bzw. F-Linie). */
  glyphPosition: number
  /** Position des eingestrichenen c (c¹). */
  middleC: number
}

/** Eine Note ohne Vorzeichen, z.B. g¹. */
export interface StaffNote {
  /** Name in Helmholtz-Schreibweise ohne Hochstellung: 'c1' = eingestrichenes c, 'C' = grosses C, 'G1' = Kontra-G. */
  id: string
  /** Stammton 0–6: c d e f g a h. */
  step: number
  /** Position auf dem Notensystem (siehe oben). */
  position: number
}

/** Eine Vorzeichnung, z.B. vier Kreuze (E-Dur). */
export interface KeySignature {
  /** Stabile ID, z.B. '4sharp', '3flat' oder '0' (keine Vorzeichen). Ranglisten hängen nicht daran. */
  id: string
  alteration: Alteration
  /** Anzahl Vorzeichen 0–7. */
  count: number
  /** Dur-Tonart mit dieser Vorzeichnung, z.B. «E-Dur». */
  majorKey: string
  /** Stammtöne, die ein Vorzeichen bekommen, in der Reihenfolge der Vorzeichnung (0–6 = c d e f g a h). */
  steps: number[]
  /** Positionen der Vorzeichen auf dem Notensystem, je Schlüssel, gleiche Reihenfolge wie `steps`. */
  positions: Record<ClefId, number[]>
}

/** Tonumfang eines Levels in einem Schlüssel, z.B. c¹ bis c³. */
export interface NoteRange {
  from: string
  to: string
  /** Alle Noten von `from` bis `to`, von unten nach oben. */
  notes: StaffNote[]
}
