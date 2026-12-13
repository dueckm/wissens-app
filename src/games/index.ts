import type { AnyTimedGame } from '../core/timed'
import type { SectorId } from '../core/types'
import { graphen } from './graphen'
import { notenlesen } from './notenlesen'

/**
 * Alle Spiele auf Zeit (erzeugte Aufgaben, Rangliste).
 * Neues Spiel: Ordner in src/games/ anlegen, mit defineGame beschreiben und hier eintragen.
 */
export const GAMES: AnyTimedGame[] = [notenlesen, graphen]

export function getGame(id: string): AnyTimedGame | undefined {
  return GAMES.find((game) => game.id === id)
}

export function gamesBySector(sectorId: SectorId): AnyTimedGame[] {
  return GAMES.filter((game) => game.sector === sectorId)
}
