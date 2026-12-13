// Import-Skript: erzeugt die Sammlung «Chemische Elemente» und das anklickbare Periodensystem aus Wikidata.
//
// Ausführen:  npm run import:elemente
//
// Schreibt zwei Dateien, damit Sammlung und Grafik immer zusammenpassen:
//   src/data/chemie/elemente.ts     Name, Symbol, Ordnungszahl und Elementgruppe jedes Elements
//   src/maps/periodensystem.ts      ein Feld pro Element, an der Stelle seiner Periode und Gruppe
//
// Die Fakten (Namen, Symbole, Ordnungszahlen, Perioden, Gruppen, Elementgruppen) kommen ausschliesslich aus
// Wikidata.
// Hier im Skript stehen nur Regeln und das Aussehen der Grafik.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fetchBindings, groupBy, literal, qidOf, queryLink, reportErrors, swiss } from './lib/wikidata.ts'
import type { Binding } from './lib/wikidata.ts'

const ROOT = join(import.meta.dirname, '..')
const COLLECTION_OUTPUT = join(ROOT, 'src', 'data', 'chemie', 'elemente.ts')
const MAP_OUTPUT = join(ROOT, 'src', 'maps', 'periodensystem.ts')

/**
 * Elementgruppen «nach Spalten» (Wahl des Benutzers): Ein Element gehört zur ersten Gruppe dieser Liste, von der
 * es laut Wikidata «Teil» ist (P361). Die Namen kommen aus Wikidata, die Kommentare dienen nur der Übersicht.
 * Nichtmetalle steht zuletzt als Ausweichgruppe: Wasserstoff steht in Gruppe 1, ist aber kein Alkalimetall.
 */
const CATEGORY_ITEMS = [
  'Q19557', // Alkalimetalle
  'Q19563', // Erdalkalimetalle
  'Q189294', // Borgruppe
  'Q106693', // Kohlenstoffgruppe
  'Q106675', // Stickstoffgruppe
  'Q104567', // Chalkogene
  'Q19605', // Halogene
  'Q19609', // Edelgase
  'Q19588', // Übergangsmetalle
  'Q19569', // Lanthanoide
  'Q19577', // Actinoide
  'Q19600', // Nichtmetalle (Ausweichgruppe)
]
const FALLBACK_CATEGORY = 'Q19600'

// Alle chemischen Elemente (Q11344) mit Ordnungszahl (P1086), ausser den nur vorhergesagten
// («hypothetisches Element», Q1299291). Symbol: P246.
// Periode und Gruppe: Jedes Element ist «Teil von» (P361) einer Periode (Q101843) und einer Gruppe (Q83306).
// Deren Nummer steht als Qualifikator «Rang» (P1545) bei «ist ein» (P31), z.B. Eisengruppe → 8.
// Elementgruppe: «Teil von» einer Gruppe aus CATEGORY_ITEMS, mit deutschem Namen.
const QUERY = `# Wissens-App: chemische Elemente mit Periode, Gruppe und Elementgruppe
SELECT ?element ?number ?symbol ?name ?period ?group ?category ?categoryName WHERE {
  ?element wdt:P31 wd:Q11344; wdt:P1086 ?number.
  FILTER NOT EXISTS { ?element wdt:P31 wd:Q1299291. }
  OPTIONAL { ?element wdt:P246 ?symbol. }
  OPTIONAL { ?element rdfs:label ?name. FILTER(LANG(?name) = "de") }
  OPTIONAL { ?element wdt:P361 ?periodItem. ?periodItem p:P31 [ps:P31 wd:Q101843; pq:P1545 ?period]. }
  OPTIONAL { ?element wdt:P361 ?groupItem. ?groupItem p:P31 [ps:P31 wd:Q83306; pq:P1545 ?group]. }
  OPTIONAL {
    VALUES ?category { ${CATEGORY_ITEMS.map((qid) => `wd:${qid}`).join(' ')} }
    ?element wdt:P361 ?category.
    OPTIONAL { ?category rdfs:label ?categoryName. FILTER(LANG(?categoryName) = "de") }
  }
}
ORDER BY ?number`

// ---------- Aussehen der Grafik (in Pixeln) ----------

const CELL = 50
const GAP = 4
const MARGIN = 6
/** Zusätzlicher Abstand zwischen der Tabelle und den f-Zeilen darunter. */
const F_ROWS_GAP = 16
const CORNER = 5
/** Gruppe, an deren Stelle in Perioden mit f-Zeile ein Platzhalter steht. */
const PLACEHOLDER_GROUP = 3
/** Die f-Zeilen stehen unter den Gruppen 3 bis 17. */
const F_ROW_FIRST_COLUMN = 3
const F_ROW_LENGTH = 15

