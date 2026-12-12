// Import-Skript: erzeugt src/data/geografie/hauptstaedte-europa.ts aus Wikidata.
//
// Ausführen:  npm run import:hauptstaedte-europa
//
// Die Fakten (Ländernamen, Hauptstädte, ISO-Codes) kommen ausschliesslich aus Wikidata.
// Hier im Skript stehen nur Regeln und bewusste Entscheidungen, keine Fakten.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const ENDPOINT = 'https://query.wikidata.org/sparql'
// Wikidata verlangt einen aussagekräftigen User-Agent. Bewusst ohne persönliche Daten.
const USER_AGENT = 'wissens-app-import/0.1 (Lern-App, Import-Skript)'
const OUTPUT = join(import.meta.dirname, '..', 'src', 'data', 'geografie', 'hauptstaedte-europa.ts')

// Alle Einträge mit Kontinent Europa (P30 = Q46) und ISO-3166-1-Alpha-2-Code (P297), die nicht
// aufgelöst sind (kein P576). ?isCountry sagt, ob der Eintrag ein «Land» (Q6256) oder ein «souveräner
// Staat» (Q3624078) ist. Nur diese kommen in die Sammlung, die anderen (z.B. Färöer, Gibraltar)
// listet das Skript als ausgeschlossen auf.
const QUERY = `# Wissens-App: Hauptstädte Europas
SELECT ?country ?iso ?countryLabel ?isCountry ?capital ?capitalLabel WHERE {
  ?country wdt:P30 wd:Q46;
           wdt:P297 ?iso.
  FILTER NOT EXISTS { ?country wdt:P576 ?dissolved. }
  BIND(EXISTS {
    ?country wdt:P31 ?type.
    FILTER(?type IN (wd:Q6256, wd:Q3624078))
  } AS ?isCountry)
  OPTIONAL { ?country rdfs:label ?countryLabel. FILTER(LANG(?countryLabel) = "de") }
  OPTIONAL {
    ?country wdt:P36 ?capital.
    OPTIONAL { ?capital rdfs:label ?capitalLabel. FILTER(LANG(?capitalLabel) = "de") }
  }
}
ORDER BY ?iso`

// Bewusste Entscheidungen, wenn mehrere Wikidata-Einträge denselben ISO-Code haben.
// Das Skript bricht ab, wenn ein doppelter ISO-Code hier nicht geregelt ist.
const PREFERRED_ITEM: Record<string, { qid: string; reason: string }> = {
  NL: {
    qid: 'Q55',
    reason:
      'Wikidata führt «Niederlande» (Q55) und «Königreich der Niederlande» (Q29999). ' +
      'Beide nennen dieselbe Hauptstadt; wir verwenden den gebräuchlichen Landesnamen.',
  },
}

interface Binding {
  [variable: string]: { value: string } | undefined
}

interface Entry {
  qid: string
  isos: Set<string>
  name?: string
  isCountry: boolean
  /** Hauptstadt-QID → deutscher Name (undefined, falls Wikidata keinen hat) */
  capitals: Map<string, string | undefined>
}

interface Country {
  qid: string
  iso: string
  name: string
  capital: string
}

