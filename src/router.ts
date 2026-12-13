// Minimales Hash-Routing: die Seite steht hinter dem # in der Adresse, z.B. #/geografie.
// So funktionieren Links und die Zurück-Taste im Browser, ohne Server und ohne Zusatzpaket.

import { useSyncExternalStore } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'sector'; sectorId: string }
  | { name: 'collection'; collectionId: string }
  | { name: 'game'; gameId: string }
  | { name: 'notFound' }

/** Adressen für Links, z.B. <a href={paths.sector('geografie')}>. */
export const paths = {
  home: () => '#/',
  sector: (sectorId: string) => `#/${sectorId}`,
  collection: (collectionId: string) => `#/sammlung/${collectionId}`,
  game: (gameId: string) => `#/spiel/${gameId}`,
}

export function parseRoute(hash: string): Route {
  let parts: string[]
  try {
    parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)
  } catch {
    return { name: 'notFound' }
  }
  if (parts.length === 0) return { name: 'home' }
  if (parts.length === 1) return { name: 'sector', sectorId: parts[0] }
  if (parts.length === 2 && parts[0] === 'sammlung') return { name: 'collection', collectionId: parts[1] }
  if (parts.length === 2 && parts[0] === 'spiel') return { name: 'game', gameId: parts[1] }
  return { name: 'notFound' }
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** Aktueller Teil hinter dem #; die Komponente zeichnet neu, wenn er sich ändert. */
export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash)
}
