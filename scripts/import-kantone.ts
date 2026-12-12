// Import-Skript: erzeugt src/data/geografie/kantone.ts aus Wikidata.
//
// Ausführen:  npm run import:kantone
//
// Die Fakten (Kantonsnamen, Kürzel, Hauptorte) kommen ausschliesslich aus Wikidata.
// Hier im Skript stehen nur Regeln, keine Fakten.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fetchBindings, groupBy, literal, qidOf, queryLink, reportErrors, swiss } from './lib/wikidata.ts'
import type { Binding } from './lib/wikidata.ts'

const OUTPUT = join(import.meta.dirname, '..', 'src', 'data', 'geografie', 'kantone.ts')

// Alle Einträge vom Typ «Kanton der Schweiz» (Q23058), die nicht aufgelöst sind (kein P576).
// Das Kürzel kommt aus dem ISO-3166-2-Code (P300, z.B. «CH-ZH»), der Hauptort aus P36.
const QUERY = `# Wissens-App: Schweizer Kantone
SELECT ?canton ?iso ?cantonLabel ?capital ?capitalLabel WHERE {
  ?canton wdt:P31 wd:Q23058.
  FILTER NOT EXISTS { ?canton wdt:P576 ?dissolved. }
  OPTIONAL { ?canton wdt:P300 ?iso. }
  OPTIONAL { ?canton rdfs:label ?cantonLabel. FILTER(LANG(?cantonLabel) = "de") }
  OPTIONAL {
    ?canton wdt:P36 ?capital.
    OPTIONAL { ?capital rdfs:label ?capitalLabel. FILTER(LANG(?capitalLabel) = "de") }
  }
}
ORDER BY ?iso`

/** Die deutschen Bezeichnungen lauten «Kanton Zürich»; in der App heisst es nur «Zürich». */
const NAME_PREFIX = 'Kanton '
/** Trennzeichen, wenn ein Kanton mehrere gleichrangige Hauptorte hat. Beim Eintippen zählt jeder einzeln. */
const CAPITAL_SEPARATOR = ' / '

interface Entry {
  qid: string
  isos: Set<string>
  label?: string
  /** Hauptort-QID → deutscher Name (undefined, falls Wikidata keinen hat) */
  capitals: Map<string, string | undefined>
}

interface Canton {
  qid: string
  code: string
  name: string
  capital: string
}

/** Fasst die Zeilen pro Wikidata-Eintrag zusammen (mehrere Hauptorte ergeben mehrere Zeilen). */
function groupByItem(bindings: Binding[]): Entry[] {
  const entries = new Map<string, Entry>()
  for (const row of bindings) {
    const qid = qidOf(row.canton!.value)
    let entry = entries.get(qid)
    if (!entry) {
      entry = { qid, isos: new Set(), label: row.cantonLabel?.value, capitals: new Map() }
      entries.set(qid, entry)
    }
    if (row.iso) entry.isos.add(row.iso.value)
    if (row.capital) entry.capitals.set(qidOf(row.capital.value), row.capitalLabel?.value)
  }
  return [...entries.values()]
}

function validate(entries: Entry[], errors: string[], log: string[]): Canton[] {
  const cantons: Canton[] = []
  for (const entry of entries) {
    const where = `${entry.label ?? '(ohne deutschen Namen)'} (${entry.qid})`
    if (entry.isos.size !== 1) {
      errors.push(`${where}: ${entry.isos.size} ISO-Codes (${[...entry.isos].join(', ') || 'keiner'})`)
      continue
    }
    const iso = [...entry.isos][0]
    const match = /^CH-([A-Z]{2})$/.exec(iso)
    if (!match) {
      errors.push(`${where}: ungültiger ISO-Code «${iso}»`)
      continue
    }
    if (!entry.label?.startsWith(NAME_PREFIX)) {
      errors.push(`${where}: deutsche Bezeichnung beginnt nicht mit «${NAME_PREFIX}»`)
      continue
    }
    if (entry.capitals.size === 0) {
      errors.push(`${where}: kein Hauptort`)
      continue
    }
    const capitalNames: string[] = []
    for (const [qid, name] of entry.capitals) {
      if (name) capitalNames.push(swiss(name))
      else errors.push(`${where}: Hauptort ${qid} ohne deutschen Namen`)
    }
    if (capitalNames.length !== entry.capitals.size) continue
    capitalNames.sort((a, b) => a.localeCompare(b, 'de'))
    if (capitalNames.length > 1) {
      log.push(`${match[1]}: mehrere gleichrangige Hauptorte, alle gelten: ${capitalNames.join(', ')}`)
    }
    cantons.push({
      qid: entry.qid,
      code: match[1],
      name: swiss(entry.label.slice(NAME_PREFIX.length)),
      capital: capitalNames.join(CAPITAL_SEPARATOR),
    })
  }
  return cantons
}

/** Im Quiz darf kein Wert doppelt vorkommen, sonst wäre eine Frage mehrdeutig. */
function checkUnique(cantons: Canton[], errors: string[]): void {
  for (const field of ['code', 'name', 'capital'] as const) {
    for (const [value, group] of groupBy(cantons, (canton) => canton[field])) {
      if (group.length > 1) {
        errors.push(`«${value}» kommt mehrfach vor (${group.map((c) => c.qid).join(', ')})`)
      }
    }
  }
}

function render(cantons: Canton[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const items = cantons
    .map(
      (c) =>
        `    { id: ${literal(c.code)}, fields: { name: ${literal(c.name)}, capital: ${literal(c.capital)}, ` +
        `code: ${literal(c.code)} } }, // ${c.qid}`,
    )
    .join('\n')

  return `// Automatisch erzeugt von scripts/import-kantone.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:kantone\` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in \`source\` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const kantone: Collection = {
  id: 'kantone',
  sector: 'geografie',
  title: 'Schweizer Kantone',
  source:
    ${literal(queryLink(QUERY))},
  fieldLabels: { name: 'Kanton', capital: 'Hauptort', code: 'Kürzel' },
  questions: [
    { id: 'capital', label: 'Wie heisst der Hauptort?', promptField: 'name', answerField: 'capital' },
    { id: 'canton', label: 'Von welchem Kanton ist das der Hauptort?', promptField: 'capital', answerField: 'name' },
    { id: 'code-name', label: 'Welcher Kanton hat dieses Kürzel?', promptField: 'code', answerField: 'name' },
    { id: 'name-code', label: 'Wie lautet das Kürzel?', promptField: 'name', answerField: 'code' },
  ],
  map: {
    id: 'schweiz',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieser Kanton?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Kanton liegt dieser Hauptort?', promptField: 'capital' },
      { id: 'map-code', label: 'Welcher Kanton hat dieses Kürzel?', promptField: 'code' },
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
  const entries = groupByItem(await fetchBindings(QUERY))
  const errors: string[] = []
  const log: string[] = []
  const cantons = validate(entries, errors, log).sort((a, b) => a.name.localeCompare(b.name, 'de'))
  checkUnique(cantons, errors)

  if (log.length > 0) {
    console.log('\nHinweise:')
    for (const line of log) console.log(`  ${line}`)
  }
  if (!reportErrors(errors)) return

  await mkdir(dirname(OUTPUT), { recursive: true })
  await writeFile(OUTPUT, render(cantons), 'utf8')
  console.log(`\n${cantons.length} Kantone geschrieben nach ${OUTPUT}`)
  for (const c of cantons) console.log(`  ${c.code}  ${c.name.padEnd(26)} ${c.capital}`)
}

await main()
