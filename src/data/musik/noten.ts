// Automatisch erzeugt von scripts/import-noten.ts am 2026-12-13.
// Nicht von Hand ändern: Skript anpassen und mit `npm run import:noten` neu erzeugen.
// Fakten: LilyPond 2.26.0 (Notennamen, Schlüssel, Vorzeichen) und tonal (Dur-Tonarten), siehe `NOTE_SOURCES`.
// Positionen: halbe Linienabstände ab der Mittellinie, nach oben positiv (siehe types.ts).

// Import mit .ts-Endung, damit auch Skripte diese Datei direkt laden können.
import type { Alteration, Clef, ClefId, KeySignature, LevelId, NoteRange } from '../../games/notenlesen/types.ts'

export const NOTE_SOURCES = [
  { label: 'LilyPond 2.26.0', url: 'https://gitlab.com/lilypond/lilypond/-/tree/v2.26.0' },
  { label: 'tonal', url: 'https://github.com/tonaljs/tonal' },
]

/** Deutsche Notennamen je Vorzeichen und Stammton (0–6 = c d e f g a h). */
export const NOTE_NAMES: Record<Alteration, string[]> = {
  flat: ['ces', 'des', 'es', 'fes', 'ges', 'as', 'b'],
  natural: ['c', 'd', 'e', 'f', 'g', 'a', 'h'],
  sharp: ['cis', 'dis', 'eis', 'fis', 'gis', 'ais', 'his'],
}

export const CLEFS: Record<ClefId, Clef> = {
  treble: { glyph: 'gClef', glyphPosition: -2, middleC: -6 },
  bass: { glyph: 'fClef', glyphPosition: 2, middleC: 6 },
}

/** Alle Dur-Vorzeichnungen, zuerst die ohne Vorzeichen. */
export const KEY_SIGNATURES: KeySignature[] = [
  { id: '0', alteration: 'natural', count: 0, majorKey: 'C-Dur', steps: [], positions: { treble: [], bass: [] } },
  { id: '1sharp', alteration: 'sharp', count: 1, majorKey: 'G-Dur', steps: [3], positions: { treble: [4], bass: [2] } },
  { id: '2sharp', alteration: 'sharp', count: 2, majorKey: 'D-Dur', steps: [3, 0], positions: { treble: [4, 1], bass: [2, -1] } },
  { id: '3sharp', alteration: 'sharp', count: 3, majorKey: 'A-Dur', steps: [3, 0, 4], positions: { treble: [4, 1, 5], bass: [2, -1, 3] } },
  { id: '4sharp', alteration: 'sharp', count: 4, majorKey: 'E-Dur', steps: [3, 0, 4, 1], positions: { treble: [4, 1, 5, 2], bass: [2, -1, 3, 0] } },
  { id: '5sharp', alteration: 'sharp', count: 5, majorKey: 'H-Dur', steps: [3, 0, 4, 1, 5], positions: { treble: [4, 1, 5, 2, -1], bass: [2, -1, 3, 0, -3] } },
  { id: '6sharp', alteration: 'sharp', count: 6, majorKey: 'Fis-Dur', steps: [3, 0, 4, 1, 5, 2], positions: { treble: [4, 1, 5, 2, -1, 3], bass: [2, -1, 3, 0, -3, 1] } },
  { id: '7sharp', alteration: 'sharp', count: 7, majorKey: 'Cis-Dur', steps: [3, 0, 4, 1, 5, 2, 6], positions: { treble: [4, 1, 5, 2, -1, 3, 0], bass: [2, -1, 3, 0, -3, 1, -2] } },
  { id: '1flat', alteration: 'flat', count: 1, majorKey: 'F-Dur', steps: [6], positions: { treble: [0], bass: [-2] } },
  { id: '2flat', alteration: 'flat', count: 2, majorKey: 'B-Dur', steps: [6, 2], positions: { treble: [0, 3], bass: [-2, 1] } },
  { id: '3flat', alteration: 'flat', count: 3, majorKey: 'Es-Dur', steps: [6, 2, 5], positions: { treble: [0, 3, -1], bass: [-2, 1, -3] } },
  { id: '4flat', alteration: 'flat', count: 4, majorKey: 'As-Dur', steps: [6, 2, 5, 1], positions: { treble: [0, 3, -1, 2], bass: [-2, 1, -3, 0] } },
  { id: '5flat', alteration: 'flat', count: 5, majorKey: 'Des-Dur', steps: [6, 2, 5, 1, 4], positions: { treble: [0, 3, -1, 2, -2], bass: [-2, 1, -3, 0, -4] } },
  { id: '6flat', alteration: 'flat', count: 6, majorKey: 'Ges-Dur', steps: [6, 2, 5, 1, 4, 0], positions: { treble: [0, 3, -1, 2, -2, 1], bass: [-2, 1, -3, 0, -4, -1] } },
  { id: '7flat', alteration: 'flat', count: 7, majorKey: 'Ces-Dur', steps: [6, 2, 5, 1, 4, 0, 3], positions: { treble: [0, 3, -1, 2, -2, 1, -3], bass: [-2, 1, -3, 0, -4, -1, -5] } },
]

