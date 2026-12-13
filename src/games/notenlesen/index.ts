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

function row(alteration: Alteration, withKeys: boolean): AnswerButton[] {
  return NOTE_NAMES[alteration].map((name) => ({ value: name, label: name, key: withKeys ? name : undefined }))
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
      ? [row('natural', true)]
      : [row('natural', true), row('flat', false), row('sharp', false)],
  isCorrect: (task, value) => value === task.answer,
  solution: (task) => task.answer,
  explain: (task) => (task.keySignature.count > 0 ? `Vorzeichnung von ${task.keySignature.majorKey}` : null),
  Prompt: NotePrompt,
  credits: [
    { label: 'Notenschrift Bravura (SIL OFL 1.1)', url: 'https://github.com/steinbergmedia/bravura' },
    ...NOTE_SOURCES,
  ],
})
