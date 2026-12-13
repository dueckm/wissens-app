import type { MapData } from './types'

/** Eine Quelle der Kartendaten, für die Anzeige als Link. */
export interface MapCredit {
  label: string
  url: string
}

interface MapEntry {
  /** Quellenangaben für die Anzeige (Daten von swisstopo und BAFU verlangen die Nennung). Leer bei eigenen Grafiken. */
  credits: MapCredit[]
  /** Lädt die Kartendaten erst bei Bedarf (eigene Datei im Build, die Startseite bleibt schnell). */
  load: () => Promise<MapData>
}

const NATURAL_EARTH: MapCredit[] = [{ label: 'Natural Earth', url: 'https://www.naturalearthdata.com/' }]

/** Alle Karten der App. Neue Karte: in scripts/import-karten.ts erzeugen und hier eintragen. */
const MAPS: Record<string, MapEntry> = {
  europa: {
    credits: NATURAL_EARTH,
    load: () => import('./europa').then((module) => module.europaMap),
  },
  afrika: {
    credits: NATURAL_EARTH,
    load: () => import('./afrika').then((module) => module.afrikaMap),
  },
  asien: {
    credits: NATURAL_EARTH,
    load: () => import('./asien').then((module) => module.asienMap),
  },
  nordamerika: {
    credits: NATURAL_EARTH,
    load: () => import('./nordamerika').then((module) => module.nordamerikaMap),
  },
  suedamerika: {
    credits: NATURAL_EARTH,
    load: () => import('./suedamerika').then((module) => module.suedamerikaMap),
  },
  ozeanien: {
    credits: NATURAL_EARTH,
    load: () => import('./ozeanien').then((module) => module.ozeanienMap),
  },
  schweiz: {
    credits: [
      { label: 'swisstopo', url: 'https://www.swisstopo.admin.ch/de/landschaftsmodell-swissboundaries3d' },
      { label: 'BAFU', url: 'https://www.bafu.admin.ch/' },
      { label: 'Natural Earth', url: 'https://www.naturalearthdata.com/' },
    ],
    load: () => import('./schweiz').then((module) => module.schweizMap),
  },
  welt: {
    credits: NATURAL_EARTH,
    load: () => import('./welt').then((module) => module.weltMap),
  },
  // Eigene Grafik, erzeugt von scripts/import-elemente.ts. Die Stellung der Elemente kommt aus Wikidata
  // und ist schon bei der Sammlung als Quelle angegeben.
  periodensystem: {
    credits: [],
    load: () => import('./periodensystem').then((module) => module.periodensystemMap),
  },
  // Eigene Grafik, erzeugt von scripts/import-einheitskreis.ts (Werte berechnet, keine fremde Quelle).
  einheitskreis: {
    credits: [],
    load: () => import('./einheitskreis').then((module) => module.einheitskreisMap),
  },
}

const loaded = new Map<string, Promise<MapData>>()

export function mapInfo(id: string): MapEntry {
  const entry = MAPS[id]
  if (!entry) throw new Error(`Karte «${id}» gibt es nicht`)
  return entry
}

/**
 * Lädt eine Karte, jede nur einmal. Immer dasselbe Promise pro Karte, deshalb in React mit
 * `use(loadMap(id))` innerhalb von <Suspense> verwendbar.
 */
export function loadMap(id: string): Promise<MapData> {
  let promise = loaded.get(id)
  if (!promise) {
    promise = mapInfo(id).load()
    loaded.set(id, promise)
  }
  return promise
}