interface Entry {
  qid: string
  numbers: Set<string>
  symbols: Set<string>
  name?: string
  periods: Set<string>
  groups: Set<string>
  /** Elementgruppe (QID aus CATEGORY_ITEMS) → deutscher Name (undefined, falls Wikidata keinen hat) */
  categories: Map<string, string | undefined>
}

interface Element {
  qid: string
  number: number
  symbol: string
  name: string
  period: number
  /** Fehlt bei den Elementen, die Wikidata keiner Gruppe zuordnet (f-Block). */
  group?: number
  /** Elementgruppe, z.B. «Halogene». */
  category: string
  /** true, wenn die Elementgruppe nur über die Ausweichgruppe zustande kam. */
  fallbackCategory: boolean
}

interface Cell {
  id: string
  /** Kommentar in der erzeugten Datei, z.B. «26 Eisen». */
  comment: string
  column: number
  /** Zeile der Tabelle (= Periode) oder Nummer der f-Zeile (1, 2 …), siehe `fRow`. */
  row: number
  fRow: boolean
}

/** Fasst die Zeilen pro Wikidata-Eintrag zusammen (mehrere Werte ergeben mehrere Zeilen). */
function groupByItem(bindings: Binding[]): Entry[] {
  const entries = new Map<string, Entry>()
  for (const row of bindings) {
    const qid = qidOf(row.element!.value)
    let entry = entries.get(qid)
    if (!entry) {
      entry = {
        qid,
        numbers: new Set(),
        symbols: new Set(),
        periods: new Set(),
        groups: new Set(),
        categories: new Map(),
      }
      entries.set(qid, entry)
    }
    entry.numbers.add(row.number!.value)
    if (row.symbol) entry.symbols.add(row.symbol.value)
    if (row.name) entry.name = row.name.value
    if (row.period) entry.periods.add(row.period.value)
    if (row.group) entry.groups.add(row.group.value)
    if (row.category) entry.categories.set(qidOf(row.category.value), row.categoryName?.value)
  }
  return [...entries.values()]
}

/** Ganze Zahl ≥ 1, sonst undefined. */
function positiveInteger(value: string): number | undefined {
  const number = Number(value)
  return Number.isInteger(number) && number >= 1 ? number : undefined
}

function validate(entries: Entry[], errors: string[]): Element[] {
  const elements: Element[] = []
  for (const entry of entries) {
    const where = `${entry.name ?? '(ohne deutschen Namen)'} (${entry.qid})`
    const single = (values: Set<string>, what: string): string | undefined => {
      if (values.size === 1) return [...values][0]
      errors.push(`${where}: ${values.size} Werte für ${what} (${[...values].join(', ') || 'keiner'})`)
      return undefined
    }
    const number = single(entry.numbers, 'Ordnungszahl')
    const symbol = single(entry.symbols, 'Symbol')
    const period = single(entry.periods, 'Periode')
    if (entry.groups.size > 1) errors.push(`${where}: mehrere Gruppen (${[...entry.groups].join(', ')})`)
    if (!entry.name) errors.push(`${where}: kein deutscher Name`)
    if (!number || !symbol || !period || !entry.name || entry.groups.size > 1) continue

    const parsed = {
      number: positiveInteger(number),
      period: positiveInteger(period),
      group: entry.groups.size === 1 ? positiveInteger([...entry.groups][0]) : undefined,
    }
    if (!parsed.number || !parsed.period || (entry.groups.size === 1 && !parsed.group)) {
      errors.push(`${where}: ungültige Zahl (Ordnungszahl ${number}, Periode ${period}, Gruppe ${[...entry.groups]})`)
      continue
    }
    if (!/^[A-Z][a-z]{0,2}$/.test(symbol)) {
      errors.push(`${where}: ungültiges Symbol «${symbol}»`)
      continue
    }
    const categoryQid = CATEGORY_ITEMS.find((qid) => entry.categories.has(qid))
    const categoryName = categoryQid && entry.categories.get(categoryQid)
    if (!categoryQid) {
      errors.push(`${where}: gehört zu keiner Elementgruppe aus CATEGORY_ITEMS`)
      continue
    }
    if (!categoryName) {
      errors.push(`${where}: Elementgruppe ${categoryQid} ohne deutschen Namen`)
      continue
    }
    elements.push({
      qid: entry.qid,
      number: parsed.number,
      symbol,
      name: swiss(entry.name),
      period: parsed.period,
      group: parsed.group,
      category: swiss(categoryName),
      fallbackCategory: categoryQid === FALLBACK_CATEGORY,
    })
  }
  return elements.sort((a, b) => a.number - b.number)
}

