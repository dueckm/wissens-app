import type { Collection, ModeId } from '../core/types'

/** Die Spielmodi in der Reihenfolge, in der sie angeboten werden. */
export const MODES: { id: ModeId; title: string }[] = [
  { id: 'map', title: 'Karte' },
  { id: 'choice', title: 'Multiple Choice' },
  { id: 'typing', title: 'Eintippen' },
]

/** Modi, die eine Sammlung anbietet: Karte nur, wenn sie eine Karte hat. */
export function modesFor(collection: Collection): { id: ModeId; title: string }[] {
  return MODES.filter((mode) => mode.id !== 'map' || collection.map)
}
