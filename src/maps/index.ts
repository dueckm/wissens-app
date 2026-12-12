import type { MapData } from './types'

interface MapEntry {
  /** Kurze Quellenangabe für die Anzeige. */
  attribution: string
  url: string
  /** Lädt die Kartendaten erst bei Bedarf (eigene Datei im Build, die Startseite bleibt schnell). */
  load: () => Promise<MapData>
}

/** Alle Karten der App. Neue Karte: in scripts/import-karten.ts erzeugen und hier eintragen. */
const MAPS: Record<string, MapEntry> = {
  europa: {
    attribution: 'Natural Earth',
    url: 'https://www.naturalearthdata.com/',
    load: () => import('./europa').then((module) => module.europaMap),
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
