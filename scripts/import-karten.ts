// Import-Skript: erzeugt die anklickbaren Karten in src/maps/.
//
// Ausführen:  npm run import:karten
//
// Jede Karte ist ein Ausschnitt mit passender Projektion und besteht aus Ebenen (von unten nach oben):
// - Kontinente (europa, afrika, asien, nordamerika, suedamerika, ozeanien) und welt: Länder von Natural Earth
//   (Public Domain), ID = ISO-Code, darüber grosse Seen von Natural Earth. Länder, die nicht zur Sammlung
//   gehören, sind in der App grau und nicht anklickbar.
// - schweiz: Nachbarländer von Natural Earth (grau), Kantone von swisstopo (ID = Kürzel), Seen vom BAFU
// Jede Fläche wird ein eigener SVG-Pfad.

import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { geoArea, geoAzimuthalEqualArea, geoContains, geoEqualEarth, geoPath, geoStream } from 'd3-geo'
import type { GeoProjection } from 'd3-geo'
import type { Collection } from '../src/core/types.ts'
import { hauptstaedteAfrika } from '../src/data/geografie/hauptstaedte-afrika.ts'
import { hauptstaedteAsien } from '../src/data/geografie/hauptstaedte-asien.ts'
import { hauptstaedteEuropa } from '../src/data/geografie/hauptstaedte-europa.ts'
import { hauptstaedteNordamerika } from '../src/data/geografie/hauptstaedte-nordamerika.ts'
import { hauptstaedteOzeanien } from '../src/data/geografie/hauptstaedte-ozeanien.ts'
import { hauptstaedteSuedamerika } from '../src/data/geografie/hauptstaedte-suedamerika.ts'
import { hauptstaedteWelt } from '../src/data/geografie/hauptstaedte-welt.ts'
import { kantone } from '../src/data/geografie/kantone.ts'
import { USER_AGENT, literal, reportErrors } from './lib/wikidata.ts'

// Version fest angeben, damit jeder Lauf dieselben Daten liefert.
const NE_VERSION = 'v5.1.2'
// Variante «Sicht Deutschland» (POV DEU): Kosovo eigenes Land, Krim bei der Ukraine, Zypern ganze Insel.
// Das entspricht der Schweizer Haltung und den Wikidata-Daten der Sammlungen (siehe ROADMAP).
const NE_URL = `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/${NE_VERSION}/geojson/ne_10m_admin_0_countries_deu.geojson`
const NE_SOURCE = `Natural Earth 1:10m Admin 0 – Countries, Sicht Deutschland (POV DEU), ${NE_VERSION}, Public Domain`
// Seen: In den Länderflächen von Natural Earth zählen Seen zum Land (ausser dem Kaspischen Meer).
const NE_LAKES_URL = `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/${NE_VERSION}/geojson/ne_10m_lakes.geojson`
const COUNTRIES_AND_LAKES_SOURCE = `${NE_SOURCE}; Seen: Natural Earth 1:10m Lakes, ${NE_VERSION}, Public Domain`
/** Seen ab dieser Fläche (km², berechnet) kommen auf die Länderkarten (Kontinente und Welt). */
const MIN_WORLD_LAKE_KM2 = 5000

// Schnittstelle der Geodaten des Bundes (geo.admin.ch). Liefert einzelne Objekte als GeoJSON.
const GEO_ADMIN = 'https://api3.geo.admin.ch/rest/services/api/MapServer'
const CANTON_LAYER = 'ch.swisstopo.swissboundaries3d-kanton-flaeche.fill'
const LAKE_LAYER = 'ch.bafu.vec25-seen'
/** Seen ab dieser Fläche (Feld seeflaeche_km2, ganzer See) kommen auf die Schweizer Karte. */
const MIN_LAKE_KM2 = 10
const SCHWEIZ_SOURCE =
  'Kantone: swisstopo swissBOUNDARIES3D Kantonsgrenzen; Seen: BAFU Seen (VECTOR25, swisstopo); ' +
  `Nachbarländer: ${NE_SOURCE}`
