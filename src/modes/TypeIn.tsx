import { useState } from 'react'
import { checkTypedAnswer } from '../core/answer'
import type { AnswerResult, Question } from '../core/quiz'

interface Props {
  question: Question
  /** Ergebnis, sobald die Frage beantwortet ist, sonst null. */
  result: AnswerResult | null
  onAnswer: (result: AnswerResult) => void
}

/** Spielmodus Eintippen: Antwort selbst schreiben, Prüfung ist tolerant (siehe core/answer.ts). */
export function TypeIn({ question, result, onAnswer }: Props) {
  const [value, setValue] = useState('')
  const empty = value.trim() === ''

  let state = ''
  if (result) state = result.correct ? 'is-correct' : 'is-wrong'

  return (
    <form
      className="type-in"
      onSubmit={(event) => {
        event.preventDefault()
        if (result || empty) return
        onAnswer(checkTypedAnswer(value, question.answer))
      }}
    >
      <input
        className={`type-in-field ${state}`}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        readOnly={result !== null}
        aria-label="Deine Antwort"
        placeholder="Antwort eintippen"
        autoFocus
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
      />
      {!result && (
        <button type="submit" className="button" disabled={empty}>
          Prüfen
        </button>
      )}
    </form>
  )
}
