import { mapTitle } from '../core/quiz'
import type { Collection, ModeId } from '../core/types'

/** Die Spielmodi in der Reihenfolge, in der sie angeboten werden. */
export const MODES: { id: ModeId; title: string }[] = [
  { id: 'map', title: 'Karte' },
  { id: 'choice', title: 'Multiple Choice' },
  { id: 'typing', title: 'Eintippen' },
]

/**
 * Modi, die eine Sammlung anbietet: Karte nur, wenn sie eine Karte hat (unter deren Namen, z.B. «Periodensystem»),
 * und nur die in `collection.modes` genannten, falls die Sammlung das einschränkt.
 */
export function modesFor(collection: Collection): { id: ModeId; title: string }[] {
  return MODES.filter(
    (mode) => (mode.id !== 'map' || collection.map) && (!collection.modes || collection.modes.includes(mode.id)),
  ).map((mode) =>
    mode.id === 'map' ? { ...mode, title: mapTitle(collection.map) } : mode,
  )
}
