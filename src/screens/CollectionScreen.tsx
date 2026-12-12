import { useState } from 'react'
import { OptionGroup } from '../components/OptionGroup'
import type { RoundSettings } from '../core/quiz'
import { SECTORS } from '../core/sectors'
import type { Collection, ModeId } from '../core/types'
import { MODES } from '../modes'
import { paths } from '../router'
import { QuizScreen } from './QuizScreen'

const SHORT_ROUND = 10

/** Eine Sammlung: Einstellungen wählen und eine Runde starten. */
export function CollectionScreen({ collection }: { collection: Collection }) {
  const total = collection.items.length
  const [settings, setSettings] = useState<RoundSettings>({
    questionTypeId: collection.questions[0].id,
    mode: 'choice',
    length: Math.min(SHORT_ROUND, total),
  })
  const [playing, setPlaying] = useState(false)

  const sector = SECTORS.find((s) => s.id === collection.sector)
  const lengths = total > SHORT_ROUND ? [SHORT_ROUND, total] : [total]

  return (
    <>
      <nav className="breadcrumb">
        <a href={paths.sector(collection.sector)}>← {sector?.title ?? 'Zurück'}</a>
      </nav>
      <header className="page-header">
        <h1>{collection.title}</h1>
        <p>
          {total} Einträge · Daten:{' '}
          <a href={collection.source} target="_blank" rel="noreferrer">
            {new URL(collection.source).hostname}
          </a>
        </p>
      </header>

      {playing ? (
        <QuizScreen collection={collection} settings={settings} onExit={() => setPlaying(false)} />
      ) : (
        <form
          className="card settings"
          onSubmit={(event) => {
            event.preventDefault()
            setPlaying(true)
          }}
        >
          <OptionGroup
            legend="Fragerichtung"
            name="questionType"
            options={collection.questions.map((q) => ({
              value: q.id,
              label: `${collection.fieldLabels[q.promptField]} → ${collection.fieldLabels[q.answerField]}`,
            }))}
            value={settings.questionTypeId}
            onChange={(questionTypeId) => setSettings({ ...settings, questionTypeId })}
          />
          <OptionGroup<ModeId>
            legend="Modus"
            name="mode"
            options={MODES.map((mode) => ({ value: mode.id, label: mode.title }))}
            value={settings.mode}
            onChange={(mode) => setSettings({ ...settings, mode })}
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
      )}
    </>
  )
}
