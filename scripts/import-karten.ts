// Import-Skript: erzeugt die anklickbaren Karten in src/maps/ aus Natural Earth.
//
// Ausführen:  npm run import:karten
//
// Grundlage ist die Weltkarte von Natural Earth (Public Domain). Jede Karte ist ein Ausschnitt davon
// mit einer passenden Projektion. Jedes Land wird eine eigene SVG-Fläche mit dem ISO-Code als ID.

import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { geoArea, geoAzimuthalEqualArea, geoContains, geoPath, geoStream } from 'd3-geo'
import type { GeoProjection } from 'd3-geo'
import { hauptstaedteEuropa } from '../src/data/geografie/hauptstaedte-europa.ts'

// Version fest angeben, damit jeder Lauf dieselben Daten liefert.
const NE_VERSION = 'v5.1.2'
// Variante «Sicht Deutschland» (POV DEU): Kosovo eigenes Land, Krim bei der Ukraine, Zypern ganze Insel.
// Das entspricht der Schweizer Haltung und den Wikidata-Daten der Sammlungen (siehe ROADMAP).
const NE_URL = `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/${NE_VERSION}/geojson/ne_10m_admin_0_countries_deu.geojson`
const SOURCE = `Natural Earth 1:10m Admin 0 – Countries, Sicht Deutschland (POV DEU), ${NE_VERSION}, Public Domain`
const USER_AGENT = 'wissens-app-import/0.1 (Lern-App, Import-Skript)'
const MAPS_DIR = join(import.meta.dirname, '..', 'src', 'maps')

/** Linien werden auf diese Genauigkeit (in Pixeln) vereinfacht. */
const TOLERANCE = 0.4
/** Kleine Inseln unter dieser Fläche (Pixel²) fallen weg, ausser es ist die grösste Fläche des Landes. */
const MIN_RING_AREA = 0.8
/** Länder, deren Fläche schmaler als so viele Pixel ist, bekommen zusätzlich einen Klick-Kreis. */
const SMALL_SIZE = 10

/** Stichproben, die das Skript prüft: Dieser Punkt (Länge, Breite) muss in diesem Land liegen. */
const POINT_CHECKS: { place: string; lonLat: [number, number]; iso: string }[] = [
  { place: 'Krim (bei Simferopol)', lonLat: [34.1, 44.95], iso: 'UA' },
  { place: 'Nordzypern (bei Kyrenia)', lonLat: [33.3, 35.3], iso: 'CY' },
  { place: 'Kosovo (bei Pristina)', lonLat: [21.16, 42.66], iso: 'XK' },
]

interface MapView {
  id: string
  exportName: string
  /** Breite der Karte in Pixeln (die Höhe ergibt sich aus dem Ausschnitt). */
  width: number
  projection: GeoProjection
  /** Ausschnitt in Grad: West, Süd, Ost, Nord */
  bounds: [number, number, number, number]
  /** Diese IDs müssen als Fläche vorkommen (Items der Sammlungen, die die Karte nutzen). */
  requiredIds: string[]
}

const VIEWS: MapView[] = [
  {
    id: 'europa',
    exportName: 'europaMap',
    width: 1000,
    // Flächentreue Azimutalprojektion mit Mittelpunkt 10° Ost / 52° Nord, wie die EU-Projektion ETRS89-LAEA.
    projection: geoAzimuthalEqualArea().rotate([-10, -52]),
    bounds: [-25, 33, 55, 71.5],
    requiredIds: hauptstaedteEuropa.items.map((item) => item.id),
  },
]

type Point = [number, number]

interface Feature {
  type: 'Feature'
  properties: Record<string, string | number | null>
  geometry: { type: string; coordinates: unknown }
}

interface Shape {
  id: string
  d: string
  marker?: Point
}

async function fetchCountries(): Promise<Feature[]> {
  const response = await fetch(NE_URL, { headers: { 'User-Agent': USER_AGENT } })
  if (!response.ok) throw new Error(`Natural Earth antwortet mit ${response.status} ${response.statusText}`)
  const json = (await response.json()) as { features: Feature[] }
  return json.features
}

