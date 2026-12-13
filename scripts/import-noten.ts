// Import-Skript: erzeugt die Daten und Zeichen für «Noten lesen auf Zeit» (Sektor Musik).
//
// Ausführen:  npm run import:noten
//
// Schreibt zwei Dateien:
//   src/data/musik/noten.ts            deutsche Notennamen, Schlüssel, Vorzeichnungen, Tonumfänge der Level
//   src/games/notenlesen/bravura.ts    Schlüssel, ganze Note, Kreuz und b als SVG-Pfade
//
// Die Fakten kommen aus Quellen mit festem Versionsstand, nicht aus dem Gedächtnis:
//   LilyPond 2.26.0 (Notensatzprogramm, https://lilypond.org): deutsche Notennamen, Lage von Violin- und
//     Bassschlüssel, Reihenfolge der Vorzeichen und ihre Höhe in der Vorzeichnung.
//   tonal 6 (Musiktheorie-Bibliothek, MIT): Dur-Tonart zu jeder Vorzeichnung; die Tonleiter dieser Tonart muss
//     genau die Vorzeichen haben, die LilyPond nennt (Gegenprüfung zweier unabhängiger Quellen).
//   SMuFL 1.4 (Standard für Notenschriften, W3C): Zeichennummern.
//   Bravura 1.482 (Notenschrift von Steinberg, SIL Open Font License 1.1): Form und Masse der Zeichen.
// Hier im Skript stehen nur Regeln, die Tonumfänge der Level (Wahl des Benutzers) und die Ausgabe.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
// opentype.js liest Schriftdateien (OTF). Typen dazu: scripts/lib/opentype.d.ts.
import opentype from 'opentype.js'
import { Key } from 'tonal'
import { USER_AGENT, literal, reportErrors } from './lib/wikidata.ts'
import type { Alteration, Clef, ClefId, KeySignature, LevelId, NoteRange, StaffNote } from '../src/games/notenlesen/types.ts'

const ROOT = join(import.meta.dirname, '..')
const DATA_OUTPUT = join(ROOT, 'src', 'data', 'musik', 'noten.ts')
const GLYPH_OUTPUT = join(ROOT, 'src', 'games', 'notenlesen', 'bravura.ts')

const LILYPOND = 'https://gitlab.com/lilypond/lilypond/-/raw/v2.26.0/'
const SMUFL = 'https://raw.githubusercontent.com/w3c/smufl/v1.4/metadata/glyphnames.json'
const BRAVURA = 'https://raw.githubusercontent.com/steinbergmedia/bravura/bravura-1.482/redist/'

/** Tonumfang je Level und Schlüssel in Helmholtz-Schreibweise (Wahl des Benutzers, 2026-12-13). */
const LEVEL_RANGES: Record<LevelId, Record<ClefId, [string, string]>> = {
  einfach: { treble: ['c1', 'c3'], bass: ['C', 'c1'] },
  schwierig: { treble: ['e', 'e3'], bass: ['G1', 'g1'] },
}

/** Namen der Schlüssel bei LilyPond. */
const CLEF_NAMES: Record<ClefId, string> = { treble: 'treble', bass: 'bass' }
/** Schlüsselzeichen bei LilyPond → Zeichen in SMuFL. */
const CLEF_GLYPHS: Record<string, Clef['glyph']> = { 'clefs.G': 'gClef', 'clefs.F': 'fClef' }

/** Zeichen, die das Notenbild braucht (SMuFL-Namen). */
const GLYPH_NAMES = ['gClef', 'fClef', 'noteheadWhole', 'accidentalSharp', 'accidentalFlat'] as const
/** Linienstärken aus den Bravura-Metadaten. */
const ENGRAVING_KEYS = ['staffLineThickness', 'legerLineThickness', 'legerLineExtension'] as const

/** Bezeichnung der Vorzeichen bei LilyPond. */
const LILY_ALTERATIONS: Record<string, Alteration> = { FLAT: 'flat', NATURAL: 'natural', SHARP: 'sharp' }
const ALTERATIONS: Alteration[] = ['flat', 'natural', 'sharp']
/** Vorzeichen bei tonal (Note «F#», «Bb»). */
const TONAL_SIGNS: Record<string, Alteration> = { '#': 'sharp', b: 'flat', '': 'natural' }

