// Gemeinsame Hilfsfunktionen für Import-Skripte, die Wikidata abfragen.

const ENDPOINT = 'https://query.wikidata.org/sparql'
// Wikidata verlangt einen aussagekräftigen User-Agent. Bewusst ohne persönliche Daten.
export const USER_AGENT = 'wissens-app-import/0.1 (Lern-App, Import-Skript)'

/** Eine Ergebniszeile: Variable → Wert. */
export interface Binding {
  [variable: string]: { value: string } | undefined
}

/** Schickt eine SPARQL-Abfrage an Wikidata und liefert die Ergebniszeilen. */
export async function fetchBindings(query: string): Promise<Binding[]> {
  const url = `${ENDPOINT}?query=${encodeURIComponent(query)}`
  const response = await fetch(url, {
    headers: { Accept: 'application/sparql-results+json', 'User-Agent': USER_AGENT },
  })
  if (!response.ok) {
    throw new Error(`Wikidata antwortet mit ${response.status} ${response.statusText}`)
  }
  const json = (await response.json()) as { results: { bindings: Binding[] } }
  return json.results.bindings
}

/** Link, der die Abfrage im Wikidata Query Service öffnet (für das Feld `source`). */
export function queryLink(query: string): string {
  return `https://query.wikidata.org/#${encodeURIComponent(query)}`
}

/** «http://www.wikidata.org/entity/Q39» → «Q39» */
export function qidOf(uri: string): string {
  return uri.slice(uri.lastIndexOf('/') + 1)
}

/** Schweizer Schreibweise: ss statt ß. */
export function swiss(text: string): string {
  return text.replaceAll('ß', 'ss')
}

/** Text als TypeScript-String in einfachen Anführungszeichen. */
export function literal(text: string): string {
  return `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`
}

/**
 * Trennzeichen bei mehreren gleichrangigen Antworten (z.B. zwei Hauptorten). Beim Eintippen zählt jede
 * einzeln, siehe src/core/answer.ts.
 */
export const ALTERNATIVE_SEPARATOR = ' / '

/** Gleichrangige Werte alphabetisch und mit « / » verbunden, z.B. «La Paz / Sucre». */
export function joinAlternatives(values: string[]): string {
  return [...values].sort((a, b) => a.localeCompare(b, 'de')).join(ALTERNATIVE_SEPARATOR)
}

export function groupBy<T>(list: T[], key: (entry: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>()
  for (const entry of list) {
    const k = key(entry)
    groups.set(k, [...(groups.get(k) ?? []), entry])
  }
  return groups
}

/** Meldet gesammelte Fehler und setzt den Exit-Code. Gibt true zurück, wenn es keine Fehler gab. */
export function reportErrors(errors: string[]): boolean {
  if (errors.length === 0) return true
  console.error('\nFEHLER, es wurde nichts geschrieben:')
  for (const error of errors) console.error(`  ${error}`)
  process.exitCode = 1
  return false
}
