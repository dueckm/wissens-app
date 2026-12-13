import type { Collection, SectorId } from '../core/types'
import { elemente } from './chemie/elemente'
import { hauptstaedteAfrika } from './geografie/hauptstaedte-afrika'
import { hauptstaedteAsien } from './geografie/hauptstaedte-asien'
import { hauptstaedteEuropa } from './geografie/hauptstaedte-europa'
import { hauptstaedteNordamerika } from './geografie/hauptstaedte-nordamerika'
import { hauptstaedteOzeanien } from './geografie/hauptstaedte-ozeanien'
import { hauptstaedteSuedamerika } from './geografie/hauptstaedte-suedamerika'
import { hauptstaedteWelt } from './geografie/hauptstaedte-welt'
import { kantone } from './geografie/kantone'
import { einheitskreis } from './mathematik/einheitskreis'

/**
 * Alle Sammlungen der App.
 * Neue Sammlung: Datei in src/data/<sektor>/ erzeugen (per Skript in scripts/) und hier eintragen.
 */
export const COLLECTIONS: Collection[] = [
  hauptstaedteEuropa,
  hauptstaedteAfrika,
  hauptstaedteAsien,
  hauptstaedteNordamerika,
  hauptstaedteSuedamerika,
  hauptstaedteOzeanien,
  hauptstaedteWelt,
  kantone,
  einheitskreis,
  elemente,
]

export function getCollection(id: string): Collection | undefined {
  return COLLECTIONS.find((collection) => collection.id === id)
}

export function collectionsBySector(sectorId: SectorId): Collection[] {
  return COLLECTIONS.filter((collection) => collection.sector === sectorId)
}
