// «Noten lesen auf Zeit»: Eine Note im Violin- oder Bassschlüssel wird gezeigt, man drückt ihren Namen.

import { LEVELS, NOTE_NAMES, NOTE_SOURCES } from '../../data/musik/noten'
import { defineGame } from '../../core/timed'
import type { AnswerButton, GameSettings } from '../../core/timed'
import { NotePrompt } from './NotePrompt'
import { newNoteTask } from './tasks'
import type { ClefChoice, NoteTask } from './tasks'
import type { Alteration, ClefId, LevelId } from './types'

const CLEF_TITLES: Record<ClefId, string> = { treble: 'Violinschlüssel', bass: 'Bassschlüssel' }
const SUPERSCRIPT = ['⁰', '¹', '²', '³', '⁴', '⁵']
const SUBSCRIPT = ['₀', '₁', '₂', '₃', '₄', '₅']

/** Helmholtz-Name zum Anzeigen: 'c1' → «c¹», 'G1' → «G₁». */
export function noteLabel(id: string): string {
  const digit = id.slice(1)
  if (!digit) return id
  return id[0] + (id[0] === id[0].toLowerCase() ? SUPERSCRIPT : SUBSCRIPT)[Number(digit)]
}

function rangeText(level: LevelId, clef: ClefId): string {
  const { from, to } = LEVELS[level][clef]
  return `${CLEF_TITLES[clef]} ${noteLabel(from)} bis ${noteLabel(to)}`
}

/**
 * Tasten (Wunsch des Benutzers): Die Tastenreihen entsprechen den Knopfreihen. Ziffern 1–7 = c bis h (auch auf dem
 * Ziffernblock), Q W E R T Z U = mit ♭, A S D F G H J = mit ♯. Angegeben ist die Lage der Taste
 * (KeyboardEvent.code); 'KeyY' ist die Taste, die auf der Schweizer Tastatur Z heisst.
 */
const ROW_KEYS: Record<Alteration, { codes: string[][]; labels: string[] }> = {
  natural: {
    codes: [1, 2, 3, 4, 5, 6, 7].map((n) => [`Digit${n}`, `Numpad${n}`]),
    labels: ['1', '2', '3', '4', '5', '6', '7'],
  },
  flat: {
    codes: ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU'].map((code) => [code]),
    labels: ['Q', 'W', 'E', 'R', 'T', 'Z', 'U'],
  },
  sharp: {
    codes: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ'].map((code) => [code]),
    labels: ['A', 'S', 'D', 'F', 'G', 'H', 'J'],
  },
}

function row(alteration: Alteration): AnswerButton[] {
  const { codes, labels } = ROW_KEYS[alteration]
  return NOTE_NAMES[alteration].map((name, step) => ({
    value: name,
    label: name,
    keys: codes[step],
    keyLabel: labels[step],
  }))
}

export const notenlesen = defineGame<NoteTask>({
  id: 'notenlesen',
  sector: 'musik',
  title: 'Noten lesen auf Zeit',
  description: 'Violin- und Bassschlüssel: so viele Noten benennen wie möglich',
  seconds: 30,
  penalty: 2,
  settings: [
    {
      id: 'level',
      legend: 'Level',
      options: [
        { value: 'einfach', label: 'Einfach' },
        { value: 'schwierig', label: 'Schwierig' },
      ],
    },
    {
      id: 'clef',
      legend: 'Schlüssel',
      options: [
        { value: 'treble', label: 'Violinschlüssel' },
        { value: 'bass', label: 'Bassschlüssel' },
        { value: 'mixed', label: 'Gemischt' },
      ],
    },
  ],
  describe: (settings: GameSettings) => {
    const level = settings.level as LevelId
    const clefs: ClefId[] = settings.clef === 'mixed' ? ['treble', 'bass'] : [settings.clef as ClefId]
    const ranges = clefs.map((clef) => rangeText(level, clef)).join(', ')
    return level === 'einfach' ? `${ranges}. Ohne Vorzeichen.` : `${ranges}. Oft mit Vorzeichnung, bis 7 ♯ oder 7 ♭.`
  },
  newTask: (settings, previous) => newNoteTask(settings.level as LevelId, settings.clef as ClefChoice, previous),
  answerRows: (settings) =>
    settings.level === 'einfach'
      ? [row('natural')]
      : [row('natural'), row('flat'), row('sharp')],
  isCorrect: (task, value) => value === task.answer,
  solution: (task) => task.answer,
  explain: (task) => (task.keySignature.count > 0 ? `Vorzeichnung von ${task.keySignature.majorKey}` : null),
  Prompt: NotePrompt,
  credits: [
    { label: 'Notenschrift Bravura (SIL OFL 1.1)', url: 'https://github.com/steinbergmedia/bravura' },
    ...NOTE_SOURCES,
  ],
})
