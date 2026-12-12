import { useEffect } from 'react'
import type { AnswerResult, Question } from '../core/quiz'

interface Props {
  question: Question
  /** Ergebnis, sobald die Frage beantwortet ist, sonst null. */
  result: AnswerResult | null
  onAnswer: (result: AnswerResult) => void
}

/** Spielmodus Multiple Choice: eine von vier Antworten wählen (Maus oder Tasten 1–4). */
export function MultipleChoice({ question, result, onAnswer }: Props) {
  function choose(choice: string) {
    onAnswer({ given: choice, correct: choice === question.answer, exact: true })
  }

  // Tasten 1–4 wählen eine Antwort, solange die Frage offen ist.
  useEffect(() => {
    if (result) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const choice = question.choices[Number(event.key) - 1]
      if (choice === undefined) return
      event.preventDefault()
      onAnswer({ given: choice, correct: choice === question.answer, exact: true })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [question, result, onAnswer])

  return (
    <ol className="choices">
      {question.choices.map((choice, index) => {
        let state = ''
        if (result && choice === question.answer) state = 'is-correct'
        else if (result && choice === result.given) state = 'is-wrong'
        return (
          <li key={choice}>
            <button
              type="button"
              className={`choice ${state}`}
              disabled={result !== null}
              onClick={() => choose(choice)}
            >
              <kbd aria-hidden="true">{index + 1}</kbd>
              {choice}
            </button>
          </li>
        )
      })}
    </ol>
  )
}
