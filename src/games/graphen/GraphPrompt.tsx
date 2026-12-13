import { useMemo } from 'react'
import { FunctionGraph } from '../../components/FunctionGraph'
import { centeredView } from '../../core/plot'
import { functionByLabel } from './functions'
import type { GraphTask } from './tasks'

/** Der Graph einer Aufgabe; `small` für die Fehlerliste nach der Runde. */
export function GraphPrompt({ task, small }: { task: GraphTask; small?: boolean }) {
  const view = useMemo(() => centeredView(task.halfWidth), [task.halfWidth])
  return (
    <FunctionGraph
      f={functionByLabel(task.answer).f}
      view={view}
      label="Graph einer Funktion"
      className={small ? 'is-small' : undefined}
    />
  )
}