/** Tonumfang je Level und Schlüssel. */
export const LEVELS: Record<LevelId, Record<ClefId, NoteRange>> = {
  einfach: {
    treble: {
      from: 'c1',
      to: 'c3',
      notes: [
        { id: 'c1', step: 0, position: -6 },
        { id: 'd1', step: 1, position: -5 },
        { id: 'e1', step: 2, position: -4 },
        { id: 'f1', step: 3, position: -3 },
        { id: 'g1', step: 4, position: -2 },
        { id: 'a1', step: 5, position: -1 },
        { id: 'h1', step: 6, position: 0 },
        { id: 'c2', step: 0, position: 1 },
        { id: 'd2', step: 1, position: 2 },
        { id: 'e2', step: 2, position: 3 },
        { id: 'f2', step: 3, position: 4 },
        { id: 'g2', step: 4, position: 5 },
        { id: 'a2', step: 5, position: 6 },
        { id: 'h2', step: 6, position: 7 },
        { id: 'c3', step: 0, position: 8 },
      ],
    },
    bass: {
      from: 'C',
      to: 'c1',
      notes: [
        { id: 'C', step: 0, position: -8 },
        { id: 'D', step: 1, position: -7 },
        { id: 'E', step: 2, position: -6 },
        { id: 'F', step: 3, position: -5 },
        { id: 'G', step: 4, position: -4 },
        { id: 'A', step: 5, position: -3 },
        { id: 'H', step: 6, position: -2 },
        { id: 'c', step: 0, position: -1 },
        { id: 'd', step: 1, position: 0 },
        { id: 'e', step: 2, position: 1 },
        { id: 'f', step: 3, position: 2 },
        { id: 'g', step: 4, position: 3 },
        { id: 'a', step: 5, position: 4 },
        { id: 'h', step: 6, position: 5 },
        { id: 'c1', step: 0, position: 6 },
      ],
    },
  },
  schwierig: {
    treble: {
      from: 'e',
      to: 'e3',
      notes: [
        { id: 'e', step: 2, position: -11 },
        { id: 'f', step: 3, position: -10 },
        { id: 'g', step: 4, position: -9 },
        { id: 'a', step: 5, position: -8 },
        { id: 'h', step: 6, position: -7 },
        { id: 'c1', step: 0, position: -6 },
        { id: 'd1', step: 1, position: -5 },
        { id: 'e1', step: 2, position: -4 },
        { id: 'f1', step: 3, position: -3 },
        { id: 'g1', step: 4, position: -2 },
        { id: 'a1', step: 5, position: -1 },
        { id: 'h1', step: 6, position: 0 },
        { id: 'c2', step: 0, position: 1 },
        { id: 'd2', step: 1, position: 2 },
        { id: 'e2', step: 2, position: 3 },
        { id: 'f2', step: 3, position: 4 },
        { id: 'g2', step: 4, position: 5 },
        { id: 'a2', step: 5, position: 6 },
        { id: 'h2', step: 6, position: 7 },
        { id: 'c3', step: 0, position: 8 },
        { id: 'd3', step: 1, position: 9 },
        { id: 'e3', step: 2, position: 10 },
      ],
    },
    bass: {
      from: 'G1',
      to: 'g1',
      notes: [
        { id: 'G1', step: 4, position: -11 },
        { id: 'A1', step: 5, position: -10 },
        { id: 'H1', step: 6, position: -9 },
        { id: 'C', step: 0, position: -8 },
        { id: 'D', step: 1, position: -7 },
        { id: 'E', step: 2, position: -6 },
        { id: 'F', step: 3, position: -5 },
        { id: 'G', step: 4, position: -4 },
        { id: 'A', step: 5, position: -3 },
        { id: 'H', step: 6, position: -2 },
        { id: 'c', step: 0, position: -1 },
        { id: 'd', step: 1, position: 0 },
        { id: 'e', step: 2, position: 1 },
        { id: 'f', step: 3, position: 2 },
        { id: 'g', step: 4, position: 3 },
        { id: 'a', step: 5, position: 4 },
        { id: 'h', step: 6, position: 5 },
        { id: 'c1', step: 0, position: 6 },
        { id: 'd1', step: 1, position: 7 },
        { id: 'e1', step: 2, position: 8 },
        { id: 'f1', step: 3, position: 9 },
        { id: 'g1', step: 4, position: 10 },
      ],
    },
  },
}