const errors: string[] = []

async function download(url: string): Promise<Response> {
  const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`)
  return response
}

async function downloadText(url: string): Promise<string> {
  return (await download(url)).text()
}

// ---------- LilyPond lesen ----------

/** Scheme-Kommentare (ab «;» bis Zeilenende) entfernen. */
function stripComments(scheme: string): string {
  return scheme.replace(/;[^\n]*/g, '')
}

/** Der geklammerte Ausdruck, der bei `start` mit «(» beginnt. */
function balanced(text: string, start: number): string {
  let depth = 0
  for (let i = start; i < text.length; i++) {
    if (text[i] === '(') depth++
    if (text[i] === ')') depth--
    if (depth === 0) return text.slice(start, i + 1)
  }
  throw new Error('Klammer nicht geschlossen')
}

/** Notennamen einer Sprache aus `scm/define-note-names.scm`: Name → Stammton und Vorzeichen. */
function parseLanguage(file: string, language: string): Map<string, { step: number; alteration: string; octave: number }> {
  const text = stripComments(file)
  const start = text.indexOf(`(${language} . (`)
  if (start < 0) throw new Error(`Sprache ${language} nicht gefunden`)
  const block = balanced(text, start)
  const names = new Map<string, { step: number; alteration: string; octave: number }>()
  for (const match of block.matchAll(/\((\S+) \. ,\(ly:make-pitch (-?\d+) (\d) ([A-Z-]+)\)\)/g)) {
    names.set(match[1], { octave: Number(match[2]), step: Number(match[3]), alteration: match[4] })
  }
  return names
}

/**
 * Für jeden Stammton (0–6) und jedes Vorzeichen (♭, ♮, ♯) genau ein Name, sonst Fehler.
 * Ergebnis: names[alteration][step], z.B. names.sharp[3] = 'fis'.
 */
function namesByStep(language: string, entries: Map<string, { step: number; alteration: string; octave: number }>) {
  const result: Record<Alteration, string[]> = { flat: [], natural: [], sharp: [] }
  for (const [name, pitch] of entries) {
    const alteration = LILY_ALTERATIONS[pitch.alteration]
    if (!alteration) continue
    if (pitch.octave !== -1) errors.push(`${language} ${name}: Oktave ${pitch.octave} statt -1`)
    if (result[alteration][pitch.step] !== undefined) {
      errors.push(`${language}: zwei Namen für Stammton ${pitch.step} ${alteration}: ${result[alteration][pitch.step]}, ${name}`)
    }
    result[alteration][pitch.step] = name
  }
  for (const alteration of ALTERATIONS) {
    for (let step = 0; step < 7; step++) {
      if (!result[alteration][step]) errors.push(`${language}: kein Name für Stammton ${step} ${alteration}`)
    }
  }
  return result
}

/** Schlüssel aus `scm/parser-clef.scm`: Zeichen, Lage des Zeichens und Lage des c¹. */
function parseClef(file: string, name: string): Clef | undefined {
  const text = stripComments(file)
  const clef = text.match(new RegExp(`\\("${name}" \\. \\("([^"]+)" (-?\\d+) (-?\\d+)\\)\\)`))
  if (!clef) {
    errors.push(`Schlüssel ${name} nicht gefunden`)
    return undefined
  }
  const [, lilyGlyph, position, transposition] = clef
  if (transposition !== '0') errors.push(`Schlüssel ${name}: oktaviert (${transposition})`)
  const glyph = CLEF_GLYPHS[lilyGlyph]
  if (!glyph) errors.push(`Schlüssel ${name}: unbekanntes Zeichen ${lilyGlyph}`)
  // c0-pitch-alist: «position of the middle C» relativ zum Schlüsselzeichen.
  const c0 = text.match(new RegExp(`\\("${lilyGlyph.replaceAll('.', '\\.')}" \\. (-?\\d+)\\)`))
  if (!c0) {
    errors.push(`Lage des c¹ für ${lilyGlyph} nicht gefunden`)
    return undefined
  }
  return { glyph, glyphPosition: Number(position), middleC: Number(position) + Number(c0[1]) }
}

/** Reihenfolge der Vorzeichen aus `ly/engraver-init.ly` (keyAlterationOrder): Stammtöne für ♭ und ♯. */
function parseAlterationOrder(file: string): Record<'flat' | 'sharp', number[]> {
  const start = file.indexOf('keyAlterationOrder = #`(')
  if (start < 0) throw new Error('keyAlterationOrder nicht gefunden')
  const block = balanced(file, file.indexOf('(', start))
  const order: Record<'flat' | 'sharp', number[]> = { flat: [], sharp: [] }
  for (const match of block.matchAll(/\((\d)\s*\.\s*,([A-Z-]+)\s*\)/g)) {
    const alteration = LILY_ALTERATIONS[match[2]]
    if (alteration === 'flat' || alteration === 'sharp') order[alteration].push(Number(match[1]))
  }
  for (const alteration of ['flat', 'sharp'] as const) {
    const steps = order[alteration]
    if (steps.length !== 7 || new Set(steps).size !== 7) {
      errors.push(`Reihenfolge der Vorzeichen (${alteration}) unvollständig: ${steps.join(' ')}`)
    }
  }
  return order
}

/**
 * Höhe der Vorzeichen aus `scm/define-grobs.scm` (KeySignature: flat-positions, sharp-positions).
 * Laut LilyPond-Doku (define-grob-properties.scm): eine Angabe pro Schlüsselart, geordnet nach der Position, auf die
 * der Schlüssel das c setzt (Position modulo 7). Eine einzelne Zahl heisst: Vorzeichen in der Oktave, die bei
 * dieser Position endet.
 */
function parseKeyPositions(file: string): Record<'flat' | 'sharp', number[]> {
  const text = stripComments(file)
  const start = text.indexOf('(KeySignature')
  if (start < 0) throw new Error('KeySignature nicht gefunden')
  const block = balanced(text, start)
  const result: Record<'flat' | 'sharp', number[]> = { flat: [], sharp: [] }
  for (const alteration of ['flat', 'sharp'] as const) {
    const match = block.match(new RegExp(`\\(${alteration}-positions \\. \\(([^()]*)\\)\\)`))
    const values = match ? match[1].trim().split(/\s+/).map(Number) : []
    if (values.length !== 7 || values.some((value) => !Number.isInteger(value))) {
      errors.push(`${alteration}-positions: 7 ganze Zahlen erwartet, gefunden: ${match?.[1] ?? 'nichts'}`)
    }
    result[alteration] = values
  }
  return result
}

/** Position des Vorzeichens für Stammton `step`: in der Oktave [highest − 6, highest] (siehe parseKeyPositions). */
function keyPosition(step: number, clef: Clef, highestByClef: number[]): number {
  const highest = highestByClef[mod(clef.middleC, 7)]
  for (let position = highest - 6; position <= highest; position++) {
    if (mod(position - clef.middleC, 7) === step) return position
  }
  throw new Error('unerreichbar')
}

function mod(a: number, b: number): number {
  return ((a % b) + b) % b
}

// ---------- Noten und Tonumfänge ----------

interface Pitch {
  step: number
  /** Oktave wie bei LilyPond: 0 = eingestrichen (c¹), -1 = klein (c), -2 = gross (C), -3 = Kontra (C₁). */
  octave: number
}

/**
 * Helmholtz-Schreibweise → Tonhöhe. Kleinbuchstabe mit Zahl n: n-gestrichen (c1 = c¹); ohne Zahl: kleine Oktave.
 * Grossbuchstabe ohne Zahl: grosse Oktave (C); mit Zahl n: n Oktaven tiefer (C1 = Kontra-C).
 */
function parseHelmholtz(text: string, naturalNames: string[]): Pitch | undefined {
  const match = text.match(/^([a-zA-Z])(\d?)$/)
  const step = match ? naturalNames.indexOf(match[1].toLowerCase()) : -1
  if (!match || step < 0) {
    errors.push(`Unbekannte Note ${text}`)
    return undefined
  }
  const n = match[2] === '' ? 0 : Number(match[2])
  const lower = match[1] === match[1].toLowerCase()
  return { step, octave: lower ? n - 1 : -2 - n }
}

function helmholtz(pitch: Pitch, naturalNames: string[]): string {
  const name = naturalNames[pitch.step]
  if (pitch.octave >= 0) return `${name}${pitch.octave + 1}`
  if (pitch.octave === -1) return name
  if (pitch.octave === -2) return name.toUpperCase()
  return `${name.toUpperCase()}${-2 - pitch.octave}`
}

function noteRange(clef: Clef, [from, to]: [string, string], naturalNames: string[]): NoteRange {
  const low = parseHelmholtz(from, naturalNames)
  const high = parseHelmholtz(to, naturalNames)
  const notes: StaffNote[] = []
  if (low && high) {
    for (let index = low.octave * 7 + low.step; index <= high.octave * 7 + high.step; index++) {
      const pitch = { step: mod(index, 7), octave: Math.floor(index / 7) }
      const id = helmholtz(pitch, naturalNames)
      notes.push({ id, step: pitch.step, position: clef.middleC + index })
    }
    if (notes.length < 2) errors.push(`Tonumfang ${from}–${to} ist leer`)
    if (notes[0]?.id !== from || notes.at(-1)?.id !== to) errors.push(`Tonumfang ${from}–${to} falsch umgerechnet`)
  }
  return { from, to, notes }
}

// ---------- Tonarten (tonal) ----------

/** Name der Dur-Tonart zur Vorzeichnung und Gegenprüfung mit der LilyPond-Reihenfolge. */
function majorKeyName(
  alteration: Alteration,
  steps: number[],
  englishNaturals: string[],
  german: Record<Alteration, string[]>,
): string {
  const signature = alteration === 'sharp' ? '#'.repeat(steps.length) : alteration === 'flat' ? 'b'.repeat(steps.length) : ''
  const tonic = Key.majorTonicFromKeySignature(signature)
  const label = `${steps.length} ${alteration}`
  if (!tonic) {
    errors.push(`tonal kennt keine Dur-Tonart mit ${label}`)
    return '?'
  }
  // Welche Töne der Dur-Tonleiter haben laut tonal ein Vorzeichen?
  const altered: number[] = []
  for (const note of Key.majorKey(tonic).scale) {
    const parsed = parseTonal(note, englishNaturals)
    if (!parsed) {
      errors.push(`tonal: unerwartete Note ${note} in ${tonic}-Dur`)
      continue
    }
    if (parsed.alteration !== 'natural') {
      if (parsed.alteration !== alteration) errors.push(`tonal: ${note} passt nicht zur Vorzeichnung ${label}`)
      altered.push(parsed.step)
    }
  }
  const expected = [...steps].sort().join(',')
  if ([...altered].sort().join(',') !== expected) {
    errors.push(`${label}: tonal (${tonic}-Dur) hat Vorzeichen bei ${altered.join(',')}, LilyPond bei ${expected}`)
  }
  const parsedTonic = parseTonal(tonic, englishNaturals)
  if (!parsedTonic) {
    errors.push(`tonal: unerwarteter Grundton ${tonic}`)
    return '?'
  }
  const name = german[parsedTonic.alteration][parsedTonic.step]
  return `${name[0].toUpperCase()}${name.slice(1)}-Dur`
}

/** Note von tonal («F#», «Bb», «C») → Stammton und Vorzeichen. */
function parseTonal(note: string, englishNaturals: string[]): { step: number; alteration: Alteration } | undefined {
  const match = note.match(/^([A-G])(#|b|)$/)
  if (!match) return undefined
  const step = englishNaturals.indexOf(match[1].toLowerCase())
  return step < 0 ? undefined : { step, alteration: TONAL_SIGNS[match[2]] }
}

// ---------- Bravura ----------

interface GlyphOutline {
  d: string
  width: number
  /** Oberkante und Unterkante in Linienabständen, nach unten positiv (SVG). */
  top: number
  bottom: number
}

/**
 * Pfade der Zeichen in Linienabständen. SMuFL: 1 em = 4 Linienabstände. Ursprung des Zeichens: Schlüssel auf ihrer
 * Linie, Notenkopf und Vorzeichen auf der Höhe ihres Tons. y zeigt nach unten (SVG).
 */
async function loadGlyphs(): Promise<{ glyphs: Record<string, GlyphOutline>; engraving: Record<string, number>; copyright: string; version: string }> {
  const glyphNames = (await (await download(SMUFL)).json()) as Record<string, { codepoint: string }>
  const metadata = (await (await download(`${BRAVURA}Bravura.json`)).json()) as {
    fontVersion: string | number
    engravingDefaults: Record<string, number>
    glyphAdvanceWidths: Record<string, number>
    glyphBBoxes: Record<string, { bBoxNE: [number, number]; bBoxSW: [number, number] }>
  }
  const font = opentype.parse(await (await download(`${BRAVURA}otf/Bravura.otf`)).arrayBuffer())
  const license = await downloadText(`${BRAVURA}OFL.txt`)
  // Erster Absatz der Lizenz: Copyright-Vermerk (über zwei Zeilen).
  const copyright = license.trim().split(/\r?\n\s*\r?\n/)[0].split(/\s*\r?\n\s*/).join(' ')
  if (!copyright.startsWith('Copyright')) errors.push('Copyright-Vermerk von Bravura nicht gefunden')

  const glyphs: Record<string, GlyphOutline> = {}
  for (const name of GLYPH_NAMES) {
    const codepoint = glyphNames[name]?.codepoint
    const box = metadata.glyphBBoxes[name]
    const width = metadata.glyphAdvanceWidths[name]
    if (!codepoint || !box || width === undefined) {
      errors.push(`Zeichen ${name}: Angaben fehlen`)
      continue
    }
    const glyph = font.charToGlyph(String.fromCodePoint(parseInt(codepoint.slice(2), 16)))
    if (!glyph || glyph.index === 0) {
      errors.push(`Zeichen ${name} (${codepoint}) fehlt in Bravura.otf`)
      continue
    }
    const path = glyph.getPath(0, 0, 4)
    const bounds = path.getBoundingBox()
    // Gegenprüfung: Umriss aus der Schriftdatei und Masse aus den Metadaten müssen zusammenpassen.
    const expected = [box.bBoxSW[0], -box.bBoxNE[1], box.bBoxNE[0], -box.bBoxSW[1]]
    const actual = [bounds.x1, bounds.y1, bounds.x2, bounds.y2]
    if (actual.some((value, i) => Math.abs(value - expected[i]) > 0.02)) {
      errors.push(`Zeichen ${name}: Umriss ${actual.join(',')} passt nicht zu den Metadaten ${expected.join(',')}`)
    }
    glyphs[name] = { d: path.toPathData(3), width, top: -box.bBoxNE[1], bottom: -box.bBoxSW[1] }
  }

  const engraving: Record<string, number> = {}
  for (const key of ENGRAVING_KEYS) {
    const value = metadata.engravingDefaults[key]
    if (typeof value !== 'number') errors.push(`Bravura: ${key} fehlt`)
    engraving[key] = value
  }
  return { glyphs, engraving, copyright, version: String(metadata.fontVersion) }
}

// ---------- Ausgabe ----------

function renderData(
  german: Record<Alteration, string[]>,
  clefs: Record<ClefId, Clef>,
  keySignatures: KeySignature[],
  levels: Record<LevelId, Record<ClefId, NoteRange>>,
): string {
  const today = new Date().toISOString().slice(0, 10)
  const names = ALTERATIONS.map((alteration) => `  ${alteration}: [${german[alteration].map(literal).join(', ')}],`).join('\n')
  const clefLines = (Object.keys(clefs) as ClefId[])
    .map((id) => `  ${id}: { glyph: ${literal(clefs[id].glyph)}, glyphPosition: ${clefs[id].glyphPosition}, middleC: ${clefs[id].middleC} },`)
    .join('\n')
  const keyLines = keySignatures
    .map(
      (key) =>
        `  { id: ${literal(key.id)}, alteration: ${literal(key.alteration)}, count: ${key.count}, majorKey: ${literal(key.majorKey)}, ` +
        `steps: [${key.steps.join(', ')}], positions: { treble: [${key.positions.treble.join(', ')}], bass: [${key.positions.bass.join(', ')}] } },`,
    )
    .join('\n')
  const levelLines = (Object.keys(levels) as LevelId[])
    .map((level) => {
      const ranges = (Object.keys(levels[level]) as ClefId[])
        .map((clef) => {
          const range = levels[level][clef]
          const notes = range.notes
            .map((note) => `{ id: ${literal(note.id)}, step: ${note.step}, position: ${note.position} }`)
            .join(',\n        ')
          return `    ${clef}: {\n      from: ${literal(range.from)},\n      to: ${literal(range.to)},\n      notes: [\n        ${notes},\n      ],\n    },`
        })
        .join('\n')
      return `  ${level}: {\n${ranges}\n  },`
    })
    .join('\n')

  return `// Automatisch erzeugt von scripts/import-noten.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:noten\` neu erzeugen.
// Fakten: LilyPond 2.26.0 (Notennamen, Schlüssel, Vorzeichen) und tonal (Dur-Tonarten), siehe \`NOTE_SOURCES\`.
// Positionen: halbe Linienabstände ab der Mittellinie, nach oben positiv (siehe types.ts).

// Import mit .ts-Endung, damit auch Skripte diese Datei direkt laden können.
import type { Alteration, Clef, ClefId, KeySignature, LevelId, NoteRange } from '../../games/notenlesen/types.ts'

export const NOTE_SOURCES = [
  { label: 'LilyPond 2.26.0', url: 'https://gitlab.com/lilypond/lilypond/-/tree/v2.26.0' },
  { label: 'tonal', url: 'https://github.com/tonaljs/tonal' },
]

/** Deutsche Notennamen je Vorzeichen und Stammton (0–6 = c d e f g a h). */
export const NOTE_NAMES: Record<Alteration, string[]> = {
${names}
}

export const CLEFS: Record<ClefId, Clef> = {
${clefLines}
}

/** Alle Dur-Vorzeichnungen, zuerst die ohne Vorzeichen. */
export const KEY_SIGNATURES: KeySignature[] = [
${keyLines}
]

/** Tonumfang je Level und Schlüssel. */
export const LEVELS: Record<LevelId, Record<ClefId, NoteRange>> = {
${levelLines}
}
`
}

function renderGlyphs(
  glyphs: Record<string, GlyphOutline>,
  engraving: Record<string, number>,
  copyright: string,
  version: string,
): string {
  const today = new Date().toISOString().slice(0, 10)
  const glyphLines = GLYPH_NAMES.map((name) => {
    const glyph = glyphs[name]
    return `  ${name}: {\n    width: ${glyph.width},\n    top: ${glyph.top},\n    bottom: ${glyph.bottom},\n    d: ${literal(glyph.d)},\n  },`
  }).join('\n')
  const engravingLines = ENGRAVING_KEYS.map((key) => `  ${key}: ${engraving[key]},`).join('\n')

  return `// Automatisch erzeugt von scripts/import-noten.ts am ${today}.
// Nicht von Hand ändern: Skript anpassen und mit \`npm run import:noten\` neu erzeugen.
//
// Zeichen aus der Notenschrift Bravura ${version}: https://github.com/steinbergmedia/bravura
// ${copyright}
// Lizenz: SIL Open Font License 1.1, https://openfontlicense.org
//
// Masse in Linienabständen, y nach unten. Ursprung: Schlüssel auf ihrer Linie (G- bzw. F-Linie), Notenkopf und
// Vorzeichen auf der Höhe ihres Tons. \`top\` und \`bottom\`: Ober- und Unterkante.

export type GlyphId = ${GLYPH_NAMES.map(literal).join(' | ')}

export interface Glyph {
  width: number
  top: number
  bottom: number
  d: string
}

export const GLYPHS: Record<GlyphId, Glyph> = {
${glyphLines}
}

/** Linienstärken und Überstand der Hilfslinien aus den Bravura-Metadaten. */
export const ENGRAVING = {
${engravingLines}
}
`
}

// ---------- Hauptprogramm ----------

async function main() {
  console.log('Lade LilyPond, SMuFL und Bravura …')
  const [noteNames, parserClef, engraverInit, defineGrobs] = await Promise.all(
    ['scm/define-note-names.scm', 'scm/parser-clef.scm', 'ly/engraver-init.ly', 'scm/define-grobs.scm'].map((file) =>
      downloadText(LILYPOND + file),
    ),
  )

  const german = namesByStep('deutsch', parseLanguage(noteNames, 'deutsch'))
  // Englisch nur, um die Noten von tonal («F#», «Bb») zu lesen. LilyPond kennt dort auch Langformen («f-sharp»).
  const english = new Map([...parseLanguage(noteNames, 'english')].filter(([name]) => name.length <= 2))
  const englishNaturals = namesByStep('english', english).natural
  const naturals = german.natural

  const clefs = {} as Record<ClefId, Clef>
  for (const id of ['treble', 'bass'] as ClefId[]) {
    const clef = parseClef(parserClef, CLEF_NAMES[id])
    if (clef) clefs[id] = clef
  }

  const order = parseAlterationOrder(engraverInit)
  const highest = parseKeyPositions(defineGrobs)

  const keySignatures: KeySignature[] = []
  if (errors.length === 0) {
    keySignatures.push({
      id: '0',
      alteration: 'natural',
      count: 0,
      majorKey: majorKeyName('natural', [], englishNaturals, german),
      steps: [],
      positions: { treble: [], bass: [] },
    })
    for (const alteration of ['sharp', 'flat'] as const) {
      for (let count = 1; count <= 7; count++) {
        const steps = order[alteration].slice(0, count)
        keySignatures.push({
          id: `${count}${alteration}`,
          alteration,
          count,
          majorKey: majorKeyName(alteration, steps, englishNaturals, german),
          steps,
          positions: {
            treble: steps.map((step) => keyPosition(step, clefs.treble, highest[alteration])),
            bass: steps.map((step) => keyPosition(step, clefs.bass, highest[alteration])),
          },
        })
      }
    }
  }

  const levels = {} as Record<LevelId, Record<ClefId, NoteRange>>
  if (errors.length === 0) {
    for (const level of Object.keys(LEVEL_RANGES) as LevelId[]) {
      levels[level] = {
        treble: noteRange(clefs.treble, LEVEL_RANGES[level].treble, naturals),
        bass: noteRange(clefs.bass, LEVEL_RANGES[level].bass, naturals),
      }
    }
  }

  const { glyphs, engraving, copyright, version } = await loadGlyphs()

  if (!reportErrors(errors)) return

  // Übersicht zum Nachprüfen.
  console.log('\nNotennamen:')
  for (const alteration of ALTERATIONS) console.log(`  ${alteration.padEnd(8)} ${german[alteration].join(' ')}`)
  console.log('\nSchlüssel (Positionen ab Mittellinie, Linien bei -4 -2 0 2 4):')
  for (const id of Object.keys(clefs) as ClefId[]) {
    console.log(`  ${id.padEnd(7)} ${clefs[id].glyph} auf ${clefs[id].glyphPosition}, c1 auf ${clefs[id].middleC}`)
  }
  console.log('\nVorzeichnungen:')
  for (const key of keySignatures) {
    const steps = key.steps.map((step) => german[key.alteration][step]).join(' ')
    console.log(`  ${key.majorKey.padEnd(8)} ${steps.padEnd(28)} Violin ${key.positions.treble.join(' ').padEnd(16)} Bass ${key.positions.bass.join(' ')}`)
  }
  console.log('\nTonumfänge:')
  for (const level of Object.keys(levels) as LevelId[]) {
    for (const clef of ['treble', 'bass'] as ClefId[]) {
      const { from, to, notes } = levels[level][clef]
      console.log(`  ${level.padEnd(10)} ${clef.padEnd(7)} ${from} (${notes[0].position}) bis ${to} (${notes.at(-1)!.position}), ${notes.length} Noten`)
    }
  }

  await mkdir(dirname(DATA_OUTPUT), { recursive: true })
  await writeFile(DATA_OUTPUT, renderData(german, clefs, keySignatures, levels), 'utf8')
  await writeFile(GLYPH_OUTPUT, renderGlyphs(glyphs, engraving, copyright, version), 'utf8')
  console.log(`\nGeschrieben: ${DATA_OUTPUT}\n             ${GLYPH_OUTPUT}`)
}

await main()