/** Ordnungszahlen lückenlos ab 1; Name und Symbol eindeutig (Symbol auch ohne Gross-/Kleinschreibung). */
function checkComplete(elements: Element[], errors: string[]): void {
  elements.forEach((element, index) => {
    if (element.number !== index + 1) errors.push(`Ordnungszahl ${index + 1} fehlt oder kommt mehrfach vor`)
  })
  const keys: [string, (element: Element) => string][] = [
    ['Name', (element) => element.name],
    ['Symbol', (element) => element.symbol.toLowerCase()],
  ]
  for (const [what, key] of keys) {
    for (const [value, group] of groupBy(elements, key)) {
      if (group.length > 1) errors.push(`${what} «${value}» kommt mehrfach vor (${group.map((e) => e.qid).join(', ')})`)
    }
  }
}

/**
 * Stellung im Periodensystem, in der Form der meisten Schulbücher (18 Spalten, f-Zeilen darunter).
 *
 * Regel: In einer Periode mit Elementen ohne Gruppe (f-Block) kommen diese und alle Elemente der Gruppe 3 in
 * eine eigene Zeile unter der Tabelle, nach Ordnungszahl. An ihrer Stelle steht in Gruppe 3 ein Platzhalter.
 * So entscheidet die App nicht selbst, ob Lanthan oder Lutetium in Gruppe 3 gehört (Wikidata nennt beide).
 */
function layout(elements: Element[], errors: string[], log: string[]): { cells: Cell[]; columns: number; rows: number } {
  const fPeriods = [...new Set(elements.filter((e) => e.group === undefined).map((e) => e.period))].sort((a, b) => a - b)
  const inFRow = (e: Element) => fPeriods.includes(e.period) && (e.group === undefined || e.group === PLACEHOLDER_GROUP)
  const cells: Cell[] = []

  for (const element of elements.filter((e) => !inFRow(e))) {
    cells.push({
      id: element.symbol,
      comment: `${element.number} ${element.name}`,
      column: element.group!,
      row: element.period,
      fRow: false,
    })
  }
  fPeriods.forEach((period, index) => {
    const row = elements.filter((e) => e.period === period && inFRow(e))
    if (row.length !== F_ROW_LENGTH) {
      errors.push(`f-Zeile der Periode ${period} hat ${row.length} statt ${F_ROW_LENGTH} Elemente`)
    }
    if (row.some((element, i) => element.number !== row[0].number + i)) {
      errors.push(`f-Zeile der Periode ${period}: Ordnungszahlen nicht lückenlos`)
    }
    log.push(`f-Zeile ${index + 1} (Periode ${period}): ${row.map((e) => e.symbol).join(' ')}`)
    row.forEach((element, i) => {
      cells.push({
        id: element.symbol,
        comment: `${element.number} ${element.name}`,
        column: F_ROW_FIRST_COLUMN + i,
        row: index + 1,
        fRow: true,
      })
    })
    cells.push({
      id: `platzhalter-${period}`,
      comment: `Platzhalter für die f-Zeile ${index + 1}`,
      column: PLACEHOLDER_GROUP,
      row: period,
      fRow: false,
    })
  })

  // Jedes Feld darf nur einmal belegt sein.
  for (const [position, group] of groupBy(cells, (cell) => `${cell.fRow ? 'f' : ''}${cell.row}/${cell.column}`)) {
    if (group.length > 1) errors.push(`Feld ${position} mehrfach belegt: ${group.map((c) => c.id).join(', ')}`)
  }
  const columns = Math.max(...cells.map((cell) => cell.column))
  const rows = Math.max(...cells.filter((cell) => !cell.fRow).map((cell) => cell.row))
  return { cells, columns, rows }
}

// ---------- Ausgabe ----------

function round(value: number): number {
  return Math.round(value * 10) / 10
}

/** Rechteck mit abgerundeten Ecken als SVG-Pfad. */
function roundedRect(x: number, y: number, width: number, height: number, r: number): string {
  const w = width - 2 * r
  const h = height - 2 * r
  return (
    `M${x + r},${y}h${w}a${r},${r} 0 0 1 ${r},${r}v${h}a${r},${r} 0 0 1 ${-r},${r}` +
    `h${-w}a${r},${r} 0 0 1 ${-r},${-r}v${-h}a${r},${r} 0 0 1 ${r},${-r}Z`
  )
}