/** Mittlerer Erdradius (km), um Flächen aus geoArea (Steradiant) in km² umzurechnen. */
const EARTH_RADIUS_KM = 6371.0088
/** So weit darf die berechnete Fläche eines Kantons von der Angabe von swisstopo abweichen. */
const AREA_TOLERANCE = 0.01

const MAPS_DIR = join(import.meta.dirname, '..', 'src', 'maps')

/** Linien werden auf diese Genauigkeit (in Pixeln) vereinfacht. */
const TOLERANCE = 0.4
/** Kleine Inseln unter dieser Fläche (Pixel²) fallen weg, ausser es ist die grösste Fläche des Landes. */
const MIN_RING_AREA = 0.8
/**
 * Länder, deren grösste Teilfläche schmaler als so viele Pixel ist, bekommen zusätzlich einen Klick-Kreis
 * (auf dieser Teilfläche). Massgebend ist die grösste Teilfläche, weil Inselstaaten wie Kiribati weit
 * verstreut sind: Zusammen wären sie gross, jede Insel einzeln ist kaum anklickbar.
 */
const SMALL_SIZE = 10

/** Stichproben, die das Skript prüft: Dieser Punkt (Länge, Breite) muss in diesem Land liegen. */
const POINT_CHECKS: { place: string; lonLat: [number, number]; iso: string }[] = [
  { place: 'Krim (bei Simferopol)', lonLat: [34.1, 44.95], iso: 'UA' },
  { place: 'Nordzypern (bei Kyrenia)', lonLat: [33.3, 35.3], iso: 'CY' },
  { place: 'Kosovo (bei Pristina)', lonLat: [21.16, 42.66], iso: 'XK' },
]

type Point = [number, number]
/** Ausschnitt in Grad: West, Süd, Ost, Nord */
type Bounds = [number, number, number, number]

interface Feature {
  type: 'Feature'
  id?: string | number
  properties: Record<string, string | number | null>
  geometry: { type: string; coordinates: unknown }
}

/** Eine Ebene der Karte: Features und wie ihre Flächen heissen. */
interface Layer {
  features: Feature[]
  idOf: (feature: Feature) => string
  /** Seen: blau, nicht anklickbar */
  water?: boolean
  /** Jede Fläche dieser Ebene muss zu einem Item gehören (sonst wäre sie eine graue, tote Fläche). */
  onlyItems?: boolean
}

interface MapView {
  id: string
  exportName: string
  /** Breite der Karte in Pixeln (die Höhe ergibt sich aus dem Ausschnitt). */
  width: number
  projection: GeoProjection
  bounds: Bounds
  source: string
  /** Diese IDs müssen als Fläche vorkommen (Items der Sammlungen, die die Karte nutzen). */
  requiredIds: string[]
  /** Von unten nach oben gezeichnet */
  layers: Layer[]
  /** Stärkster Zoom in der App (ohne Angabe: Standard der App) */
  maxZoom?: number
  /** Sammlung, deren Punkte (`Item.points`, z.B. Hauptstädte) auf diese Karte kommen. */
  pointsFrom?: Collection
}

interface Shape {
  id: string
  d: string
  marker?: Point
  water?: boolean
}

const SCHWEIZ_BOUNDS: Bounds = [5.7, 45.65, 10.75, 47.95]
// Ganze Welt ohne Antarktis. Mittelpunkt 10° Ost, die Schnittkante liegt bei 170° West im Pazifik.
const WELT_BOUNDS: Bounds = [-169.9, -57, 189.9, 84]

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
  if (!response.ok) throw new Error(`${url} antwortet mit ${response.status} ${response.statusText}`)
  return (await response.json()) as T
}

async function fetchCountries(): Promise<Feature[]> {
  const json = await getJson<{ features: Feature[] }>(NE_URL)
  return json.features
}

/** Fläche in km² (d3 rechnet auf der Kugel in Steradiant). */
function areaKm2(feature: Feature): number {
  return geoArea(feature as never) * EARTH_RADIUS_KM ** 2
}

