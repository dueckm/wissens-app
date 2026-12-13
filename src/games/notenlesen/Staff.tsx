import { CLEFS } from '../../data/musik/noten'
import { ENGRAVING, GLYPHS } from './bravura'
import type { GlyphId } from './bravura'
import type { ClefId, KeySignature, StaffNote } from './types'

// Masse in Linienabständen (1 = Abstand zweier Notenlinien). Aussehen, keine Fakten.
const CLEF_X = 0.8
/** Platz für den breitesten Schlüssel, damit die Vorzeichnung in beiden Schlüsseln gleich weit links beginnt. */
const CLEF_SPACE = Math.max(GLYPHS.gClef.width, GLYPHS.fClef.width) + 0.8
const ACCIDENTAL_GAP = 0.15
const ACCIDENTAL_STEP = Math.max(GLYPHS.accidentalSharp.width, GLYPHS.accidentalFlat.width) + ACCIDENTAL_GAP
const KEY_X = CLEF_X + CLEF_SPACE
/** Die Note steht immer rechts der breitesten Vorzeichnung (7 Vorzeichen), damit das Auge nicht springen muss. */
const NOTE_X = KEY_X + 7 * ACCIDENTAL_STEP + 1.2
const WIDTH = NOTE_X + GLYPHS.noteheadWhole.width + 1.6

/** Höhe in SVG-Koordinaten (y nach unten) einer Position (halbe Linienabstände ab Mittellinie, nach oben positiv). */
function y(position: number): number {
  return -position / 2
}

interface Props {
  clef: ClefId
  keySignature: KeySignature
  note: StaffNote
  /** Höchste Position, die im Level vorkommt (Betrag); bestimmt die Bildhöhe, damit die Linien nicht springen. */
  reach: number
  className?: string
}

/** Notenbild: fünf Linien, Schlüssel, Vorzeichnung und eine ganze Note mit Hilfslinien. */
export function Staff({ clef, keySignature, note, reach, className }: Props) {
  const clefData = CLEFS[clef]
  const half = Math.max(reach / 2 + 1, 4.5)

  const ledgers: number[] = []
  for (let position = 6; position <= note.position; position += 2) ledgers.push(position)
  for (let position = -6; position >= note.position; position -= 2) ledgers.push(position)
  const accidental: GlyphId = keySignature.alteration === 'flat' ? 'accidentalFlat' : 'accidentalSharp'

  return (
    <svg
      className={className ? `staff ${className}` : 'staff'}
      viewBox={`0 ${-half} ${WIDTH} ${2 * half}`}
      role="img"
      aria-label={clef === 'treble' ? 'Note im Violinschlüssel' : 'Note im Bassschlüssel'}
    >
      {[-4, -2, 0, 2, 4].map((position) => (
        <line
          key={position}
          className="staff-line"
          x1={0}
          x2={WIDTH}
          y1={y(position)}
          y2={y(position)}
          strokeWidth={ENGRAVING.staffLineThickness}
        />
      ))}
      <path className="staff-clef" d={GLYPHS[clefData.glyph].d} transform={`translate(${CLEF_X} ${y(clefData.glyphPosition)})`} />
      {keySignature.positions[clef].map((position, i) => (
        <path
          key={i}
          className="staff-accidental"
          data-glyph={accidental}
          d={GLYPHS[accidental].d}
          transform={`translate(${KEY_X + i * ACCIDENTAL_STEP} ${y(position)})`}
        />
      ))}
      {ledgers.map((position) => (
        <line
          key={position}
          className="staff-ledger"
          x1={NOTE_X - ENGRAVING.legerLineExtension}
          x2={NOTE_X + GLYPHS.noteheadWhole.width + ENGRAVING.legerLineExtension}
          y1={y(position)}
          y2={y(position)}
          strokeWidth={ENGRAVING.legerLineThickness}
        />
      ))}
      <path className="staff-note" d={GLYPHS.noteheadWhole.d} transform={`translate(${NOTE_X} ${y(note.position)})`} />
    </svg>
  )
}
