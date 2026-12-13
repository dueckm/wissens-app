import type { GameSettings } from '../../core/timed'
import { Staff } from './Staff'
import { levelReach } from './tasks'
import type { NoteTask } from './tasks'
import type { LevelId } from './types'

/** Notenbild einer Aufgabe; Höhe passend zum Level, damit die Linien beim Wechsel der Note stillstehen. */
export function NotePrompt({ task, settings, small }: { task: NoteTask; settings: GameSettings; small?: boolean }) {
  return (
    <Staff
      clef={task.clef}
      keySignature={task.keySignature}
      note={task.note}
      reach={levelReach(settings.level as LevelId)}
      className={small ? 'is-small' : undefined}
    />
  )
}
