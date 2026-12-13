import { useState } from 'react'
import { OptionGroup } from '../components/OptionGroup'
import { loadBoard } from '../core/leaderboard'
import type { RankedEntry } from '../core/leaderboard'
import { boardId, formatPoints, formatScore, settingsLabel } from '../core/timed'
import type { AnyTimedGame, GameSettings, RoundScore } from '../core/timed'

/** Eine Antwort in einer Runde auf Zeit. */
export interface TimedAnswer {
  task: unknown
  given: string
  correct: boolean
}

/** Ergebnis einer fertigen Runde. */
export interface RoundResult {
  settings: GameSettings
  score: RoundScore
  /** Zeitpunkt, zugleich ID des Versuchs in der Rangliste. */
  date: number
  answers: TimedAnswer[]
}

const TOP = 10
const DATE_FORMAT = new Intl.DateTimeFormat('de-CH', { dateStyle: 'short', timeStyle: 'short' })

function percent(accuracy: number): string {
  return `${Math.round(accuracy * 100)} %`
}

interface Props {
  game: AnyTimedGame
  /** Liste, die zuerst gezeigt wird (nach einer Runde: die der Runde). */
  initialSettings: GameSettings
  /** Die eben gespielte Runde, sonst null (Rangliste nur ansehen). */
  round: RoundResult | null
  /** Runde starten mit den Einstellungen der gezeigten Rangliste bzw. der eben gespielten Runde. */
  onRestart: (settings: GameSettings) => void
  onBack: () => void
}

/** Ergebnis der Runde und Rangliste aller Versuche (umschaltbar zwischen den Einstellungen). */
export function LeaderboardScreen({ game, initialSettings, round, onRestart, onBack }: Props) {
  const [settings, setSettings] = useState(initialSettings)
  const entries = loadBoard(boardId(game, settings))
  const isRoundBoard = round !== null && boardId(game, round.settings) === boardId(game, settings)
  const own = isRoundBoard ? entries.find((entry) => entry.date === round.date) : undefined
  const shown = entries.slice(0, TOP)
  const ownBelow = own && own.rank > TOP ? own : undefined
  const mistakes = round ? round.answers.filter((answer) => !answer.correct) : []
  const Prompt = game.Prompt

  return (
    <section className="card summary leaderboard">
      {round && (
        <>
          <h2>Zeit um!</h2>
          <p className="summary-score">{formatPoints(round.score.score)}</p>
          <p>
            {round.score.correct} richtig · {round.score.wrong} falsch · Treffsicherheit {percent(round.score.accuracy)}
            {own && (
              <>
                {' '}
                · <strong>{own.rank === 1 && entries.length > 1 ? 'Neuer Bestwert!' : `Platz ${own.rank} von ${entries.length}`}</strong>
              </>
            )}
          </p>
        </>
      )}

      <h3>Rangliste</h3>
      {game.settings.map((setting) => (
        <OptionGroup
          key={setting.id}
          legend={setting.legend}
          name={`board-${setting.id}`}
          options={setting.options}
          value={settings[setting.id]}
          onChange={(value) => setSettings({ ...settings, [setting.id]: value })}
        />
      ))}

      {entries.length === 0 ? (
        <p className="muted">Noch keine Versuche für «{settingsLabel(game, settings)}».</p>
      ) : (
        <table className="board-table">
          <thead>
            <tr>
              <th scope="col">Platz</th>
              <th scope="col">Punkte</th>
              <th scope="col">
                <span className="board-wide">Richtig</span>
                <span className="board-narrow" aria-hidden="true">✓</span>
              </th>
              <th scope="col">
                <span className="board-wide">Falsch</span>
                <span className="board-narrow" aria-hidden="true">✗</span>
              </th>
              <th scope="col">
                <span className="board-wide">Treffsicherheit</span>
                <span className="board-narrow" aria-hidden="true">%</span>
              </th>
              <th scope="col">Datum</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((entry) => (
              <BoardRow key={entry.date} entry={entry} own={entry === own} />
            ))}
            {ownBelow && (
              <>
                <tr className="board-gap" aria-hidden="true">
                  <td colSpan={6}>…</td>
                </tr>
                <BoardRow entry={ownBelow} own />
              </>
            )}
          </tbody>
        </table>
      )}

      {mistakes.length > 0 && (
        <>
          <h3>Das schauen wir nochmals an</h3>
          <ul className="timed-mistakes">
            {mistakes.map((mistake, i) => (
              <li key={i}>
                <Prompt task={mistake.task} settings={round!.settings} small />
                <span>
                  <strong>{game.solution(mistake.task)}</strong> <span className="muted">(du: {mistake.given})</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="actions">
        <button type="button" className="button" autoFocus={round !== null} onClick={() => onRestart(round ? round.settings : settings)}>
          {round ? 'Nochmal' : 'Runde starten'}
        </button>
        <button type="button" className="button button-secondary" onClick={onBack}>
          Einstellungen
        </button>
      </div>
    </section>
  )
}

function BoardRow({ entry, own }: { entry: RankedEntry; own: boolean }) {
  return (
    <tr className={own ? 'is-own' : undefined}>
      <td>{entry.rank}.</td>
      <td>
        <strong>{formatScore(entry.score)}</strong>
      </td>
      <td>{entry.correct}</td>
      <td>{entry.wrong}</td>
      <td>{percent(entry.accuracy)}</td>
      <td className="muted">{DATE_FORMAT.format(entry.date)}</td>
    </tr>
  )
}
