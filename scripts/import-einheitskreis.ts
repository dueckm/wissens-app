// Import-Skript: erzeugt die Sammlung «Einheitskreis» (Winkel, Sinus, Kosinus) und die anklickbare Grafik dazu.
//
// Ausführen:  npm run import:einheitskreis
//
// Schreibt zwei Dateien, damit Sammlung und Grafik immer zusammenpassen:
//   src/data/mathematik/einheitskreis.ts   Grad, Bogenmass, sin, cos und Punkt (cos, sin) jedes Winkels
//   src/maps/einheitskreis.ts              Kreis mit Achsen und einem Punkt pro Winkel
//
// Keine fremde Quelle: Die Werte werden berechnet. Sinus und Kosinus kommen aus Math.sin und Math.cos, der exakte
// Wert (z.B. √3/2) wird daraus bestimmt und zurückgerechnet. Hier stehen nur Regeln und das Aussehen der Grafik.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { literal, reportErrors } from './lib/wikidata.ts'

const ROOT = join(import.meta.dirname, '..')
const COLLECTION_OUTPUT = join(ROOT, 'src', 'data', 'mathematik', 'einheitskreis.ts')
const MAP_OUTPUT = join(ROOT, 'src', 'maps', 'einheitskreis.ts')
const SOURCE = 'https://github.com/dueckm/wissens-app/blob/main/scripts/import-einheitskreis.ts'

/** Echtes Minuszeichen für die Anzeige. */
const MINUS = '−'
/** So genau muss jeder exakte Ausdruck mit Math.sin / Math.cos übereinstimmen. */
const TOLERANCE = 1e-12
/** So nah muss 4·v² an einer ganzen Zahl liegen (Rundungsfehler von Math.sin). */
const SQUARE_TOLERANCE = 1e-9
/** Anzahl Winkel, die die Regel ergeben muss (Kontrolle, dass die Regel stimmt). */
const EXPECTED_COUNT = 10

// Grafik (in Pixeln der Grafik): Kreis um die Mitte, Achsen etwas länger als der Kreis, mit Pfeil.
const SIZE = 400
const CENTER = SIZE / 2
const RADIUS = 150
const AXIS = 185
const ARROW = 8

/**
 * Winkelauswahl (Wahl des Benutzers): von −180° (ohne) bis 180°. Vielfache von 90° überall, Vielfache von 30° und
 * 45° nur im 1. und 4. Quadranten (−90° bis 90°), damit dort der Schwerpunkt liegt.
 */
function angleRule(degrees: number): boolean {
  if (degrees <= -180 || degrees > 180) return false
  if (degrees % 90 === 0) return true
  return Math.abs(degrees) <= 90 && (degrees % 30 === 0 || degrees % 45 === 0)
}

interface Angle {
  degrees: number
  /** Anzeige, z.B. «−60°». */
  degreesText: string
  /** Anzeige, z.B. «−π/3». */
  radiansText: string
  sin: Exact
  cos: Exact
}

/** Exakter Wert der Form ±√k/2 (k = 0 … 4). */
interface Exact {
  value: number
  k: number
  text: string
}

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b)
}

function signed(negative: boolean, text: string): string {
  return negative ? MINUS + text : text
}

/** Bruch a/b gekürzt als Text, z.B. 2/2 → «1», 1/2 → «1/2». */
function fraction(numerator: number, denominator: number): string {
  const divisor = gcd(numerator, denominator)
  const [n, d] = [numerator / divisor, denominator / divisor]
  return d === 1 ? String(n) : `${n}/${d}`
}

/**
 * Exakter Wert zu v = sin α oder cos α: k = 4·v² muss eine ganze Zahl von 0 bis 4 sein, dann ist v = ±√k/2.
 * Ist k eine Quadratzahl, wird die Wurzel gezogen und gekürzt (0, 1/2, 1), sonst bleibt sie stehen (√3/2).
 */
function exactValue(value: number, what: string, errors: string[]): Exact {
  const square = 4 * value * value
  const k = Math.round(square)
  if (Math.abs(square - k) > SQUARE_TOLERANCE || k < 0 || k > 4) {
    errors.push(`${what} = ${value} ist nicht von der Form ±√k/2`)
    return { value, k, text: '?' }
  }
  const root = Math.round(Math.sqrt(k))
  const magnitude = root * root === k ? fraction(root, 2) : `√${k}/2`
  const negative = k > 0 && value < 0
  return { value, k, text: signed(negative, magnitude) }
}

/** Bogenmass als Vielfaches von π, gekürzt, z.B. −60° → «−π/3», 180° → «π», 0° → «0». */
function radiansText(degrees: number): string {
  if (degrees === 0) return '0'
  const divisor = gcd(Math.abs(degrees), 180)
  const [n, d] = [Math.abs(degrees) / divisor, 180 / divisor]
  return signed(degrees < 0, `${n === 1 ? '' : n}π${d === 1 ? '' : `/${d}`}`)
}

