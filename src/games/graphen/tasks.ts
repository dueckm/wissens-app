// Aufgaben für «Graphen erkennen auf Zeit» auslosen.

import { centeredView, visibleShare } from '../../core/plot'
import { FUNCTIONS } from './functions'

export type LevelId = 'einfach' | 'schwierig'

export interface GraphTask {
  /** Formel der gesuchten Funktion, z.B. «ln x» (zugleich der Wert ihres Knopfs). */
  answer: string
  /** Ausschnitt: x von −halfWidth bis halfWidth, y von −¾ bis ¾ davon. */
  halfWidth: number
}

/**
 * Massstäbe pro Level (Wahl des Benutzers): Einfach immer derselbe Ausschnitt, Schwierig zufällig, damit man die
 * Zahlen an den Achsen lesen muss.
 */
export const HALF_WIDTHS: Record<LevelId, number[]> = {
  einfach: [4],
  schwierig: [1, 2, 4, 8, 16],
}

/** Die Kurve muss auf mindestens diesem Anteil der Breite sichtbar sein (1/x bei x von −1 bis 1 wäre es gar nicht). */
const MIN_VISIBLE = 0.2

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)]
}

/** Neue Aufgabe: nie zweimal dieselbe Funktion hintereinander, Kurve gut sichtbar. */
export function newGraphTask(level: LevelId, previous: GraphTask | null): GraphTask {
  const candidates = FUNCTIONS.filter((fn) => fn.label !== previous?.answer)
  for (;;) {
    const fn = pick(candidates)
    const halfWidth = pick(HALF_WIDTHS[level])
    if (visibleShare(fn.f, centeredView(halfWidth)) >= MIN_VISIBLE) return { answer: fn.label, halfWidth }
  }
}
