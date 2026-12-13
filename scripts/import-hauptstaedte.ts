// Import-Skript: erzeugt die Hauptstädte-Sammlungen der Kontinente und der ganzen Welt aus Wikidata.
//
// Ausführen:  npm run import:hauptstaedte
//
// Die Fakten (Ländernamen, Hauptstädte, ISO-Codes, Kontinente) kommen ausschliesslich aus Wikidata.
// Hier im Skript stehen nur Regeln und bewusste Entscheidungen, keine Fakten. Alle Sammlungen entstehen
// aus derselben Abfrage, damit für sie dieselben Regeln und derselbe Datenstand gelten.

import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import {
  fetchBindings,
  groupBy,
  joinAlternatives,
  literal,
  qidOf,
  queryLink,
  reportErrors,
  swiss,
} from './lib/wikidata.ts'
import type { Binding } from './lib/wikidata.ts'

const DATA_DIR = join(import.meta.dirname, '..', 'src', 'data', 'geografie')

// Kontinente (P30) nach Wikidata. Ozeanien steht dort unter zwei Einträgen, die beide «Ozeanien» heissen
// (Q55643 und Q538, die Inselwelt); erst beide zusammen ergeben alle Länder Ozeaniens.
const CONTINENTS: Record<string, { qids: string[]; label: string }> = {
  europa: { qids: ['Q46'], label: 'Europa' },
  afrika: { qids: ['Q15'], label: 'Afrika' },
  asien: { qids: ['Q48'], label: 'Asien' },
  nordamerika: { qids: ['Q49'], label: 'Nordamerika' },
  suedamerika: { qids: ['Q18'], label: 'Südamerika' },
  ozeanien: { qids: ['Q55643', 'Q538'], label: 'Ozeanien' },
}