function degreesText(degrees: number): string {
  return signed(degrees < 0, `${Math.abs(degrees)}°`)
}

/**
 * Rechnet einen angezeigten Ausdruck unabhängig vom Erzeuger zurück in eine Zahl, z.B. «−√3/2», «1/2», «−π/3»,
 * «π», «0». Unbekannte Formen ergeben NaN.
 */
function evaluate(text: string): number {
  const match = /^(−)?(?:√(\d+)|(\d+))?(π)?(?:\/(\d+))?$/.exec(text)
  if (!match || text === '' || text === MINUS) return Number.NaN
  const [, minus, root, integer, pi, denominator] = match
  if (root === undefined && integer === undefined && pi === undefined) return Number.NaN
  let value = root !== undefined ? Math.sqrt(Number(root)) : integer !== undefined ? Number(integer) : 1
  if (pi) value *= Math.PI
  if (denominator !== undefined) value /= Number(denominator)
  return minus ? -value : value
}

function buildAngles(errors: string[]): Angle[] {
  const angles: Angle[] = []
  // Alle Vielfachen von 30° und 45° sind Vielfache von 15°: Diese reichen als Kandidaten.
  for (let degrees = -180; degrees <= 180; degrees += 15) {
    if (!angleRule(degrees)) continue
    const radians = (degrees * Math.PI) / 180
    const label = degreesText(degrees)
    angles.push({
      degrees,
      degreesText: label,
      radiansText: radiansText(degrees),
      sin: exactValue(Math.sin(radians), `sin ${label}`, errors),
      cos: exactValue(Math.cos(radians), `cos ${label}`, errors),
    })
  }
  return angles
}

function check(angles: Angle[], errors: string[]): void {
  if (angles.length !== EXPECTED_COUNT) {
    errors.push(`Die Regel ergibt ${angles.length} statt ${EXPECTED_COUNT} Winkel`)
  }
  for (const angle of angles) {
    const name = angle.degreesText
    for (const [fn, exact] of [
      ['sin', angle.sin],
      ['cos', angle.cos],
    ] as const) {
      const back = evaluate(exact.text)
      if (!(Math.abs(back - exact.value) < TOLERANCE)) {
        errors.push(`${fn} ${name}: «${exact.text}» = ${back}, aber Math.${fn} = ${exact.value}`)
      }
    }
    const radians = (angle.degrees * Math.PI) / 180
    const radiansBack = evaluate(angle.radiansText)
    if (!(Math.abs(radiansBack - radians) < TOLERANCE)) {
      errors.push(`${name}: Bogenmass «${angle.radiansText}» = ${radiansBack} statt ${radians}`)
    }
    // sin² + cos² = 1, also k(sin) + k(cos) = 4.
    if (angle.sin.k + angle.cos.k !== 4) errors.push(`${name}: sin² + cos² ist nicht 1`)
  }
  const seen = new Map<string, string>()
  for (const angle of angles) {
    const point = coordsText(angle)
    const other = seen.get(point)
    if (other) errors.push(`${other} und ${angle.degreesText} haben denselben Punkt ${point}`)
    seen.set(point, angle.degreesText)
  }
}

function coordsText(angle: Angle): string {
  return `(${angle.cos.text}, ${angle.sin.text})`
}

/** Name eines Punktes, z.B. «−60° = −π/3» (bei 0° nur «0°»). */
function pointName(angle: Angle): string {
  return angle.degrees === 0 ? angle.degreesText : `${angle.degreesText} = ${angle.radiansText}`
}

function round(value: number): number {
  return Math.round(value * 100) / 100
}