function groupBy<T>(list: T[], key: (entry: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>()
  for (const entry of list) {
    const k = key(entry)
    groups.set(k, [...(groups.get(k) ?? []), entry])
  }
  return groups
}

function qidOf(uri: string): string {
  return uri.slice(uri.lastIndexOf('/') + 1)
}

/** Schweizer Schreibweise: ss statt ß. */
function swiss(text: string): string {
  return text.replaceAll('ß', 'ss')
}

/** Text als TypeScript-String in einfachen Anführungszeichen. */
function literal(text: string): string {
  return `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`
}

async function fetchBindings(): Promise<Binding[]> {
  const url = `${ENDPOINT}?query=${encodeURIComponent(QUERY)}`
  const response = await fetch(url, {
    headers: { Accept: 'application/sparql-results+json', 'User-Agent': USER_AGENT },
  })
  if (!response.ok) {
    throw new Error(`Wikidata antwortet mit ${response.status} ${response.statusText}`)
  }
  const json = (await response.json()) as { results: { bindings: Binding[] } }
  return json.results.bindings
}

/** Fasst die Zeilen pro Wikidata-Eintrag zusammen (mehrere Hauptstädte ergeben mehrere Zeilen). */
function groupByItem(bindings: Binding[]): Entry[] {
  const entries = new Map<string, Entry>()
  for (const row of bindings) {
    const qid = qidOf(row.country!.value)
    let entry = entries.get(qid)
    if (!entry) {
      entry = {
        qid,
        isos: new Set(),
        name: row.countryLabel?.value,
        isCountry: row.isCountry?.value === 'true',
        capitals: new Map(),
      }
      entries.set(qid, entry)
    }
    entry.isos.add(row.iso!.value)
    if (row.capital) {
      entry.capitals.set(qidOf(row.capital.value), row.capitalLabel?.value)
    }
  }
  return [...entries.values()]
}

function validate(entries: Entry[], errors: string[]): Country[] {
  const countries: Country[] = []
  for (const entry of entries) {
    const where = `${entry.name ?? '(ohne deutschen Namen)'} (${entry.qid})`
    if (entry.isos.size !== 1) {
      errors.push(`${where}: ${entry.isos.size} ISO-Codes (${[...entry.isos].join(', ')})`)
      continue
    }
    const iso = [...entry.isos][0]
    if (!/^[A-Z]{2}$/.test(iso)) errors.push(`${where}: ungültiger ISO-Code «${iso}»`)
    if (!entry.name) errors.push(`${where}: kein deutscher Name`)
    if (entry.capitals.size !== 1) {
      const names = [...entry.capitals.entries()].map(([qid, name]) => `${name ?? '?'} (${qid})`)
      errors.push(`${where}: ${entry.capitals.size} Hauptstädte statt einer: ${names.join(', ')}`)
      continue
    }
    const [capitalQid, capitalName] = [...entry.capitals.entries()][0]
    if (!capitalName) errors.push(`${where}: Hauptstadt ${capitalQid} ohne deutschen Namen`)
    if (entry.name && capitalName) {
      countries.push({ qid: entry.qid, iso, name: swiss(entry.name), capital: swiss(capitalName) })
    }
  }
  return countries
}

/** Pro ISO-Code genau ein Land; doppelte nur mit Entscheidung in PREFERRED_ITEM. */
function resolveDuplicates(countries: Country[], errors: string[], log: string[]): Country[] {
  const byIso = groupBy(countries, (country) => country.iso)
  const result: Country[] = []
  for (const [iso, candidates] of byIso) {
    if (candidates.length === 1) {
      result.push(candidates[0])
      continue
    }
    const list = candidates.map((c) => `${c.name} (${c.qid})`).join(', ')
    const decision = PREFERRED_ITEM[iso]
    const chosen = candidates.find((c) => c.qid === decision?.qid)
    if (!chosen) {
      errors.push(`ISO ${iso} kommt mehrfach vor: ${list}. Bitte in PREFERRED_ITEM entscheiden.`)
      continue
    }
    log.push(`${iso}: ${chosen.name} (${chosen.qid}) gewählt aus ${list}. ${decision!.reason}`)
    result.push(chosen)
  }
  for (const iso of Object.keys(PREFERRED_ITEM)) {
    if ((byIso.get(iso)?.length ?? 0) < 2) {
      log.push(`Hinweis: Die Entscheidung für ${iso} in PREFERRED_ITEM wird nicht mehr gebraucht.`)
    }
  }
  return result
}

/** Im Quiz darf kein Name und keine Hauptstadt doppelt vorkommen, sonst wäre eine Frage mehrdeutig. */
function checkUnique(countries: Country[], errors: string[]): void {
  for (const field of ['name', 'capital'] as const) {
    const groups = groupBy(countries, (country) => country[field])
    for (const [value, group] of groups) {
      if (group.length > 1) {
        errors.push(`«${value}» kommt mehrfach vor (${group.map((c) => c.iso).join(', ')})`)
      }
    }
  }
}

function render(countries: Country[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const source = `https://query.wikidata.org/#${encodeURIComponent(QUERY)}`
  const items = countries
    .map(
      (c) =>
        `    { id: ${literal(c.iso)}, fields: { name: ${literal(c.name)}, capital: ${literal(c.capital)} } }, // ${c.qid}`,
    )
    .join('\n')

  return `// Automatisch erzeugt von scripts/import-hauptstaedte-europa.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:hauptstaedte-europa\` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in \`source\` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const hauptstaedteEuropa: Collection = {
  id: 'hauptstaedte-europa',
  sector: 'geografie',
  title: 'Hauptstädte Europas',
  source:
    ${literal(source)},
  fieldLabels: { name: 'Land', capital: 'Hauptstadt' },
  questions: [
    {
      id: 'capital',
      label: 'Wie heisst die Hauptstadt?',
      promptField: 'name',
      answerField: 'capital',
    },
    {
      id: 'country',
      label: 'Von welchem Land ist das die Hauptstadt?',
      promptField: 'capital',
      answerField: 'name',
    },
  ],
  map: {
    id: 'europa',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
    ],
  },
  items: [
${items}
  ],
}
`
}

async function main(): Promise<void> {
  console.log('Frage Wikidata ab …')
  const entries = groupByItem(await fetchBindings())

  const excluded = entries.filter((entry) => !entry.isCountry)
  const errors: string[] = []
  const log: string[] = []
  const countries = resolveDuplicates(
    validate(
      entries.filter((entry) => entry.isCountry),
      errors,
    ),
    errors,
    log,
  ).sort((a, b) => a.name.localeCompare(b.name, 'de'))
  checkUnique(countries, errors)

  if (excluded.length > 0) {
    console.log('\nAusgeschlossen (weder «Land» noch «souveräner Staat»):')
    for (const entry of excluded) {
      const name = entry.name ?? '(ohne deutschen Namen)'
      console.log(`  ${[...entry.isos].join('/')}  ${name} (${entry.qid})`)
    }
  }
  if (log.length > 0) {
    console.log('\nEntscheidungen:')
    for (const line of log) console.log(`  ${line}`)
  }
  if (errors.length > 0) {
    console.error('\nFEHLER, es wurde nichts geschrieben:')
    for (const error of errors) console.error(`  ${error}`)
    process.exitCode = 1
    return
  }

  await mkdir(dirname(OUTPUT), { recursive: true })
  await writeFile(OUTPUT, render(countries), 'utf8')
  console.log(`\n${countries.length} Länder geschrieben nach ${OUTPUT}`)
  for (const c of countries) console.log(`  ${c.iso}  ${c.name.padEnd(26)} ${c.capital}`)
}

await main()
