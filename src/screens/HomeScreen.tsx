import { SECTORS } from '../core/sectors'
import { collectionsBySector } from '../data'
import { paths } from '../router'

/** Startseite: alle Sektoren. Sektoren mit Sammlungen sind anklickbar, die anderen «Kommt bald». */
export function HomeScreen() {
  return (
    <>
      <header className="page-header">
        <h1>Wissens-App</h1>
        <p>Wähle einen Bereich zum Üben.</p>
      </header>

      <ul className="sector-grid">
        {SECTORS.map((sector) => {
          const count = collectionsBySector(sector.id).length
          const content = (
            <>
              <span className="sector-icon" aria-hidden="true">
                {sector.icon}
              </span>
              <h2>{sector.title}</h2>
              <p>{sector.description}</p>
              <span className={count > 0 ? 'badge is-ready' : 'badge'}>
                {count === 0 ? 'Kommt bald' : count === 1 ? '1 Sammlung' : `${count} Sammlungen`}
              </span>
            </>
          )
          return (
            <li key={sector.id}>
              {count > 0 ? (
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