function renderMap(cells: Cell[], columns: number, rows: number): string {
  const today = new Date().toISOString().slice(0, 10)
  const step = CELL + GAP
  const tableHeight = rows * step - GAP
  const fRows = Math.max(0, ...cells.filter((cell) => cell.fRow).map((cell) => cell.row))
  const width = 2 * MARGIN + columns * step - GAP
  const height = 2 * MARGIN + tableHeight + (fRows > 0 ? F_ROWS_GAP + fRows * step - GAP : 0)

  const shapes = cells
    .map((cell) => {
      const x = MARGIN + (cell.column - 1) * step
      const y = cell.fRow
        ? MARGIN + tableHeight + F_ROWS_GAP + (cell.row - 1) * step
        : MARGIN + (cell.row - 1) * step
      return `    { id: ${literal(cell.id)}, d: ${literal(roundedRect(round(x), round(y), CELL, CELL, CORNER))} }, // ${cell.comment}`
    })
    .join('\n')

  return `// Automatisch erzeugt von scripts/import-elemente.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:elemente\` neu erzeugen.

import type { MapData } from './types'

export const periodensystemMap: MapData = {
  id: 'periodensystem',
  width: ${width},
  height: ${height},
  plain: true,
  source: 'Stellung der Elemente (Periode, Gruppe): Wikidata (CC0); Grafik: eigene Darstellung',
  shapes: [
${shapes}
  ],
}
`
}

function renderCollection(elements: Element[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const items = elements
    .map(
      (e) =>
        `    { id: ${literal(e.symbol)}, fields: { name: ${literal(e.name)}, symbol: ${literal(e.symbol)}, ` +
        `number: ${literal(String(e.number))}, category: ${literal(e.category)} } }, // ${e.qid}`,
    )
    .join('\n')

  return `// Automatisch erzeugt von scripts/import-elemente.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:elemente\` neu erzeugen.
// Daten: Wikidata (CC0). Der Link in \`source\` öffnet die verwendete Abfrage.

// Import mit .ts-Endung, damit auch Skripte diese Datei direkt laden können.
import type { Collection } from '../../core/types.ts'

export const elemente: Collection = {
  id: 'elemente',
  sector: 'chemie',
  title: 'Chemische Elemente',
  source:
    ${literal(queryLink(QUERY))},
  fieldLabels: { name: 'Element', symbol: 'Symbol', number: 'Ordnungszahl', category: 'Elementgruppe' },
  questions: [
    { id: 'symbol-name', label: 'Welches Element hat dieses Symbol?', promptField: 'symbol', answerField: 'name' },
    { id: 'name-symbol', label: 'Wie lautet das Symbol?', promptField: 'name', answerField: 'symbol' },
    { id: 'number-name', label: 'Welches Element hat diese Ordnungszahl?', promptField: 'number', answerField: 'name' },
    { id: 'name-number', label: 'Welche Ordnungszahl hat dieses Element?', promptField: 'name', answerField: 'number' },
    { id: 'name-category', label: 'Zu welcher Gruppe gehört dieses Element?', promptField: 'name', answerField: 'category' },
    {
      id: 'symbol-category',
      label: 'Zu welcher Gruppe gehört das Element mit diesem Symbol?',
      promptField: 'symbol',
      answerField: 'category',
    },
  ],
  map: {
    id: 'periodensystem',
    title: 'Periodensystem',
    labelField: 'name',
    questions: [
      { id: 'map-name', label: 'Wo steht dieses Element?', promptField: 'name' },
      { id: 'map-symbol', label: 'Wo steht das Element mit diesem Symbol?', promptField: 'symbol' },
      { id: 'map-number', label: 'Wo steht das Element mit dieser Ordnungszahl?', promptField: 'number' },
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
  const elements = validate(entries, errors)
  checkComplete(elements, errors)
  const { cells, columns, rows } = layout(elements, errors, log)
  for (const [category, group] of groupBy(elements, (e) => e.category)) {
    log.push(`Elementgruppe ${category}: ${group.length} (${group.map((e) => e.symbol).join(' ')})`)
  }
  const fallback = elements.filter((e) => e.fallbackCategory)
  if (fallback.length > 0) {
    log.push(`Nur über die Ausweichgruppe eingeteilt: ${fallback.map((e) => `${e.symbol} → ${e.category}`).join(', ')}`)
  }

  if (log.length > 0) {
    console.log('\nHinweise:')
    for (const line of log) console.log(`  ${line}`)
  }
  if (!reportErrors(errors)) return

  await mkdir(dirname(COLLECTION_OUTPUT), { recursive: true })
  await writeFile(COLLECTION_OUTPUT, renderCollection(elements), 'utf8')
  await writeFile(MAP_OUTPUT, renderMap(cells, columns, rows), 'utf8')
  console.log(`\n${elements.length} Elemente geschrieben nach ${COLLECTION_OUTPUT}`)
  console.log(`Periodensystem (${columns} Spalten, ${rows} Perioden) geschrieben nach ${MAP_OUTPUT}`)
  for (const e of elements) {
    console.log(
      `  ${String(e.number).padStart(3)} ${e.symbol.padEnd(3)} ${e.name.padEnd(16)} P${e.period} ` +
        `G${String(e.group ?? '-').padEnd(3)} ${e.category}`,
    )
  }
}

await main()