async function fetchWorldLakes(): Promise<Feature[]> {
  const json = await getJson<{ features: Feature[] }>(NE_LAKES_URL)
  return json.features.filter((feature) => areaKm2(feature) >= MIN_WORLD_LAKE_KM2)
}

interface GeoAdminHit {
  featureId: number
  attributes: Record<string, string | number | null>
}

/** Alle Objekte einer geo.admin.ch-Ebene im Ausschnitt, ohne Geometrie (seitenweise). */
async function listGeoAdmin(layer: string, bounds: Bounds): Promise<GeoAdminHit[]> {
  const limit = 200
  const hits: GeoAdminHit[] = []
  for (let offset = 0; ; offset += limit) {
    const params = new URLSearchParams({
      geometryType: 'esriGeometryEnvelope',
      geometry: bounds.join(','),
      mapExtent: bounds.join(','),
      imageDisplay: '1000,600,96',
      tolerance: '0',
      sr: '4326',
      layers: `all:${layer}`,
      returnGeometry: 'false',
      limit: String(limit),
      offset: String(offset),
    })
    const page = await getJson<{ results: GeoAdminHit[] }>(`${GEO_ADMIN}/identify?${params}`)
    hits.push(...page.results)
    if (page.results.length < limit) return hits
  }
}

/** Ein Objekt einer geo.admin.ch-Ebene mit Geometrie in Länge/Breite. */
async function fetchGeoAdmin(layer: string, featureId: number): Promise<Feature> {
  const { feature } = await getJson<{ feature: Feature }>(
    `${GEO_ADMIN}/${layer}/${featureId}?geometryFormat=geojson&sr=4326`,
  )
  return { type: 'Feature', id: featureId, properties: feature.properties, geometry: rewind(feature.geometry) }
}

/**
 * d3 erwartet Aussenringe im Uhrzeigersinn, GeoJSON-Quellen liefern oft die Gegenrichtung. Ein falsch
 * herum laufendes Polygon wäre für d3 «die ganze Erde ausser dem Polygon» (Fläche über 2π): umdrehen.
 */
function rewind(geometry: Feature['geometry']): Feature['geometry'] {
  type Rings = Point[][]
  const fix = (rings: Rings): Rings =>
    geoArea({ type: 'Polygon', coordinates: rings }) > 2 * Math.PI ? rings.map((ring) => [...ring].reverse()) : rings
  if (geometry.type === 'Polygon') return { type: 'Polygon', coordinates: fix(geometry.coordinates as Rings) }
  if (geometry.type === 'MultiPolygon') {
    return { type: 'MultiPolygon', coordinates: (geometry.coordinates as Rings[]).map(fix) }
  }
  throw new Error(`Unerwarteter Geometrietyp ${geometry.type}`)
}

async function fetchCantons(): Promise<Feature[]> {
  const hits = await listGeoAdmin(CANTON_LAYER, SCHWEIZ_BOUNDS)
  const features: Feature[] = []
  for (const hit of hits) features.push(await fetchGeoAdmin(CANTON_LAYER, hit.featureId))
  return features
}

async function fetchLakes(): Promise<Feature[]> {
  const hits = await listGeoAdmin(LAKE_LAYER, SCHWEIZ_BOUNDS)
  const large = hits.filter((hit) => Number(hit.attributes.seeflaeche_km2) >= MIN_LAKE_KM2)
  const features: Feature[] = []
  for (const hit of large) features.push(await fetchGeoAdmin(LAKE_LAYER, hit.featureId))
  return features
}