// Alle Einträge mit ISO-3166-1-Alpha-2-Code (P297), die nicht aufgelöst sind (kein P576), mit ihren
// Kontinenten (P30). ?isCountry sagt, ob der Eintrag ein «Land» (Q6256) oder ein «souveräner Staat»
// (Q3624078) ist. Nur diese kommen in die Sammlungen, die anderen (z.B. Färöer, Gibraltar) listet das Skript
// als ausgeschlossen auf. Namen: deutsche Bezeichnung, sonst die mehrsprachige (mul), die Wikidata für alle
// Sprachen verwendet, wenn sie überall gleich lautet.
const QUERY = `# Wissens-App: Hauptstädte
SELECT ?country ?iso ?countryLabel ?isCountry ?continent ?capital ?capitalLabel ?coord WHERE {
  ?country wdt:P297 ?iso.
  FILTER NOT EXISTS { ?country wdt:P576 ?dissolved. }
  BIND(EXISTS {
    ?country wdt:P31 ?type.
    FILTER(?type IN (wd:Q6256, wd:Q3624078))
  } AS ?isCountry)
  OPTIONAL { ?country wdt:P30 ?continent. }
  OPTIONAL { ?country rdfs:label ?countryDe. FILTER(LANG(?countryDe) = "de") }
  OPTIONAL { ?country rdfs:label ?countryMul. FILTER(LANG(?countryMul) = "mul") }
  BIND(COALESCE(?countryDe, ?countryMul) AS ?countryLabel)
  OPTIONAL {
    ?country wdt:P36 ?capital.
    OPTIONAL { ?capital rdfs:label ?capitalDe. FILTER(LANG(?capitalDe) = "de") }
    OPTIONAL { ?capital rdfs:label ?capitalMul. FILTER(LANG(?capitalMul) = "mul") }
    BIND(COALESCE(?capitalDe, ?capitalMul) AS ?capitalLabel)
    OPTIONAL { ?capital wdt:P625 ?coord. }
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

// Bewusste Namenswahl, wenn die deutsche Bezeichnung für das Quiz nicht taugt. Erlaubt ist nur ein Name,
// den Wikidata selbst als deutsche Bezeichnung, deutschen Alias oder Schweizer Bezeichnung (de-ch) führt;
// das prüft das Skript und bricht sonst ab.
const PREFERRED_NAME: Record<string, { name: string; reason: string }> = {
  NR: {
    name: 'Nauru',
    reason:
      'Die deutsche Bezeichnung ist die einheimische Form «Naoero»; Wikidata führt «Nauru» als ' +
      'deutschen Alias und als Schweizer Bezeichnung.',
  },
}

interface CollectionConfig {
  file: string
  exportName: string
  id: string
  title: string
  mapId: string
  /** Kontinent aus CONTINENTS; ohne Angabe alle Länder der Welt. */
  continent?: string
}

const COLLECTIONS: CollectionConfig[] = [
  {
    file: 'hauptstaedte-europa.ts',
    exportName: 'hauptstaedteEuropa',
    id: 'hauptstaedte-europa',
    title: 'Hauptstädte Europas',
    mapId: 'europa',
    continent: 'europa',
  },
  {
    file: 'hauptstaedte-afrika.ts',
    exportName: 'hauptstaedteAfrika',
    id: 'hauptstaedte-afrika',
    title: 'Hauptstädte Afrikas',
    mapId: 'afrika',
    continent: 'afrika',
  },
  {
    file: 'hauptstaedte-asien.ts',
    exportName: 'hauptstaedteAsien',
    id: 'hauptstaedte-asien',
    title: 'Hauptstädte Asiens',
    mapId: 'asien',
    continent: 'asien',
  },
  {
    file: 'hauptstaedte-nordamerika.ts',
    exportName: 'hauptstaedteNordamerika',
    id: 'hauptstaedte-nordamerika',
    title: 'Hauptstädte Nordamerikas',
    mapId: 'nordamerika',
    continent: 'nordamerika',
  },
  {
    file: 'hauptstaedte-suedamerika.ts',
    exportName: 'hauptstaedteSuedamerika',
    id: 'hauptstaedte-suedamerika',
    title: 'Hauptstädte Südamerikas',
    mapId: 'suedamerika',
    continent: 'suedamerika',
  },
  {
    file: 'hauptstaedte-ozeanien.ts',
    exportName: 'hauptstaedteOzeanien',
    id: 'hauptstaedte-ozeanien',
    title: 'Hauptstädte Ozeaniens',
    mapId: 'ozeanien',
    continent: 'ozeanien',
  },
  {
    file: 'hauptstaedte-welt.ts',
    exportName: 'hauptstaedteWelt',
    id: 'hauptstaedte-welt',
    title: 'Hauptstädte der Welt',
    mapId: 'welt',
  },
]

/** Mehrere Koordinaten einer Hauptstadt gelten als eine, wenn sie höchstens so weit auseinander liegen. */
const MAX_COORDINATE_SPREAD_KM = 5
const EARTH_RADIUS_KM = 6371.0088

interface CapitalEntry {
  /** Name (undefined, falls Wikidata keinen hat) */
  name?: string
  /** Koordinaten als WKT, z.B. «Point(7.4474 46.948)» */
  coords: Set<string>
}

interface Entry {
  qid: string
  isos: Set<string>
  name?: string
  isCountry: boolean
  continents: Set<string>
  /** Hauptstadt-QID → Name und Koordinaten */
  capitals: Map<string, CapitalEntry>
}

interface Point {
  name: string
  lonLat: [number, number]
}

interface Country {
  qid: string
  iso: string
  name: string
  capital: string
  /** Lage der Hauptstadt(en), nach Namen sortiert wie `capital` */
  points: Point[]
  continents: Set<string>
}

/** Fasst die Zeilen pro Wikidata-Eintrag zusammen (mehrere Kontinente oder Hauptstädte ergeben mehrere Zeilen). */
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
        continents: new Set(),
        capitals: new Map(),
      }
      entries.set(qid, entry)
    }
    entry.isos.add(row.iso!.value)
    if (row.continent) entry.continents.add(qidOf(row.continent.value))
    if (row.capital) {
      const capitalQid = qidOf(row.capital.value)
      const capital = entry.capitals.get(capitalQid) ?? { name: row.capitalLabel?.value, coords: new Set() }
      if (row.coord) capital.coords.add(row.coord.value)
      entry.capitals.set(capitalQid, capital)
    }
  }
  return [...entries.values()]
}

/** «Point(7.4474 46.948)» → [7.4474, 46.948] (Länge, Breite) */
function parsePoint(wkt: string): [number, number] | undefined {
  const match = /^Point\(([-\d.eE]+) ([-\d.eE]+)\)$/.exec(wkt)
  return match ? [Number(match[1]), Number(match[2])] : undefined
}

/** Abstand zweier Punkte auf der Erdkugel in km (Haversine). */
function distanceKm([lon1, lat1]: [number, number], [lon2, lat2]: [number, number]): number {
  const rad = Math.PI / 180
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a))
}

/**
 * Lage einer Hauptstadt. Bei mehreren Koordinaten in Wikidata gilt der Mittelwert, aber nur, wenn alle nahe
 * beieinander liegen (MAX_COORDINATE_SPREAD_KM); sonst ist die Lage unklar und das Skript bricht ab.
 */
function capitalPoint(where: string, name: string, coords: Set<string>, errors: string[], log: string[]): Point | undefined {
  const points = [...coords].map(parsePoint)
  if (points.length === 0 || points.some((point) => !point)) {
    errors.push(`${where}: Hauptstadt ${name} ohne gültige Koordinaten (${[...coords].join(', ') || 'keine'})`)
    return undefined
  }
  const valid = points as [number, number][]
  if (valid.length > 1) {
    const spread = Math.max(...valid.flatMap((a) => valid.map((b) => distanceKm(a, b))))
    if (spread > MAX_COORDINATE_SPREAD_KM) {
      errors.push(`${where}: Hauptstadt ${name} hat ${valid.length} Koordinaten, ${spread.toFixed(1)} km auseinander`)
      return undefined
    }
    log.push(`${name}: ${valid.length} Koordinaten, ${spread.toFixed(1)} km auseinander, Mittelwert verwendet`)
  }
  const mean = (index: 0 | 1) => valid.reduce((sum, point) => sum + point[index], 0) / valid.length
  const round = (value: number) => Math.round(value * 10000) / 10000
  return { name, lonLat: [round(mean(0)), round(mean(1))] }
}

function validate(entries: Entry[], errors: string[], log: string[]): Country[] {
  const countries: Country[] = []
  for (const entry of entries) {
    const where = `${entry.name ?? '(ohne Namen)'} (${entry.qid})`
    if (entry.isos.size !== 1) {
      errors.push(`${where}: ${entry.isos.size} ISO-Codes (${[...entry.isos].join(', ')})`)
      continue
    }
    const iso = [...entry.isos][0]
    if (!/^[A-Z]{2}$/.test(iso)) errors.push(`${where}: ungültiger ISO-Code «${iso}»`)
    if (!entry.name) errors.push(`${where}: kein deutscher oder mehrsprachiger Name`)
    if (entry.capitals.size === 0) {
      errors.push(`${where}: keine Hauptstadt`)
      continue
    }
    const capitals: string[] = []
    const points: Point[] = []
    for (const [qid, capital] of entry.capitals) {
      if (!capital.name) {
        errors.push(`${where}: Hauptstadt ${qid} ohne deutschen oder mehrsprachigen Namen`)
        continue
      }
      const name = swiss(capital.name)
      capitals.push(name)
      const point = capitalPoint(where, name, capital.coords, errors, log)
      if (point) points.push(point)
    }
    if (!entry.name || capitals.length !== entry.capitals.size || points.length !== capitals.length) continue
    // Mehrere gleichrangige Hauptstädte: alle gelten (Wikidata liefert mit wdt: nur die mit bestem Rang).
    if (capitals.length > 1) log.push(`${iso}: mehrere gleichrangige Hauptstädte, alle gelten: ${capitals.join(', ')}`)
    countries.push({
      qid: entry.qid,
      iso,
      name: swiss(entry.name),
      capital: joinAlternatives(capitals),
      points: points.sort((a, b) => a.name.localeCompare(b.name, 'de')),
      continents: entry.continents,
    })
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

/** Namen aus PREFERRED_NAME übernehmen, aber nur, wenn Wikidata sie als deutschen Namen des Eintrags führt. */
async function applyPreferredNames(countries: Country[], errors: string[], log: string[]): Promise<void> {
  for (const [iso, decision] of Object.entries(PREFERRED_NAME)) {
    const country = countries.find((c) => c.iso === iso)
    if (!country) {
      errors.push(`PREFERRED_NAME: kein Land mit ISO ${iso}`)
      continue
    }
    if (country.name === decision.name) {
      log.push(`Hinweis: Die Namenswahl für ${iso} in PREFERRED_NAME wird nicht mehr gebraucht.`)
      continue
    }
    const rows = await fetchBindings(`SELECT ?name WHERE {
  { wd:${country.qid} rdfs:label ?name. } UNION { wd:${country.qid} skos:altLabel ?name. }
  FILTER(LANG(?name) IN ("de", "de-ch"))
}`)
    const names = new Set(rows.map((row) => swiss(row.name!.value)))
    if (!names.has(decision.name)) {
      errors.push(`PREFERRED_NAME ${iso}: Wikidata führt «${decision.name}» nicht als deutschen Namen von ${country.qid}`)
      continue
    }
    log.push(`${iso}: Name «${decision.name}» statt «${country.name}» (${country.qid}). ${decision.reason}`)
    country.name = decision.name
  }
}

/** Die Kontinente (Schlüssel aus CONTINENTS), zu denen ein Land laut Wikidata gehört. */
function continentsOf(country: Country): string[] {
  return Object.entries(CONTINENTS)
    .filter(([, continent]) => continent.qids.some((qid) => country.continents.has(qid)))
    .map(([key]) => key)
}

function includes(config: CollectionConfig, country: Country): boolean {
  return config.continent === undefined || continentsOf(country).includes(config.continent)
}

/** Jedes Land braucht einen Kontinent, sonst fehlte es in allen Kontinent-Sammlungen. */
function checkContinents(countries: Country[], errors: string[], log: string[]): void {
  for (const country of countries) {
    const keys = continentsOf(country)
    if (keys.length === 0) errors.push(`${country.name} (${country.qid}): kein Kontinent aus CONTINENTS`)
    if (keys.length > 1) {
      const labels = keys.map((key) => CONTINENTS[key].label).join(' und ')
      log.push(`${country.iso}: ${country.name} gehört zu ${labels}, kommt in beide Sammlungen`)
    }
  }
}

/** Im Quiz darf kein Name und keine Hauptstadt doppelt vorkommen, sonst wäre eine Frage mehrdeutig. */
function checkUnique(countries: Country[], errors: string[]): void {
  for (const field of ['name', 'capital'] as const) {
    for (const [value, group] of groupBy(countries, (country) => country[field])) {
      if (group.length > 1) {
        errors.push(`«${value}» kommt mehrfach vor (${group.map((c) => c.iso).join(', ')})`)
      }
    }
  }
}

function render(config: CollectionConfig, countries: Country[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const items = countries
    .map(
      (c) =>
        `    { id: ${literal(c.iso)}, fields: { name: ${literal(c.name)}, capital: ${literal(c.capital)} }, ` +
        `points: [${c.points.map((p) => `{ name: ${literal(p.name)}, lonLat: [${p.lonLat[0]}, ${p.lonLat[1]}] }`).join(', ')}] }, // ${c.qid}`,
    )
    .join('\n')

  return `// Automatisch erzeugt von scripts/import-hauptstaedte.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:hauptstaedte\` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in \`source\` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte (z.B. import-karten.ts) diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const ${config.exportName}: Collection = {
  id: ${literal(config.id)},
  sector: 'geografie',
  title: ${literal(config.title)},
  source:
    ${literal(queryLink(QUERY))},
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
    id: ${literal(config.mapId)},
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo liegt dieses Land?', promptField: 'name' },
      { id: 'map-capital', label: 'In welchem Land liegt diese Hauptstadt?', promptField: 'capital' },
      { id: 'map-point-capital', label: 'Wo liegt diese Hauptstadt?', promptField: 'capital', target: 'point' },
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

  const excluded = entries.filter((entry) => !entry.isCountry)
  const errors: string[] = []
  const log: string[] = []
  const countries = resolveDuplicates(
    validate(
      entries.filter((entry) => entry.isCountry),
      errors,
      log,
    ),
    errors,
    log,
  )
  await applyPreferredNames(countries, errors, log)
  countries.sort((a, b) => a.name.localeCompare(b.name, 'de'))
  // Die Welt enthält alle Länder; ist sie eindeutig, sind es auch die Teilsammlungen.
  checkUnique(countries, errors)
  checkContinents(countries, errors, log)

  console.log(`\nAusgeschlossen (weder «Land» noch «souveräner Staat»), ${excluded.length} Einträge:`)
  console.log(`  ${excluded.map((entry) => [...entry.isos].join('/')).sort().join(' ')}`)
  if (log.length > 0) {
    console.log('\nEntscheidungen und Hinweise:')
    for (const line of log) console.log(`  ${line}`)
  }
  if (!reportErrors(errors)) return

  await mkdir(DATA_DIR, { recursive: true })
  console.log('')
  for (const config of COLLECTIONS) {
    const selected = countries.filter((country) => includes(config, country))
    await writeFile(join(DATA_DIR, config.file), render(config, selected), 'utf8')
    console.log(`${config.title}: ${selected.length} Länder → src/data/geografie/${config.file}`)
  }
}

await main()
