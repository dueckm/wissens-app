import { SECTORS } from '../core/sectors'
import { collectionsBySector } from '../data'
import { gamesBySector } from '../games'
import { paths } from '../router'

/** «2 Sammlungen · 1 Spiel» bzw. «Kommt bald». */
function contentLabel(collections: number, games: number): string {
  const parts: string[] = []
  if (collections > 0) parts.push(collections === 1 ? '1 Sammlung' : `${collections} Sammlungen`)
  if (games > 0) parts.push(games === 1 ? '1 Spiel' : `${games} Spiele`)
  return parts.length === 0 ? 'Kommt bald' : parts.join(' · ')
}

/** Startseite: alle Sektoren. Sektoren mit Inhalt sind anklickbar, die anderen «Kommt bald». */
export function HomeScreen() {
  return (
    <>
      <header className="page-header">
        <h1>Wissens-App</h1>
        <p>Wähle einen Bereich zum Üben.</p>
      </header>

      <ul className="sector-grid">
        {SECTORS.map((sector) => {
          const collections = collectionsBySector(sector.id).length
          const games = gamesBySector(sector.id).length
          const ready = collections + games > 0
          const content = (
            <>
              <span className="sector-icon" aria-hidden="true">
                {sector.icon}
              </span>
              <h2>{sector.title}</h2>
              <p>{sector.description}</p>
              <span className={ready ? 'badge is-ready' : 'badge'}>{contentLabel(collections, games)}</span>
            </>
          )
          return (
            <li key={sector.id}>
              {ready ? (
                <a className="card sector-card is-link" href={paths.sector(sector.id)}>
                  {content}
                </a>
              ) : (
                <div className="card sector-card is-soon">{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </>
  )
}
