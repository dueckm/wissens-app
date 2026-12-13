// Die Funktionen für «Graphen erkennen auf Zeit» (Wahl des Benutzers): Potenzen, Wurzel, Betrag, Exponential,
// Logarithmus und Winkelfunktionen. Jeder Graph wird aus der Rechenvorschrift berechnet (src/core/plot.ts).

import type { RealFunction } from '../../core/plot'

export interface GraphFunction {
  /** Formel wie auf dem Knopf, zugleich Antwortwert, z.B. «ln x». */
  label: string
  f: RealFunction
  /** Taste nach ihrer Lage (KeyboardEvent.code) und ihre Beschriftung. */
  keys: string[]
  keyLabel: string
}

function digit(n: number): Pick<GraphFunction, 'keys' | 'keyLabel'> {
  return { keys: [`Digit${n}`, `Numpad${n}`], keyLabel: String(n) }
}

function letter(code: string, label: string): Pick<GraphFunction, 'keys' | 'keyLabel'> {
  return { keys: [code], keyLabel: label }
}

/** Knopfreihen: Potenzen, Wurzel, Betrag (Tasten 1–6), dann eˣ, ln x und Winkelfunktionen (Tasten Q–T). */
export const FUNCTION_ROWS: GraphFunction[][] = [
  [
    { label: 'x', f: (x) => x, ...digit(1) },
    { label: 'x²', f: (x) => x ** 2, ...digit(2) },
    { label: 'x³', f: (x) => x ** 3, ...digit(3) },
    { label: '√x', f: Math.sqrt, ...digit(4) },
    { label: '1/x', f: (x) => 1 / x, ...digit(5) },
    { label: '|x|', f: Math.abs, ...digit(6) },
  ],
  [
    { label: 'eˣ', f: Math.exp, ...letter('KeyQ', 'Q') },
    { label: 'ln x', f: Math.log, ...letter('KeyW', 'W') },
    { label: 'sin x', f: Math.sin, ...letter('KeyE', 'E') },
    { label: 'cos x', f: Math.cos, ...letter('KeyR', 'R') },
    { label: 'tan x', f: Math.tan, ...letter('KeyT', 'T') },
  ],
]

export const FUNCTIONS: GraphFunction[] = FUNCTION_ROWS.flat()

export function functionByLabel(label: string): GraphFunction {
  const fn = FUNCTIONS.find((candidate) => candidate.label === label)
  if (!fn) throw new Error(`Funktion «${label}» gibt es nicht`)
  return fn
}