function renderMap(angles: Angle[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const [left, right, top, bottom] = [CENTER - AXIS, CENTER + AXIS, CENTER - AXIS, CENTER + AXIS]
  const circle =
    `M${CENTER + RADIUS} ${CENTER}A${RADIUS} ${RADIUS} 0 1 0 ${CENTER - RADIUS} ${CENTER}` +
    `A${RADIUS} ${RADIUS} 0 1 0 ${CENTER + RADIUS} ${CENTER}Z`
  const xAxis = `M${left} ${CENTER}H${right}M${right - ARROW} ${CENTER - ARROW / 2}L${right} ${CENTER}L${right - ARROW} ${CENTER + ARROW / 2}`
  const yAxis = `M${CENTER} ${bottom}V${top}M${CENTER - ARROW / 2} ${top + ARROW}L${CENTER} ${top}L${CENTER + ARROW / 2} ${top + ARROW}`
  // Punkt auf dem Kreis: x = cos α, y = sin α (in SVG zeigt y nach unten, deshalb minus).
  const points = angles
    .map((angle) => {
      const x = round(CENTER + RADIUS * angle.cos.value)
      const y = round(CENTER - RADIUS * angle.sin.value)
      return `    { id: ${literal(String(angle.degrees))}, name: ${literal(pointName(angle))}, at: [${x}, ${y}] },`
    })
    .join('\n')

  return `// Automatisch erzeugt von scripts/import-einheitskreis.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:einheitskreis\` neu erzeugen.

import type { MapData } from './types'

export const einheitskreisMap: MapData = {
  id: 'einheitskreis',
  width: ${SIZE},
  height: ${SIZE},
  plain: true,
  source: 'Berechnet (Math.sin, Math.cos); Grafik: eigene Darstellung',
  shapes: [
    { id: 'kreis', d: ${literal(circle)}, line: true },
    { id: 'achse-cos', d: ${literal(xAxis)}, line: true },
    { id: 'achse-sin', d: ${literal(yAxis)}, line: true },
  ],
  labels: [
    { text: 'cos', at: [${right}, ${CENTER + 22}], anchor: 'end' },
    { text: 'sin', at: [${CENTER + 12}, ${top + 6}] },
  ],
  points: [
${points}
  ],
}
`
}

function renderCollection(angles: Angle[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const items = angles
    .map(
      (angle) =>
        `    {\n      id: ${literal(String(angle.degrees))},\n      fields: {\n` +
        `        degrees: ${literal(angle.degreesText)},\n` +
        `        radians: ${literal(angle.radiansText)},\n` +
        `        sin: ${literal(angle.sin.text)},\n` +
        `        cos: ${literal(angle.cos.text)},\n` +
        `        coords: ${literal(coordsText(angle))},\n      },\n    },`,
    )
    .join('\n')

  return `// Automatisch erzeugt von scripts/import-einheitskreis.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:einheitskreis\` neu erzeugen.
// Berechnet: sin und cos aus Math.sin / Math.cos, exakte Werte zurückgerechnet (Abweichung < 1e-12).

// Import mit .ts-Endung, damit auch Skripte diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const einheitskreis: Collection = {
  id: 'einheitskreis',
  sector: 'mathematik',
  title: 'Einheitskreis: Sinus und Kosinus',
  source: ${literal(SOURCE)},
  // Kein Eintippen: √ ist auf dem Handy mühsam (Wahl des Benutzers).
  modes: ['map', 'choice'],
  fieldLabels: { degrees: 'Grad', radians: 'Bogenmass', sin: 'Sinus', cos: 'Kosinus', coords: 'Koordinaten' },
  questions: [
    { id: 'degrees-sin', label: 'Wie gross ist der Sinus dieses Winkels?', promptField: 'degrees', answerField: 'sin' },
    { id: 'degrees-cos', label: 'Wie gross ist der Kosinus dieses Winkels?', promptField: 'degrees', answerField: 'cos' },
    { id: 'radians-sin', label: 'Wie gross ist der Sinus dieses Winkels?', promptField: 'radians', answerField: 'sin' },
    { id: 'radians-cos', label: 'Wie gross ist der Kosinus dieses Winkels?', promptField: 'radians', answerField: 'cos' },
    { id: 'degrees-radians', label: 'Wie heisst dieser Winkel im Bogenmass?', promptField: 'degrees', answerField: 'radians' },
    { id: 'radians-degrees', label: 'Wie heisst dieser Winkel in Grad?', promptField: 'radians', answerField: 'degrees' },
    {
      id: 'coords-degrees',
      label: 'Zu welchem Winkel gehört dieser Punkt (cos, sin)?',
      promptField: 'coords',
      answerField: 'degrees',
    },
    {
      id: 'coords-radians',
      label: 'Zu welchem Winkel gehört dieser Punkt (cos, sin)?',
      promptField: 'coords',
      answerField: 'radians',
    },
  ],
  map: {
    id: 'einheitskreis',
    title: 'Einheitskreis',
    labelField: 'degrees',
    questions: [
      { id: 'map-degrees', label: 'Wo liegt dieser Winkel?', promptField: 'degrees', target: 'point' },
      { id: 'map-radians', label: 'Wo liegt dieser Winkel?', promptField: 'radians', target: 'point' },
      { id: 'map-coords', label: 'Wo liegt dieser Punkt (cos, sin)?', promptField: 'coords', target: 'point' },
    ],
  },
  items: [
${items}
  ],
}
`
}

async function main(): Promise<void> {
  const errors: string[] = []
  const angles = buildAngles(errors)
  check(angles, errors)

  console.log('Winkel        Bogenmass  sin       cos       Punkt')
  for (const angle of angles) {
    console.log(
      `  ${angle.degreesText.padEnd(10)} ${angle.radiansText.padEnd(10)} ${angle.sin.text.padEnd(9)} ` +
        `${angle.cos.text.padEnd(9)} ${coordsText(angle)}`,
    )
  }
  if (!reportErrors(errors)) return

  await mkdir(dirname(COLLECTION_OUTPUT), { recursive: true })
  await writeFile(COLLECTION_OUTPUT, renderCollection(angles), 'utf8')
  await writeFile(MAP_OUTPUT, renderMap(angles), 'utf8')
  console.log(`\n${angles.length} Winkel geschrieben nach ${COLLECTION_OUTPUT}`)
  console.log(`Einheitskreis geschrieben nach ${MAP_OUTPUT}`)
}

await main()
