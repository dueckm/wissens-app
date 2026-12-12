import type { Collection, SectorId } from '../core/types'
import { hauptstaedteEuropa } from './geografie/hauptstaedte-europa'
import { kantone } from './geografie/kantone'

/**
 * Alle Sammlungen der App.
 * Neue Sammlung: Datei in src/data/<sektor>/ erzeugen (per Skript in scripts/) und hier eintragen.
 */
export const COLLECTIONS: Collection[] = [hauptstaedteEuropa, kantone]

export function getCollection(id: string): Collection | undefined {
  return COLLECTIONS.find((collection) => collection.id === id)
}

export function collectionsBySector(sectorId: SectorId): Collection[] {
  return COLLECTIONS.filter((collection) => collection.sector === sectorId)
}