/** ISO-Code als ID; Gebiete ohne ISO-Code (-99) bekommen ihren Natural-Earth-Code. */
function countryId(feature: Feature): string {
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

function buildLayer(layer: Layer, view: MapView): Shape[] {
  const ringsById = new Map<string, Point[][]>()
  for (const feature of layer.features) {
    const rings = projectRings(feature, view.projection)
    if (rings.length === 0) continue
    const id = layer.idOf(feature)
    // Mehrere Einträge mit derselben ID (z.B. Frankreich und die Clipperton-Insel) werden zusammengelegt.
    ringsById.set(id, [...(ringsById.get(id) ?? []), ...rings])
  }

  const shapes: Shape[] = []
  for (const [id, rings] of ringsById) {
    const prepared = prepareRings(rings)
    if (layer.water) {
      if (prepared.length > 0) shapes.push({ id, d: toPath(prepared), water: true })
      continue
    }

    // Ein Land, das kleiner als ein Zehntelpixel ist (z.B. die Vatikanstadt auf der Weltkarte), hat keine
    // sichtbare Fläche mehr und bleibt nur als Klick-Kreis.
    const shape: Shape = { id, d: toPath(prepared) }
    const largest = (prepared.length > 0 ? prepared : rings).reduce((a, b) => (ringArea(b) > ringArea(a) ? b : a))
    const xs = largest.map(([x]) => x)
    const ys = largest.map(([, y]) => y)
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

interface ProjectedPoint {
  id: string
  name: string
  at: Point
}

/** Punkte der Sammlung in Kartenpixel umrechnen (gleiche Projektion wie die Flächen), auf 0.01 px gerundet. */
function projectPoints(view: MapView, height: number, errors: string[]): ProjectedPoint[] {
  const points: ProjectedPoint[] = []
  for (const item of view.pointsFrom?.items ?? []) {
    for (const point of item.points ?? []) {
      const projected = view.projection(point.lonLat)
      if (!projected) {
        errors.push(`Karte ${view.id}: Punkt ${point.name} (${item.id}) lässt sich nicht projizieren`)
        continue
      }
      const [x, y] = projected.map((value) => Math.round(value * 100) / 100)
      if (x < 0 || x > view.width || y < 0 || y > height) {
        errors.push(`Karte ${view.id}: Punkt ${point.name} (${item.id}) liegt ausserhalb der Karte`)
        continue
      }
      points.push({ id: item.id, name: point.name, at: [x, y] })
    }
  }
  return points
}

function render(view: MapView, height: number, shapes: Shape[], points: ProjectedPoint[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const lines = shapes.map((shape) => {
    const marker = shape.marker ? `, marker: [${shape.marker[0]}, ${shape.marker[1]}]` : ''
    const water = shape.water ? ', water: true' : ''
    return `    { id: '${shape.id}'${marker}${water}, d: '${shape.d}' },`
  })
  const pointLines = points.map(
    (point) => `    { id: '${point.id}', name: ${literal(point.name)}, at: [${point.at[0]}, ${point.at[1]}] },`,
  )
  const pointsBlock = points.length > 0 ? `\n  points: [\n${pointLines.join('\n')}\n  ],` : ''
  return `// Automatisch erzeugt von scripts/import-karten.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:karten\` neu erzeugen.

import type { MapData } from './types'

export const ${view.exportName}: MapData = {
  id: '${view.id}',
  width: ${view.width},
  height: ${height},${view.maxZoom ? `\n  maxZoom: ${view.maxZoom},` : ''}
  source: '${view.source}',
  shapes: [
${lines.join('\n')}
  ],${pointsBlock}
}
`
}

function checkCountries(features: Feature[], errors: string[]): void {
  for (const feature of features) {
    // d3 erwartet Aussenringe im Uhrzeigersinn; sonst wäre ein Land «die ganze Welt ausser dem Land».
    if (geoArea(feature as never) > 2 * Math.PI) errors.push(`${countryId(feature)}: Ringe falsch herum orientiert`)
  }
  for (const check of POINT_CHECKS) {
    const hits = features.filter((f) => geoContains(f as never, check.lonLat)).map(countryId)
    if (hits.length !== 1 || hits[0] !== check.iso) {
      errors.push(`${check.place} sollte in ${check.iso} liegen, liegt aber in: ${hits.join(', ') || 'keinem Land'}`)
    }
  }
}

/** Kantonskürzel eindeutig, und die Fläche stimmt mit der Angabe von swisstopo (Hektaren) überein. */
function checkCantons(features: Feature[], errors: string[]): void {
  const seen = new Set<string>()
  for (const feature of features) {
    const code = String(feature.properties.ak)
    if (seen.has(code)) errors.push(`Kanton ${code} kommt bei swisstopo mehrfach vor`)
    seen.add(code)
    const computed = areaKm2(feature)
    const official = Number(feature.properties.flaeche) / 100
    if (!(Math.abs(computed / official - 1) <= AREA_TOLERANCE)) {
      errors.push(`Kanton ${code}: berechnete Fläche ${computed.toFixed(1)} km² statt ${official.toFixed(1)} km²`)
    }
  }
}

interface Sources {
  countries: Feature[]
  worldLakes: Feature[]
  cantons: Feature[]
  swissLakes: Feature[]
}

interface ContinentOptions {
  id: string
  collection: Collection
  /** Mittelpunkt der Projektion [Länge, Breite] */
  center: [number, number]
  /** Ausschnitt [West, Süd, Ost, Nord]; Osten darf über 180° hinausgehen (über die Datumsgrenze). */
  bounds: Bounds
  width?: number
  maxZoom?: number
}

/**
 * Länderkarte eines Kontinents: flächentreue Azimutalprojektion mit Mittelpunkt im Kontinent, Länder von
 * Natural Earth und grosse Seen darüber.
 */
function continentView({ countries, worldLakes }: Sources, options: ContinentOptions): MapView {
  const [lon, lat] = options.center
  return {
    id: options.id,
    exportName: `${options.id}Map`,
    width: options.width ?? 1000,
    projection: geoAzimuthalEqualArea().rotate([-lon, -lat]),
    bounds: options.bounds,
    source: COUNTRIES_AND_LAKES_SOURCE,
    requiredIds: options.collection.items.map((item) => item.id),
    pointsFrom: options.collection,
    layers: [
      { features: countries, idOf: countryId },
      { features: worldLakes, idOf: (feature) => `see-${feature.properties.ne_id}`, water: true },
    ],
    maxZoom: options.maxZoom,
  }
}

function buildViews(sources: Sources): MapView[] {
  const { countries, worldLakes, cantons, swissLakes } = sources
  return [
    // Europa: Mittelpunkt 10° Ost / 52° Nord, wie die EU-Projektion ETRS89-LAEA.
    continentView(sources, {
      id: 'europa',
      collection: hauptstaedteEuropa,
      center: [10, 52],
      bounds: [-25, 33, 55, 71.5],
    }),
    continentView(sources, {
      id: 'afrika',
      collection: hauptstaedteAfrika,
      center: [17, 2],
      bounds: [-26, -36, 60, 38],
    }),
    // Russland ist zu gross und wird im Norden abgeschnitten, wie auf der Europakarte.
    continentView(sources, {
      id: 'asien',
      collection: hauptstaedteAsien,
      center: [90, 30],
      bounds: [25, -12, 150, 62],
    }),
    // Mit Hawaii; die kanadische Arktis wird im Norden abgeschnitten. Die Kleinen Antillen liegen so nah
    // beieinander, dass man auf dem Handy stärker zoomen muss, bis ihre Klick-Kreise getrennt sind.
    continentView(sources, {
      id: 'nordamerika',
      collection: hauptstaedteNordamerika,
      center: [-100, 40],
      bounds: [-170, 5, -52, 72],
      maxZoom: 16,
    }),
    // Hochformat; schmaler, damit die fein gezeichnete Küste Chiles die Datei nicht zu gross macht.
    continentView(sources, {
      id: 'suedamerika',
      collection: hauptstaedteSuedamerika,
      center: [-60, -20],
      bounds: [-82, -56, -34, 13],
      width: 700,
    }),
    // Über die Datumsgrenze hinweg bis zu den Cookinseln.
    continentView(sources, {
      id: 'ozeanien',
      collection: hauptstaedteOzeanien,
      center: [170, -18],
      bounds: [110, -48, 205, 20],
    }),
    {
      id: 'schweiz',
      exportName: 'schweizMap',
      width: 1000,
      // Gleiche Projektion, Mittelpunkt in der Schweiz.
      projection: geoAzimuthalEqualArea().rotate([-8.2, -46.8]),
      bounds: SCHWEIZ_BOUNDS,
      source: SCHWEIZ_SOURCE,
      requiredIds: kantone.items.map((item) => item.id),
      layers: [
        // Präfix «land-», weil Länder- und Kantonscodes sich überschneiden (FR = Frankreich / Freiburg).
        // Die Schweiz selbst liegt grau unter den Kantonen, damit an der Grenze keine Lücken entstehen.
        { features: countries, idOf: (feature) => `land-${countryId(feature)}` },
        { features: cantons, idOf: (feature) => String(feature.properties.ak), onlyItems: true },
        { features: swissLakes, idOf: (feature) => `see-${feature.id}`, water: true },
      ],
    },
    {
      id: 'welt',
      exportName: 'weltMap',
      width: 1400,
      // Equal Earth: flächentreue Weltkarte, Mittelpunkt 10° Ost.
      projection: geoEqualEarth().rotate([-10, 0]),
      bounds: WELT_BOUNDS,
      source: COUNTRIES_AND_LAKES_SOURCE,
      requiredIds: hauptstaedteWelt.items.map((item) => item.id),
      pointsFrom: hauptstaedteWelt,
      layers: [
        { features: countries, idOf: countryId },
        { features: worldLakes, idOf: (feature) => `see-${feature.properties.ne_id}`, water: true },
      ],
      // Kleine Inselstaaten (z.B. die Kleinen Antillen) liegen so nah beieinander, dass man auf dem Handy
      // stark zoomen muss, bis ihre Klick-Kreise getrennt sind.
      maxZoom: 32,
    },
  ]
}

async function main(): Promise<void> {
  console.log(`Lade Natural Earth ${NE_VERSION} …`)
  const countries = await fetchCountries()
  console.log(`Lade Seen ab ${MIN_WORLD_LAKE_KM2} km² (Natural Earth) …`)
  const worldLakes = await fetchWorldLakes()
  console.log('Lade Kantonsgrenzen (swisstopo) …')
  const cantons = await fetchCantons()
  console.log(`Lade Seen ab ${MIN_LAKE_KM2} km² (BAFU) …`)
  const swissLakes = await fetchLakes()
  const errors: string[] = []
  checkCountries(countries, errors)
  checkCantons(cantons, errors)

  const outputs: { file: string; content: string; summary: string }[] = []
  for (const view of buildViews({ countries, worldLakes, cantons, swissLakes })) {
    const height = fitView(view)
    const required = new Set(view.requiredIds)
    const shapes: Shape[] = []
    for (const layer of view.layers) {
      const layerShapes = buildLayer(layer, view)
      if (layer.onlyItems) {
        for (const shape of layerShapes) {
          if (!required.has(shape.id)) errors.push(`Karte ${view.id}: Fläche ${shape.id} gehört zu keinem Item`)
        }
      }
      shapes.push(...layerShapes)
    }
    const ids = new Set(shapes.map((shape) => shape.id))
    for (const id of view.requiredIds) {
      if (!ids.has(id)) errors.push(`Karte ${view.id}: keine Fläche für ${id}`)
    }
    const points = projectPoints(view, height, errors)
    const content = render(view, height, shapes, points)
    const markers = shapes.filter((shape) => shape.marker).map((shape) => shape.id)
    outputs.push({
      file: join(MAPS_DIR, `${view.id}.ts`),
      content,
      summary:
        `${view.id}: ${view.width}×${height} px, ${shapes.length} Flächen, ${points.length} Punkte, ` +
        `${Math.round(content.length / 1024)} KB, Klick-Kreise für ${markers.join(', ') || '–'}`,
    })
  }

  if (!reportErrors(errors)) return
  for (const output of outputs) {
    await writeFile(output.file, output.content, 'utf8')
    console.log(`  ${output.summary}`)
  }
  console.log('Fertig.')
}

await main()