/** ISO-Code als ID; Gebiete ohne ISO-Code (-99) bekommen ihren Natural-Earth-Code. */
function idOf(feature: Feature): string {
  const iso = String(feature.properties.ISO_A2_EH)
  return iso !== '-99' ? iso : String(feature.properties.ADM0_A3)
}

/** Richtet die Projektion so ein, dass der Ausschnitt genau die Kartenbreite füllt. */
function fitView(view: MapView): number {
  const [west, south, east, north] = view.bounds
  const samples: Point[] = []
  for (let lon = west; lon <= east; lon += 1) samples.push([lon, south], [lon, north])
  for (let lat = south; lat <= north; lat += 1) samples.push([west, lat], [east, lat])
  const frame = { type: 'MultiPoint' as const, coordinates: samples }
  view.projection.fitWidth(view.width, frame)
  const height = Math.ceil(geoPath(view.projection).bounds(frame)[1][1])
  view.projection.clipExtent([
    [0, 0],
    [view.width, height],
  ])
  return height
}

/** Projiziert ein Land und liefert seine Ringe in Pixeln (schon auf den Ausschnitt zugeschnitten). */
function projectRings(feature: Feature, projection: GeoProjection): Point[][] {
  const rings: Point[][] = []
  let current: Point[] | null = null
  const sink = {
    point(x: number, y: number) {
      current?.push([x, y])
    },
    lineStart() {
      current = []
    },
    lineEnd() {
      if (current && current.length >= 3) rings.push(current)
      current = null
    },
    polygonStart() {},
    polygonEnd() {},
    sphere() {},
  }
  geoStream(feature as never, projection.stream(sink))
  return rings
}

/** Douglas-Peucker: lässt Punkte weg, die weniger als `tolerance` von der Linie abweichen. */
function simplify(points: Point[], tolerance: number): Point[] {
  if (points.length <= 2) return points
  const [ax, ay] = points[0]
  const [bx, by] = points[points.length - 1]
  const length = Math.hypot(bx - ax, by - ay)
  let maxDistance = 0
  let index = 0
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i]
    const distance =
      length === 0
        ? Math.hypot(px - ax, py - ay)
        : Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length
    if (distance > maxDistance) {
      maxDistance = distance
      index = i
    }
  }
  if (maxDistance <= tolerance) return [points[0], points[points.length - 1]]
  const left = simplify(points.slice(0, index + 1), tolerance)
  const right = simplify(points.slice(index), tolerance)
  return [...left.slice(0, -1), ...right]
}

function ringArea(ring: Point[]): number {
  let sum = 0
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i]
    const [x2, y2] = ring[(i + 1) % ring.length]
    sum += x1 * y2 - x2 * y1
  }
  return Math.abs(sum) / 2
}

/** Rundet auf eine Nachkommastelle und entfernt doppelte Punkte. */
function roundRing(ring: Point[]): Point[] {
  const result: Point[] = []
  for (const [x, y] of ring) {
    const point: Point = [Math.round(x * 10) / 10, Math.round(y * 10) / 10]
    const last = result[result.length - 1]
    if (!last || last[0] !== point[0] || last[1] !== point[1]) result.push(point)
  }
  return result
}

function toPath(rings: Point[][]): string {
  return rings.map((ring) => `M${ring.map(([x, y]) => `${x},${y}`).join('L')}Z`).join('')
}

/** Ringe vereinfachen; winzige Inseln weglassen, aber die grösste Fläche immer behalten. */
function prepareRings(rings: Point[][]): Point[][] {
  const largest = Math.max(...rings.map(ringArea))
  const result: Point[][] = []
  for (const ring of rings) {
    const isLargest = ringArea(ring) === largest
    if (!isLargest && ringArea(ring) < MIN_RING_AREA) continue
    // Ring schliessen, vereinfachen, Schlusspunkt wieder entfernen.
    let simple = roundRing(simplify([...ring, ring[0]], TOLERANCE).slice(0, -1))
    if (simple.length < 3) simple = isLargest ? roundRing(ring) : []
    if (simple.length >= 3) result.push(simple)
  }
  return result
}

