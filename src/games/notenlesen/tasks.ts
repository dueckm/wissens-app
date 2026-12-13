// Aufgaben für «Noten lesen auf Zeit» auslosen.

import { KEY_SIGNATURES, LEVELS, NOTE_NAMES } from '../../data/musik/noten'
import type { Alteration, ClefId, KeySignature, LevelId, StaffNote } from './types'

/** Einstellung «Schlüssel»: ein Schlüssel oder beide gemischt. */
export type ClefChoice = ClefId | 'mixed'

export interface NoteTask {
  clef: ClefId
  note: StaffNote
  keySignature: KeySignature
  /** Wie viele weitere Noten noch dieselbe Vorzeichnung bekommen. */
  keyRemaining: number
  /** Deutscher Name der gesuchten Note, z.B. 'fis'. */
  answer: string
}

/** Vorzeichnungs-Blöcke (Wunsch des Benutzers): Eine Vorzeichnung bleibt 1 bis 5 Noten, jede Länge gleich oft. */
const BLOCK_LENGTHS = [1, 2, 3, 4, 5]
/** Anteil der Blöcke ohne Vorzeichnung. So steht bei etwa der Hälfte der Noten keine. */
const SHARE_WITHOUT_KEY = 0.5

const NO_KEY = KEY_SIGNATURES[0]
const WITH_KEY = KEY_SIGNATURES.slice(1)

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)]
}

/** Höchste Position (Betrag), die im Level vorkommt: bestimmt die Höhe des Notenbilds. */
export function levelReach(level: LevelId): number {
  return Math.max(
    ...Object.values(LEVELS[level]).flatMap((range) => range.notes.map((note) => Math.abs(note.position))),
  )
}

/** Vorzeichen, das die Note durch die Vorzeichnung bekommt. */
function alterationOf(note: StaffNote, keySignature: KeySignature): Alteration {
  return keySignature.steps.includes(note.step) ? keySignature.alteration : 'natural'
}

function nextKey(level: LevelId, previous: NoteTask | null): { keySignature: KeySignature; keyRemaining: number } {
  if (level === 'einfach') return { keySignature: NO_KEY, keyRemaining: 0 }
  if (previous && previous.keyRemaining > 0) {
    return { keySignature: previous.keySignature, keyRemaining: previous.keyRemaining - 1 }
  }
  const length = pick(BLOCK_LENGTHS)
  // Neue Vorzeichnung: nie dieselbe wie eben (ohne Vorzeichnung darf aufeinander folgen).
  const keySignature =
    Math.random() < SHARE_WITHOUT_KEY ? NO_KEY : pick(WITH_KEY.filter((key) => key !== previous?.keySignature))
  return { keySignature, keyRemaining: length - 1 }
}

export function newNoteTask(level: LevelId, clefChoice: ClefChoice, previous: NoteTask | null): NoteTask {
  const { keySignature, keyRemaining } = nextKey(level, previous)
  // Nie zweimal dasselbe Bild hintereinander.
  for (;;) {
    const clef: ClefId = clefChoice === 'mixed' ? pick<ClefId>(['treble', 'bass']) : clefChoice
    const note = pick(LEVELS[level][clef].notes)
    const same = previous && previous.clef === clef && previous.note.id === note.id && previous.keySignature === keySignature
    if (!same) {
      return { clef, note, keySignature, keyRemaining, answer: NOTE_NAMES[alterationOf(note, keySignature)][note.step] }
    }
  }
}
