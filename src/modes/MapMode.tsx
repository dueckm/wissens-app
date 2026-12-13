import { use, useEffect, useState } from 'react'
import { MAX_WRONG_CLICKS, mapOutcome, mapTitle } from '../core/quiz'
import type { AnswerResult, Question } from '../core/quiz'
import type { Collection, CollectionMap } from '../core/types'
import { ClickableMap } from '../maps/ClickableMap'
import type { ShapeState } from '../maps/ClickableMap'
import { loadMap, mapInfo } from '../maps'
import { MapCredits } from '../maps/MapCredits'
import type { ViewBox } from '../maps/zoom'

/** Eine bereits beantwortete Frage der laufenden Runde. */
export interface Answered {
  question: Question
  result: AnswerResult
}

interface Props {
  collection: Collection
  question: Question
  /** Frage über dem gesuchten Wert, z.B. «Wo liegt dieses Land?». */
  label: string
  result: AnswerResult | null
  onAnswer: (result: AnswerResult) => void
  onNext: () => void
  isLast: boolean
  /** Bisherige Antworten der Runde: Die Karte füllt sich damit. */
  answered: Answered[]
  /** Zoom-Ausschnitt; liegt ausserhalb, damit er von Frage zu Frage erhalten bleibt. */
  view: ViewBox | null
  onViewChange: (view: ViewBox | null) => void
}

function requireMap(collection: Collection): CollectionMap {
  if (!collection.map) throw new Error(`«${collection.id}» hat keine Karte`)
  return collection.map
}

/** Farbe jeder bisher abgefragten Fläche: grün, gelb oder rot. */
function historyStates(answered: Answered[]): Map<string, ShapeState> {
  return new Map(answered.map(({ question, result }) => [question.item.id, mapOutcome(result)]))
}

/** Spielmodus Karte: das gesuchte Land anklicken, bis zu drei Versuche. */
export function MapMode(props: Props) {
  const { collection, question, label, result, onAnswer, onNext, isLast, answered, view, onViewChange } = props
  const config = requireMap(collection)
  const map = use(loadMap(config.id))
  const [wrongIds, setWrongIds] = useState<string[]>([])
  const [pin, setPin] = useState<[number, number] | null>(null)

  const clickable = new Set(collection.items.map((item) => item.id))
  const nameOf = (id: string) =>
    collection.items.find((item) => item.id === id)?.fields[config.labelField] ?? id
  const outcome = result ? mapOutcome(result) : null

  // Gefunden: nach einer kurzen Pause automatisch weiter.
  useEffect(() => {
    if (!outcome || outcome === 'missed') return
    const timer = setTimeout(onNext, 900)
    return () => clearTimeout(timer)
  }, [outcome, onNext])

  function select(id: string, point: [number, number]) {
    if (result) return
    setPin(point)
    if (id === question.item.id) {
      onAnswer({
        given: wrongIds.length > 0 ? nameOf(wrongIds[0]) : question.answer,
        correct: wrongIds.length === 0,
        exact: true,
        wrongClicks: wrongIds.length,
      })
      return
    }
    const wrong = [...wrongIds, id]
    setWrongIds(wrong)
    if (wrong.length >= MAX_WRONG_CLICKS) {
      onAnswer({ given: nameOf(wrong[0]), correct: false, exact: true, wrongClicks: wrong.length })
    }
  }

  const states = historyStates(answered)
  const lastWrong = wrongIds.at(-1)
  if (lastWrong && (!result || outcome === 'missed')) states.set(lastWrong, 'wrong')
  if (outcome) states.set(question.item.id, outcome === 'missed' ? 'reveal' : outcome)

  let status = ''
  let statusClass = ''
  if (outcome === 'first') {
    status = 'Richtig!'
    statusClass = 'is-correct'
  } else if (outcome === 'retry') {
    status = `Gefunden, im ${(result?.wrongClicks ?? 0) + 1}. Versuch.`
    statusClass = 'is-retry'
  } else if (outcome === 'missed') {
    status = `Nicht gefunden. ${question.answer} blinkt.`
    statusClass = 'is-wrong'
  } else if (lastWrong) {
    const left = MAX_WRONG_CLICKS - wrongIds.length
    status = `Das ist ${nameOf(lastWrong)}. Noch ${left} ${left === 1 ? 'Versuch' : 'Versuche'}.`
    statusClass = 'is-wrong'
  }

  return (
    <div className="map-mode">
      <div className="card map-bar">
        <div className="map-question">
          <span className="question-label">{label}</span>
          <strong className="map-prompt">{question.prompt}</strong>
        </div>
        <div className={`map-status ${statusClass}`} role="status">
          {status}
        </div>
        {result && (
          <button type="button" className="button" autoFocus onClick={onNext}>
            {isLast ? 'Auswertung' : 'Weiter'}
          </button>
        )}
      </div>
      <ClickableMap
        map={map}
        clickable={clickable}
        states={states}
        pin={pin}
        onSelect={select}
        label={`${mapTitle(config)}: ${label} ${question.prompt}`}
        view={view}
        onViewChange={onViewChange}
        footer={<MapAttribution mapId={config.id} />}
      />
    </div>
  )
}

/** Die ganze Karte am Ende einer Runde, eingefärbt nach den Antworten. */
export function MapRoundOverview({ collection, answered }: { collection: Collection; answered: Answered[] }) {
  const config = requireMap(collection)
  const map = use(loadMap(config.id))
  const [view, setView] = useState<ViewBox | null>(null)
  return (
    <div className="map-overview">
      <ClickableMap
        map={map}
        clickable={new Set(collection.items.map((item) => item.id))}
        states={historyStates(answered)}
        label={`${mapTitle(config)} mit den Ergebnissen der Runde`}
        view={view}
        onViewChange={setView}
        footer={
          <p className="map-legend">
            <span className="legend is-first">beim ersten Klick</span>
            <span className="legend is-retry">mit weiteren Versuchen</span>
            <span className="legend is-missed">nicht gefunden</span>
          </p>
        }
      />
    </div>
  )
}

function MapAttribution({ mapId }: { mapId: string }) {
  const hasCredits = mapInfo(mapId).credits.length > 0
  return (
    <p className="map-attribution">
      Zoomen mit Mausrad, zwei Fingern oder + / −, verschieben durch Ziehen.
      {hasCredits && (
        <>
          {' '}
          Karte: <MapCredits mapId={mapId} />
        </>
      )}
    </p>
  )
}
