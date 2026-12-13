import type { Sector } from '../core/types'
import { collectionsBySector } from '../data'
import { gamesBySector } from '../games'
import { paths } from '../router'

/** Ein Sektor, z.B. Geografie, mit der Liste seiner Sammlungen und Spiele auf Zeit. */
export function SectorScreen({ sector }: { sector: Sector }) {
  const collections = collectionsBySector(sector.id)
  const games = gamesBySector(sector.id)

  return (
    <>
      <nav className="breadcrumb">
        <a href={paths.home()}>← Alle Bereiche</a>
      </nav>
      <header className="page-header">
        <h1>
          <span aria-hidden="true">{sector.icon}</span> {sector.title}
        </h1>
        <p>{sector.description}</p>
      </header>

      {collections.length + games.length === 0 ? (
        <p className="muted">Hier gibt es noch keine Sammlungen. Kommt bald!</p>
      ) : (
        <ul className="collection-list">
          {collections.map((collection) => (
            <li key={collection.id}>
              <a className="card collection-card is-link" href={paths.collection(collection.id)}>
                <h2>{collection.title}</h2>
                <p>{collection.items.length} Einträge</p>
              </a>
            </li>
          ))}
          {games.map((game) => (
            <li key={game.id}>
              <a className="card collection-card is-link" href={paths.game(game.id)}>
                <h2>{game.title}</h2>
                <p>{game.description}</p>
                <p>⏱ {game.seconds} Sekunden · Rangliste</p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
