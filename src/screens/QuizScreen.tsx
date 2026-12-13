import { Suspense, useCallback, useState } from 'react'
import { buildRound, resolveQuestion } from '../core/quiz'
import type { AnswerResult, MapTarget, Question, RoundSettings } from '../core/quiz'
import type { Collection } from '../core/types'
import type { ViewBox } from '../maps/zoom'
import { MapMode, MapRoundOverview } from '../modes/MapMode'
import { MultipleChoice } from '../modes/MultipleChoice'
import { TypeIn } from '../modes/TypeIn'

interface Props {
  collection: Collection
  settings: RoundSettings
  /** Zurück zu den Einstellungen. */
  onExit: () => void
}

/** Spielt eine Runde: Frage für Frage, mit Rückmeldung, am Ende eine Auswertung. */
export function QuizScreen({ collection, settings, onExit }: Props) {
  const { label, target = 'area' } = resolveQuestion(collection, settings)
  const [questions, setQuestions] = useState(() => buildRound(collection, settings))
  const [results, setResults] = useState<AnswerResult[]>([])
  const [index, setIndex] = useState(0)
  const next = useCallback(() => setIndex((i) => i + 1), [])
  // Zoom der Karte: bleibt die ganze Runde gleich, damit man nicht bei jeder Frage neu zoomen muss.
  const [mapView, setMapView] = useState<ViewBox | null>(null)

  function restart() {
    setQuestions(buildRound(collection, settings))
    setResults([])
    setIndex(0)
  }

  const answered = results.map((result, i) => ({ question: questions[i], result }))

  if (index >= questions.length) {
    return (
      <Summary
        collection={collection}
        showMap={settings.mode === 'map'}
        mapTarget={target}
        answered={answered}
        onRestart={restart}
        onExit={onExit}
      />
    )
  }

  const question = questions[index]
  const result = results[index] ?? null
  const isLast = index === questions.length - 1

  // Nur die erste Antwort pro Frage zählt.
  function answer(newResult: AnswerResult) {
    setResults((previous) => (previous.length === index ? [...previous, newResult] : previous))
  }

  const top = (
    <>
      <div className="quiz-top">
        <span>
          Frage {index + 1} von {questions.length}
        </span>
        <button type="button" className="link-button" onClick={onExit}>
          Abbrechen
        </button>
      </div>
      <div className="progress" aria-hidden="true">
        <div className="progress-bar" style={{ width: `${((index + (result ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>
    </>
  )

  if (settings.mode === 'map') {
    return (
      <section className="quiz is-map">
        {top}
        <Suspense fallback={<p className="muted">Wird geladen …</p>}>
          <MapMode
            key={index}
            collection={collection}
            question={question}
            label={label}
            target={target}
            result={result}
            onAnswer={answer}
            onNext={next}
            isLast={isLast}
            answered={answered.slice(0, index)}
            view={mapView}
            onViewChange={setMapView}
          />
        </Suspense>
      </section>
    )
  }

  return (
    <section className="quiz">
      {top}
      <div className="card question-card">
        <p className="question-label">{label}</p>
        <p className="question-prompt">{question.prompt}</p>
      </div>

      {settings.mode === 'choice' ? (
        <MultipleChoice key={index} question={question} result={result} onAnswer={answer} />
      ) : (
        <TypeIn key={index} question={question} result={result} onAnswer={answer} />
      )}

      {result && (
        <div className={`feedback ${result.correct ? 'is-correct' : 'is-wrong'}`} role="status">
          <p>
            {result.correct ? (
              result.exact ? (
                'Richtig!'
              ) : (
                <>
                  Richtig! Genaue Schreibweise: <strong>{question.answer}</strong>
                </>
              )
            ) : (
              <>
                Falsch. Richtig ist: <strong>{question.answer}</strong>
              </>
            )}
          </p>
          <button type="button" className="button" autoFocus onClick={next}>
            {isLast ? 'Auswertung' : 'Weiter'}
          </button>
        </div>
      )}
    </section>
  )
}

interface SummaryProps {
  collection: Collection
  showMap: boolean
  mapTarget: MapTarget
  answered: { question: Question; result: AnswerResult }[]
  onRestart: () => void
  onExit: () => void
}

/** Auswertung am Ende der Runde, mit allen Fehlern zum Nachlesen. */
function Summary({ collection, showMap, mapTarget, answered, onRestart, onExit }: SummaryProps) {
  const correct = answered.filter(({ result }) => result.correct).length
  const mistakes = answered.filter(({ result }) => !result.correct)

  return (
    <section className={showMap ? 'card summary is-map' : 'card summary'}>
      <h2>Runde fertig</h2>
      <p className="summary-score">
        {correct} von {answered.length} richtig
      </p>

      {showMap && (
        <Suspense fallback={null}>
          <MapRoundOverview collection={collection} answered={answered} target={mapTarget} />
        </Suspense>
      )}

      {mistakes.length === 0 ? (
        <p>Alles richtig, stark!</p>
      ) : (
        <>
          <h3>Das schauen wir nochmals an</h3>
          <ul className="mistakes">
            {mistakes.map(({ question, result }) => (
              <li key={question.item.id}>
                {question.prompt}
                {question.prompt !== question.answer && (
                  <>
                    {' '}
                    → <strong>{question.answer}</strong>
                  </>
                )}{' '}
                <span className="muted">(deine Antwort: {result.given})</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="actions">
        <button type="button" className="button" autoFocus onClick={onRestart}>
          Nochmal
        </button>
        <button type="button" className="button button-secondary" onClick={onExit}>
          Einstellungen ändern
        </button>
      </div>
    </section>
  )
}
