// «Graphen erkennen auf Zeit»: Ein Funktionsgraph wird gezeigt, man drückt die passende Formel.

import { defineGame } from '../../core/timed'
import { FUNCTION_ROWS, FUNCTIONS } from './functions'
import { GraphPrompt } from './GraphPrompt'
import { HALF_WIDTHS, newGraphTask } from './tasks'
import type { GraphTask, LevelId } from './tasks'

function range(halfWidth: number): string {
  return `x von −${halfWidth} bis ${halfWidth}`
}

export const graphen = defineGame<GraphTask>({
  id: 'graphen',
  sector: 'mathematik',
  title: 'Graphen erkennen auf Zeit',
  description: 'Graph sehen, Funktion antippen: x², √x, eˣ, ln x, sin x …',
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
  ],
  describe: (settings) => {
    const widths = HALF_WIDTHS[settings.level as LevelId]
    const functions = `${FUNCTIONS.length} Funktionen: ${FUNCTIONS.map((fn) => fn.label).join(', ')}.`
    return widths.length === 1
      ? `Immer derselbe Ausschnitt: ${range(widths[0])}. ${functions}`
      : `Zufälliger Massstab, von ${range(widths[0])} bis ${range(widths.at(-1)!)}: Die Zahlen an den Achsen zählen. ${functions}`
  },
  newTask: (settings, previous) => newGraphTask(settings.level as LevelId, previous),
  answerRows: () =>
    FUNCTION_ROWS.map((row) => row.map((fn) => ({ value: fn.label, label: fn.label, keys: fn.keys, keyLabel: fn.keyLabel }))),
  isCorrect: (task, value) => value === task.answer,
  solution: (task) => task.answer,
  Prompt: GraphPrompt,
  credits: [],
})
