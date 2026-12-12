import { useState } from 'react'
import { OptionGroup } from '../components/OptionGroup'
import { questionChoices } from '../core/quiz'
import type { RoundSettings } from '../core/quiz'
import { SECTORS } from '../core/sectors'
import type { Collection, ModeId } from '../core/types'
import { mapInfo } from '../maps'
import { modesFor } from '../modes'
import { paths } from '../router'
import { QuizScreen } from './QuizScreen'

const SHORT_ROUND = 10

/** Eine Sammlung: Einstellungen wählen und eine Runde starten. */
export function CollectionScreen({ collection }: { collection: Collection }) {
  const total = collection.items.length
  const modes = modesFor(collection)
  const [settings, setSettings] = useState<RoundSettings>(() => ({
    mode: modes[0].id,
    questionTypeId: questionChoices(collection, modes[0].id)[0].id,
    length: Math.min(SHORT_ROUND, total),
  }))
  const [playing, setPlaying] = useState(false)

  const sector = SECTORS.find((s) => s.id === collection.sector)
  const lengths = total > SHORT_ROUND ? [SHORT_ROUND, total] : [total]
  const directions = questionChoices(collection, settings.mode)
  const map = collection.map ? mapInfo(collection.map.id) : null

  function changeMode(mode: ModeId) {
    const choices = questionChoices(collection, mode)
    // Gleiche Fragerichtung behalten, falls es sie im neuen Modus gibt, sonst die erste nehmen.
    const keep = choices.some((choice) => choice.id === settings.questionTypeId)
    setSettings({ ...settings, mode, questionTypeId: keep ? settings.questionTypeId : choices[0].id })
  }

  const back = <a href={paths.sector(collection.sector)}>← {sector?.title ?? 'Zurück'}</a>

  // Während einer Runde nur ein schmaler Kopf, damit Frage und Karte auf den Bildschirm passen.
  if (playing) {
    return (
      <>
        <nav className="breadcrumb">
          {back} · <span className="muted">{collection.title}</span>
        </nav>
        <QuizScreen collection={collection} settings={settings} onExit={() => setPlaying(false)} />
      </>
    )
  }

  return (
    <>
      <nav className="breadcrumb">{back}</nav>
      <header className="page-header">
        <h1>{collection.title}</h1>
        <p>
          {total} Einträge · Daten:{' '}
          <a href={collection.source} target="_blank" rel="noreferrer">
            {new URL(collection.source).hostname}
          </a>
          {map && (
            <>
              {' '}
              · Karte:{' '}
              <a href={map.url} target="_blank" rel="noreferrer">
                {map.attribution}
              </a>
            </>
          )}
        </p>
      </header>

      <form
        className="card settings"
        onSubmit={(event) => {
          event.preventDefault()
          setPlaying(true)
        }}
      >
        <OptionGroup<ModeId>
          legend="Modus"
          name="mode"
          options={modes.map((mode) => ({ value: mode.id, label: mode.title }))}
          value={settings.mode}
          onChange={changeMode}
        />
        <OptionGroup
          legend="Fragerichtung"
          name="questionType"
          options={directions.map((direction) => ({ value: direction.id, label: direction.title }))}
          value={settings.questionTypeId}
          onChange={(questionTypeId) => setSettings({ ...settings, questionTypeId })}
        />
        <OptionGroup
          legend="Länge"
          name="length"
          options={lengths.map((n) => ({
            value: String(n),
            label: n === total ? `Alle ${n}` : `${n} Fragen`,
          }))}
          value={String(settings.length)}
          onChange={(length) => setSettings({ ...settings, length: Number(length) })}
        />
        <button type="submit" className="button button-large">
          Runde starten
        </button>
      </form>
    </>
  )
}