function buildShapes(features: Feature[], view: MapView): Shape[] {
  const ringsById = new Map<string, Point[][]>()
  for (const feature of features) {
    const rings = projectRings(feature, view.projection)
    if (rings.length === 0) continue
    const id = idOf(feature)
    // Mehrere Einträge mit derselben ID (z.B. Frankreich und die Clipperton-Insel) werden zusammengelegt.
    ringsById.set(id, [...(ringsById.get(id) ?? []), ...rings])
  }

  const shapes: Shape[] = []
  for (const [id, rings] of ringsById) {
    const prepared = prepareRings(rings)
    if (prepared.length === 0) continue
    const shape: Shape = { id, d: toPath(prepared) }

    const xs = prepared.flat().map(([x]) => x)
    const ys = prepared.flat().map(([, y]) => y)
    const width = Math.max(...xs) - Math.min(...xs)
    const height = Math.max(...ys) - Math.min(...ys)
    if (Math.max(width, height) < SMALL_SIZE) {
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2
      const cy = (Math.max(...ys) + Math.min(...ys)) / 2
      shape.marker = [Math.round(cx * 10) / 10, Math.round(cy * 10) / 10]
    }
    shapes.push(shape)
  }
  return shapes.sort((a, b) => a.id.localeCompare(b.id))
}

function render(view: MapView, height: number, shapes: Shape[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const lines = shapes.map((shape) => {
    const marker = shape.marker ? `, marker: [${shape.marker[0]}, ${shape.marker[1]}]` : ''
    return `    { id: '${shape.id}'${marker}, d: '${shape.d}' },`
  })
  return `// Automatisch erzeugt von scripts/import-karten.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:karten\` neu erzeugen.

import type { MapData } from './types'

export const ${view.exportName}: MapData = {
  id: '${view.id}',
  width: ${view.width},
  height: ${height},
  source: '${SOURCE}',
  shapes: [
${lines.join('\n')}
  ],
}
`
}

function checkData(features: Feature[], errors: string[]): void {
  for (const feature of features) {
    // d3 erwartet Aussenringe im Uhrzeigersinn; sonst wäre ein Land «die ganze Welt ausser dem Land».
    if (geoArea(feature as never) > 2 * Math.PI) errors.push(`${idOf(feature)}: Ringe falsch herum orientiert`)
  }
  for (const check of POINT_CHECKS) {
    const hits = features.filter((f) => geoContains(f as never, check.lonLat)).map(idOf)
    if (hits.length !== 1 || hits[0] !== check.iso) {
      errors.push(`${check.place} sollte in ${check.iso} liegen, liegt aber in: ${hits.join(', ') || 'keinem Land'}`)
    }
  }
}

async function main(): Promise<void> {
  console.log(`Lade Natural Earth ${NE_VERSION} …`)
  const features = await fetchCountries()
  const errors: string[] = []
  checkData(features, errors)

  const outputs: { file: string; content: string; summary: string }[] = []
  for (const view of VIEWS) {
    const height = fitView(view)
    const shapes = buildShapes(features, view)
    const ids = new Set(shapes.map((shape) => shape.id))
    for (const id of view.requiredIds) {
      if (!ids.has(id)) errors.push(`Karte ${view.id}: keine Fläche für ${id}`)
    }
    const content = render(view, height, shapes)
    const markers = shapes.filter((shape) => shape.marker).map((shape) => shape.id)
    outputs.push({
      file: join(MAPS_DIR, `${view.id}.ts`),
      content,
      summary:
        `${view.id}: ${view.width}×${height} px, ${shapes.length} Flächen, ` +
        `${Math.round(content.length / 1024)} KB, Klick-Kreise für ${markers.join(', ') || '–'}`,
    })
  }

  if (errors.length > 0) {
    console.error('\nFEHLER, es wurde nichts geschrieben:')
    for (const error of errors) console.error(`  ${error}`)
    process.exitCode = 1
    return
  }
  for (const output of outputs) {
    await writeFile(output.file, output.content, 'utf8')
    console.log(`  ${output.summary}`)
  }
  console.log('Fertig.')
}

await main()
