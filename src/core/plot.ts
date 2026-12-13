// Funktionsgraphen berechnen: Kurve abtasten und als SVG-Pfad mit Unterbrüchen ausgeben.
// Reine Funktionen ohne React. Die Werte kommen aus der Rechenvorschrift selbst (z.B. Math.log), nicht aus Tabellen.
// Lücken und Polstellen (ln x für x ≤ 0, 1/x, tan x) erkennt das Abtasten von selbst.

/** Sichtbarer Ausschnitt in Koordinaten der Funktion. */
export interface View {
  xMin: number
  xMax: number
  yMin: number
  yMax: number
}

/** Grösse des Bildes in Pixeln. */
export interface Frame {
  width: number
  height: number
}

export type RealFunction = (x: number) => number

/** Anzahl Abschnitte über die ganze Breite: fein genug für glatte Kurven und steile Stellen. */
const SAMPLES = 800

/** Ausschnitt um den Ursprung: x von −halfWidth bis halfWidth, Höhe = `ratio` × Breite (gleicher Massstab). */
export function centeredView(halfWidth: number, ratio = 0.75): View {
  return { xMin: -halfWidth, xMax: halfWidth, yMin: -halfWidth * ratio, yMax: halfWidth * ratio }
}

/** Abtaststellen über die ganze Breite; x = 0 ist immer dabei, wenn es im Ausschnitt liegt (z.B. √x beginnt dort). */
function sampleXs(view: View): number[] {
  const span = view.xMax - view.xMin
  const xs = Array.from({ length: SAMPLES + 1 }, (_, i) => view.xMin + span * (i / SAMPLES))
  if (view.xMin < 0 && view.xMax > 0 && !xs.includes(0)) {
    xs.push(0)
    xs.sort((a, b) => a - b)
  }
  return xs
}

/** Anteil der Abtaststellen (0–1), an denen die Kurve im Ausschnitt sichtbar ist. */
export function visibleShare(f: RealFunction, view: View): number {
  const xs = sampleXs(view)
  const visible = xs.filter((x) => {
    const y = f(x)
    return Number.isFinite(y) && y >= view.yMin && y <= view.yMax
  })
  return visible.length / xs.length
}

/** So oft wird halbiert, um einen Rand oder eine Polstelle genau zu finden (2⁻⁵⁰ der Abtastweite). */
const BISECTIONS = 50

/** Letzte Stelle mit endlichem Wert zwischen `inside` (endlich) und `outside` (nicht endlich), z.B. ln x nahe 0. */
function domainEdge(f: RealFunction, inside: number, outside: number): number {
  let [a, b] = [inside, outside]
  for (let i = 0; i < BISECTIONS; i++) {
    const middle = (a + b) / 2
    if (Number.isFinite(f(middle))) a = middle
    else b = middle
  }
  return a
}

/** Stellen direkt links und rechts eines Sprungs zwischen `left` und `right`, z.B. tan x bei π/2. */
function jumpEdges(f: RealFunction, left: number, right: number): [number, number] {
  let [a, b] = [left, right]
  let [ya, yb] = [f(a), f(b)]
  for (let i = 0; i < BISECTIONS; i++) {
    const middle = (a + b) / 2
    const y = f(middle)
    if (!Number.isFinite(y)) break
    // Der Sprung liegt auf der Seite, zu der die Mitte weniger passt.
    if (Math.abs(y - ya) <= Math.abs(y - yb)) [a, ya] = [middle, y]
    else [b, yb] = [middle, y]
  }
  return [a, b]
}

/**
 * Kurve als SVG-Pfad in Pixeln des Bildes. Der Strich wird unterbrochen, wo der Wert keine endliche Zahl ist
 * (ln x für x ≤ 0, 1/0) und wo er zwischen zwei Abtaststellen um mehr als die ganze Bildhöhe springt (Polstelle,
 * z.B. tan x bei π/2). An solchen Stellen sucht die Halbierung den Rand genau, damit die Kurve bis dorthin reicht
 * (ln x fällt nahe 0 aus dem Bild statt mitten im Bild aufzuhören). Werte weit ausserhalb werden begrenzt, das Bild
 * schneidet sie ab.
 */
export function curvePath(f: RealFunction, view: View, frame: Frame): string {
  const xSpan = view.xMax - view.xMin
  const ySpan = view.yMax - view.yMin
  const px = (x: number) => round(((x - view.xMin) / xSpan) * frame.width)
  const py = (y: number) => {
    const limited = Math.min(view.yMax + ySpan, Math.max(view.yMin - ySpan, y))
    return round(((view.yMax - limited) / ySpan) * frame.height)
  }
  // Punkte der Kurve; null = Unterbruch.
  const points: ([number, number] | null)[] = []
  const at = (x: number): [number, number] => [x, f(x)]
  let previous: [number, number] | null = null
  for (const x of sampleXs(view)) {
    const y = f(x)
    const ok = Number.isFinite(y)
    if (previous) {
      const [previousX, previousY] = previous
      const previousOk = Number.isFinite(previousY)
      if (previousOk && !ok) {
        points.push(at(domainEdge(f, previousX, x)), null)
      } else if (!previousOk && ok) {
        points.push(null, at(domainEdge(f, x, previousX)))
      } else if (previousOk && ok && Math.abs(y - previousY) > ySpan) {
        const [left, right] = jumpEdges(f, previousX, x)
        points.push(at(left), null, at(right))
      }
    }
    if (ok) points.push([x, y])
    previous = [x, y]
  }

  const parts: string[] = []
  let penDown = false
  for (const point of points) {
    if (!point) {
      penDown = false
      continue
    }
    parts.push(`${penDown ? 'L' : 'M'}${px(point[0])} ${py(point[1])}`)
    penDown = true
  }
  return parts.join('')
}

/** Rasterabstand mit runden Zahlen (1, 2 oder 5 mal eine Zehnerpotenz), etwa 8 Linien über die ganze Breite. */
export function gridStep(view: View): number {
  const raw = (view.xMax - view.xMin) / 8
  const magnitude = 10 ** Math.floor(Math.log10(raw))
  const factor = [1, 2, 5, 10].find((candidate) => candidate * magnitude >= raw - 1e-12) ?? 10
  return factor * magnitude
}

/** Vielfache von `step` im Bereich von `min` bis `max` (ohne Rundungsfehler wie 0.30000000000000004). */
export function gridValues(min: number, max: number, step: number): number[] {
  const values: number[] = []
  for (let n = Math.ceil(min / step); n * step <= max + 1e-9; n++) values.push(round(n * step, 6))
  return values
}

function round(value: number, digits = 2): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}
