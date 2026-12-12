import type { ModeId } from '../core/types'

/** Die Spielmodi, die jede Sammlung anbietet. */
export const MODES: { id: ModeId; title: string }[] = [
  { id: 'choice', title: 'Multiple Choice' },
  { id: 'typing', title: 'Eintippen' },
]
