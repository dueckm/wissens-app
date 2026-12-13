// Ranglisten der Spiele auf Zeit, gespeichert im Browser (localStorage). Kein Server, kein Login.
// Eine Liste pro Spiel und Einstellung, z.B. 'notenlesen.schwierig.bass' (siehe boardId in timed.ts).

import { scoreRound } from './timed'
import type { RoundScore } from './timed'

const STORAGE_PREFIX = 'wissens-app.rangliste.'
/** Höchstens so viele Versuche pro Liste; darüber fallen die schlechtesten weg. */
const MAX_ENTRIES = 500

/** Ein gespeicherter Versuch. */
export interface BoardEntry {
  correct: number
  wrong: number
  score: number
  /** Zeitpunkt (ms seit 1970), dient auch als ID des Versuchs. */
  date: number
}

export interface RankedEntry extends BoardEntry {
  /** Platz 1, 2, 3 … */
  rank: number
  /** Treffsicherheit 0–1. */
  accuracy: number
}

/** Reihenfolge: mehr Punkte zuerst, bei Gleichstand höhere Treffsicherheit, dann der ältere Versuch. */
function compare(a: RankedEntry, b: RankedEntry): number {
  return b.score - a.score || b.accuracy - a.accuracy || a.date - b.date
}

function rank(entries: BoardEntry[]): RankedEntry[] {
  return entries
    .map((entry) => ({ ...entry, rank: 0, accuracy: scoreRound(entry.correct, entry.wrong, 0).accuracy }))
    .sort(compare)
    .map((entry, index) => ({ ...entry, rank: index + 1 }))
}

function isEntry(value: unknown): value is BoardEntry {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Record<string, unknown>
  return ['correct', 'wrong', 'score', 'date'].every((key) => typeof entry[key] === 'number')
}

function read(board: string): BoardEntry[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_PREFIX + board) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter(isEntry) : []
  } catch {
    return []
  }
}

/** Alle Versuche einer Liste, sortiert, mit Platz und Treffsicherheit. */
export function loadBoard(board: string): RankedEntry[] {
  return rank(read(board))
}

/** Versuch speichern. Gibt die neue, sortierte Liste zurück. */
export function addToBoard(board: string, round: RoundScore, date: number): RankedEntry[] {
  const entry: BoardEntry = { correct: round.correct, wrong: round.wrong, score: round.score, date }
  const ranked = rank([...read(board), entry]).slice(0, MAX_ENTRIES)
  try {
    const stored = ranked.map(({ correct, wrong, score, date }) => ({ correct, wrong, score, date }))
    localStorage.setItem(STORAGE_PREFIX + board, JSON.stringify(stored))
  } catch {
    // Speicher voll oder gesperrt (z.B. privates Fenster): Die Runde zählt trotzdem für diese Anzeige.
  }
  return ranked
}
