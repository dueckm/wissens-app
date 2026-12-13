import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { OptionGroup } from '../components/OptionGroup'
import { addToBoard, loadBoard } from '../core/leaderboard'
import { SECTORS } from '../core/sectors'
import { boardId, defaultSettings, formatPoints, scoreRound } from '../core/timed'
import type { AnyTimedGame, GameSettings } from '../core/timed'
import { paths } from '../router'
import { LeaderboardScreen } from './LeaderboardScreen'
import type { RoundResult, TimedAnswer } from './LeaderboardScreen'

/** So lange bleibt nach einem Fehler die Lösung stehen (die Zeit läuft weiter). */
const WRONG_PAUSE_MS = 800
const COUNTDOWN_FROM = 3

type Phase = 'setup' | 'countdown' | 'play' | 'result' | 'board'

/** Ein Spiel auf Zeit: Einstellungen → 3-2-1 → Runde → Ergebnis mit Rangliste. */
export function TimedGameScreen({ game }: { game: AnyTimedGame }) {
  const [settings, setSettings] = useState<GameSettings>(() => defaultSettings(game))
  const [phase, setPhase] = useState<Phase>('setup')
  const [result, setResult] = useState<RoundResult | null>(null)

  const sector = SECTORS.find((s) => s.id === game.sector)
  const back = <a href={paths.sector(game.sector)}>← {sector?.title ?? 'Zurück'}</a>

  const finish = useCallback(
    (answers: TimedAnswer[]) => {
      const correct = answers.filter((answer) => answer.correct).length
      const score = scoreRound(correct, answers.length - correct, game.penalty)
      const date = Date.now()
      addToBoard(boardId(game, settings), score, date)
      setResult({ settings, score, date, answers })
      setPhase('result')
    },
    [game, settings],
  )

  if (phase === 'countdown' || phase === 'play') {
    return (
      <>
        <nav className="breadcrumb">
          {back} · <span className="muted">{game.title}</span>
        </nav>
        {phase === 'countdown' ? (
          <Countdown onDone={() => setPhase('play')} onExit={() => setPhase('setup')} />
        ) : (
          <TimedRound game={game} settings={settings} onFinish={finish} onExit={() => setPhase('setup')} />
        )}
      </>
    )
  }

  if (phase === 'result' || phase === 'board') {
    return (
      <>
        <nav className="breadcrumb">
          {back} · <span className="muted">{game.title}</span>
        </nav>
        <LeaderboardScreen
          game={game}
          initialSettings={phase === 'result' && result ? result.settings : settings}
          round={phase === 'result' ? result : null}
          onRestart={(chosen) => {
            setSettings(chosen)
            setPhase('countdown')
          }}
          onBack={() => setPhase('setup')}
        />
      </>
    )
  }

  const best = loadBoard(boardId(game, settings))

  return (
    <>
      <nav className="breadcrumb">{back}</nav>
      <header className="page-header">
        <h1>{game.title}</h1>
        <p>
          {game.seconds} Sekunden · richtig +1, falsch −{game.penalty}
          {game.credits.length > 0 && ' · '}
          {game.credits.map((credit, i) => (
            <span key={credit.url}>
              {i > 0 && ', '}
              <a href={credit.url} target="_blank" rel="noreferrer">
                {credit.label}
              </a>
            </span>
          ))}
        </p>
      </header>

      <form
        className="card settings"
        onSubmit={(event) => {
          event.preventDefault()
          setPhase('countdown')
        }}
      >
        {game.settings.map((setting) => (
          <OptionGroup
            key={setting.id}
            legend={setting.legend}
            name={setting.id}
            options={setting.options}
            value={settings[setting.id]}
            onChange={(value) => setSettings({ ...settings, [setting.id]: value })}
          />
        ))}
        <p className="muted">{game.describe(settings)}</p>
        <p>
          {best.length === 0 ? (
            <span className="muted">Noch keine Versuche mit diesen Einstellungen.</span>
          ) : (
            <>
              Bestwert: <strong>{formatPoints(best[0].score)}</strong>{' '}
              <span className="muted">({best.length === 1 ? '1 Versuch' : `${best.length} Versuche`})</span>
            </>
          )}
        </p>
        <div className="actions">
          <button type="submit" className="button button-large">
            Runde starten
          </button>
          <button type="button" className="button button-secondary" onClick={() => setPhase('board')}>
            Rangliste
          </button>
        </div>
      </form>
    </>
  )
}

/** 3, 2, 1 – dann geht die Runde los. */
function Countdown({ onDone, onExit }: { onDone: () => void; onExit: () => void }) {
  const [count, setCount] = useState(COUNTDOWN_FROM)

  useEffect(() => {
    const timer = setTimeout(() => (count > 1 ? setCount(count - 1) : onDone()), 1000)
    return () => clearTimeout(timer)
  }, [count, onDone])

  return (
    <section className="timed">
      <div className="quiz-top">
        <span>Bereit?</span>
        <button type="button" className="link-button" onClick={onExit}>
          Abbrechen
        </button>
      </div>
      <p className="countdown" aria-live="polite">
        {count}
      </p>
    </section>
  )
}

