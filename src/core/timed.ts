// Spiele auf Zeit mit erzeugten Aufgaben, z.B. «Noten lesen auf Zeit» (später auch Kopfrechnen).
// Anders als Sammlungen haben sie keine feste Liste von Einträgen: Jede Aufgabe wird neu ausgelost.
// Bildschirm: src/screens/TimedGameScreen.tsx, Rangliste: src/core/leaderboard.ts.

import type { ComponentType } from 'react'
import type { SectorId } from './types'

/** Gewählte Einstellungen, z.B. { level: 'einfach', clef: 'treble' }. */
export type GameSettings = Record<string, string>

/** Eine Einstellung mit Auswahlknöpfen, z.B. Level einfach / schwierig. */
export interface GameSetting {
  id: string
  legend: string
  options: { value: string; label: string }[]
}

/** Ein Antwortknopf. */
export interface AnswerButton {
  /** Wert, der geprüft wird, z.B. 'fis'. */
  value: string
  label: string
  /**
   * Tasten nach ihrer Lage auf der Tastatur (KeyboardEvent.code), z.B. ['Digit1', 'Numpad1']. Die Lage statt des
   * Zeichens, damit Shift oder ein anderes Tastaturlayout nichts ändert.
   */
  keys?: string[]
  /** Beschriftung der Taste, klein auf dem Knopf, z.B. '1' oder 'Q'. */
  keyLabel?: string
}

export interface TimedGame<Task> {
  /** Stabile ID: Die Ranglisten im Browser hängen daran. Nie umbenennen. */
  id: string
  sector: SectorId
  title: string
  description: string
  /** Dauer einer Runde in Sekunden. */
  seconds: number
  /** Abzug für eine falsche Antwort (eine richtige gibt 1 Punkt). */
  penalty: number
  settings: GameSetting[]
  /** Kurzbeschreibung der Einstellungen, z.B. «Violinschlüssel c¹ bis c³, ohne Vorzeichen». */
  describe: (settings: GameSettings) => string
  /** Neue Aufgabe; `previous` ist die letzte (null am Anfang der Runde). */
  newTask: (settings: GameSettings, previous: Task | null) => Task
  /** Antwortknöpfe in Reihen. */
  answerRows: (settings: GameSettings) => AnswerButton[][]
  isCorrect: (task: Task, value: string) => boolean
  /** Richtige Antwort zum Anzeigen, z.B. 'fis'. */
  solution: (task: Task) => string
  /** Zusatzinfo zur Lösung, z.B. «Vorzeichnung von E-Dur». */
  explain?: (task: Task) => string | null
  /** Zeigt die Aufgabe, z.B. das Notenbild. `small` für die Fehlerliste. */
  Prompt: ComponentType<{ task: Task; settings: GameSettings; small?: boolean }>
  /** Quellen, die auf der Spielseite genannt werden. */
  credits: { label: string; url: string }[]
}

/** Ein Spiel mit beliebigem Aufgabentyp, für Listen wie `GAMES`. */
export type AnyTimedGame = TimedGame<unknown>

/** Spiel mit eigenem Aufgabentyp in die gemeinsame Liste aufnehmen. */
export function defineGame<Task>(game: TimedGame<Task>): AnyTimedGame {
  return game as unknown as AnyTimedGame
}

/** Erste Option jeder Einstellung. */
export function defaultSettings(game: AnyTimedGame): GameSettings {
  return Object.fromEntries(game.settings.map((setting) => [setting.id, setting.options[0].value]))
}

/** ID der Rangliste zu den Einstellungen, z.B. 'notenlesen.schwierig.bass'. */
export function boardId(game: AnyTimedGame, settings: GameSettings): string {
  return [game.id, ...game.settings.map((setting) => settings[setting.id])].join('.')
}

/** Bezeichnung der Einstellungen mit den Namen der Optionen, z.B. «Schwierig · Bassschlüssel». */
export function settingsLabel(game: AnyTimedGame, settings: GameSettings): string {
  return game.settings
    .map((setting) => setting.options.find((option) => option.value === settings[setting.id])?.label ?? '?')
    .join(' · ')
}

export interface RoundScore {
  correct: number
  wrong: number
  /** richtig − Abzug × falsch, kann negativ sein. */
  score: number
  /** Anteil richtiger Antworten 0–1 (0, wenn nichts beantwortet). */
  accuracy: number
}

export function scoreRound(correct: number, wrong: number, penalty: number): RoundScore {
  const total = correct + wrong
  return { correct, wrong, score: correct - penalty * wrong, accuracy: total === 0 ? 0 : correct / total }
}

/** Punkte mit echtem Minuszeichen. */
export function formatScore(score: number): string {
  return score < 0 ? `−${-score}` : String(score)
}

/** Punktzahl mit Wort, z.B. «1 Punkt», «−2 Punkte». */
export function formatPoints(score: number): string {
  return `${formatScore(score)} ${Math.abs(score) === 1 ? 'Punkt' : 'Punkte'}`
}
