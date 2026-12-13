import { useEffect } from 'react'
import { SECTORS } from './core/sectors'
import { getCollection } from './data'
import { getGame } from './games'
import { parseRoute, paths, useHash } from './router'
import type { Route } from './router'
import { CollectionScreen } from './screens/CollectionScreen'
import { HomeScreen } from './screens/HomeScreen'
import { SectorScreen } from './screens/SectorScreen'
import { TimedGameScreen } from './screens/TimedGameScreen'
import './App.css'

function App() {
  const hash = useHash()

  // Neue Seite: wieder oben anfangen.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [hash])

  return (
    <main className="app">
      <Screen route={parseRoute(hash)} />
    </main>
  )
}

/** Wählt den Bildschirm passend zur Adresse. */
function Screen({ route }: { route: Route }) {
  if (route.name === 'home') return <HomeScreen />

  if (route.name === 'sector') {
    const sector = SECTORS.find((s) => s.id === route.sectorId)
    if (sector) return <SectorScreen sector={sector} />
  }

  if (route.name === 'collection') {
    const collection = getCollection(route.collectionId)
    if (collection) return <CollectionScreen key={collection.id} collection={collection} />
  }

  if (route.name === 'game') {
    const game = getGame(route.gameId)
    if (game) return <TimedGameScreen key={game.id} game={game} />
  }

  return (
    <div className="page-header">
      <h1>Seite nicht gefunden</h1>
      <p>
        <a href={paths.home()}>Zur Startseite</a>
      </p>
    </div>
  )
}

export default App