interface RoundProps {
  game: AnyTimedGame
  settings: GameSettings
  onFinish: (answers: TimedAnswer[]) => void
  onExit: () => void
}

/** Die eigentliche Runde: Aufgabe zeigen, Knopf drücken, nächste Aufgabe, bis die Zeit um ist. */
function TimedRound({ game, settings, onFinish, onExit }: RoundProps) {
  const [start] = useState(() => performance.now())
  const [now, setNow] = useState(start)
  const [task, setTask] = useState(() => game.newTask(settings, null))
  const [answers, setAnswers] = useState<TimedAnswer[]>([])
  /** Nach einem Fehler: falsche Antwort, bis die nächste Aufgabe kommt. */
  const [wrong, setWrong] = useState<string | null>(null)
  const pauseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const total = game.seconds * 1000
  const remaining = Math.max(0, total - (now - start))
  const over = remaining <= 0
  // Nur einmal pro Runde berechnen: Die Uhr zeichnet zehnmal pro Sekunde neu.
  const rows = useMemo(() => game.answerRows(settings), [game, settings])
  const columns = Math.max(...rows.map((row) => row.length))

  // Uhr: zehnmal pro Sekunde neu zeichnen.
  useEffect(() => {
    const timer = setInterval(() => setNow(performance.now()), 100)
    return () => {
      clearInterval(timer)
      clearTimeout(pauseTimer.current)
    }
  }, [])

  useEffect(() => {
    if (over) onFinish(answers)
  }, [over, answers, onFinish])

  const answer = useCallback(
    (value: string) => {
      if (wrong !== null || over) return
      const correct = game.isCorrect(task, value)
      setAnswers((previous) => [...previous, { task, given: value, correct }])
      if (correct) {
        setTask(game.newTask(settings, task))
        return
      }
      setWrong(value)
      pauseTimer.current = setTimeout(() => {
        setWrong(null)
        setTask(game.newTask(settings, task))
      }, WRONG_PAUSE_MS)
    },
    [game, settings, task, wrong, over],
  )

  // Tastatur: Jeder Knopf kann Tasten haben (z.B. 1 für c). Gedrückt halten zählt nur einmal.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return
      const button = rows.flat().find((b) => b.keys?.includes(event.code))
      if (!button) return
      event.preventDefault()
      answer(button.value)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [rows, answer])

  const correctCount = answers.filter((a) => a.correct).length
  const score = scoreRound(correctCount, answers.length - correctCount, game.penalty).score
  const last = answers.at(-1)
  const solution = game.solution(task)
  const explanation = wrong !== null ? game.explain?.(task) : null
  const Prompt = game.Prompt

  return (
    <section className="timed">
      <div className="quiz-top">
        <span className="timed-clock">⏱ {Math.ceil(remaining / 1000)} s</span>
        <span className="timed-score">{formatPoints(score)}</span>
        <button type="button" className="link-button" onClick={onExit}>
          Abbrechen
        </button>
      </div>
      <div className="progress" aria-hidden="true">
        <div className="progress-bar timed-bar" style={{ width: `${(remaining / total) * 100}%` }} />
      </div>

      {/* Neuer React-key pro Antwort: Der Rahmen blinkt kurz grün bzw. bleibt rot, solange die Lösung steht. */}
      <div
        key={answers.length}
        className={`card timed-prompt${wrong !== null ? ' is-wrong' : last?.correct ? ' is-correct' : ''}`}
      >
        <Prompt task={task} settings={settings} />
      </div>

      <p className={`timed-status${wrong !== null ? ' is-wrong' : ''}`} role="status">
        {wrong !== null ? (
          <>
            Richtig: <strong>{solution}</strong>
            {explanation && <> · {explanation}</>}
          </>
        ) : (
          ' '
        )}
      </p>

      {/* So viele Spalten wie die längste Reihe: Alle Knöpfe sind gleich breit. */}
      <div className="answer-rows" style={{ '--answer-columns': columns } as CSSProperties}>
        {rows.map((row, i) => (
          <div key={i} className="answer-row">
            {row.map((button) => {
              let state = ''
              if (wrong !== null && button.value === solution) state = ' is-correct'
              else if (wrong !== null && button.value === wrong) state = ' is-wrong'
              return (
                <button
                  key={button.value}
                  type="button"
                  className={`answer-key${state}`}
                  disabled={wrong !== null || over}
                  onClick={() => answer(button.value)}
                >
                  {button.label}
                  {button.keyLabel && <kbd aria-hidden="true">{button.keyLabel}</kbd>}
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
