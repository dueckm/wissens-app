// Tolerante Prüfung eingetippter Antworten.
//
// Egal sind: Gross-/Kleinschreibung, Leerzeichen am Rand und doppelte Leerzeichen, Bindestrich
// statt Leerzeichen, Punkte («St Gallen»), ß statt ss und Akzente («Reykjavik» für «Reykjavík»).
// Umlaute dürfen auch als ae/oe/ue geschrieben werden («Oesterreich»).
// Mehrere gleichwertige Lösungen stehen mit « / » getrennt («Herisau / Trogen»): Jede zählt auch allein.

import type { AnswerResult } from './quiz'

const COMBINING_MARKS = /[̀-ͯ]/g
const ALTERNATIVE_SEPARATOR = ' / '

/** Kleinbuchstaben, ss statt ß, Bindestriche als Leerzeichen, Leerzeichen zusammengefasst. */
function simplify(text: string): string {
  return text
    .normalize('NFC')
    .toLocaleLowerCase('de')
    .replaceAll('ß', 'ss')
    .replace(/[-‐‑–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function stripMarks(text: string): string {
  return text.normalize('NFD').replace(COMBINING_MARKS, '')
}

/** Zwei Vergleichsformen: Umlaut ohne Punkte (ö → o) und als Doppellaut (ö → oe); Punkte zählen nicht. */
function variants(text: string): string[] {
  const simple = simplify(text.replaceAll('.', ' '))
  const digraphs = simple.replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue')
  return [stripMarks(simple), stripMarks(digraphs)]
}

/** Die ganze Lösung und, falls sie aus mehreren besteht, jede einzeln. */
function solutions(expected: string): string[] {
  const parts = expected.split(ALTERNATIVE_SEPARATOR).map((part) => part.trim())
  return parts.length > 1 ? [expected, ...parts] : [expected]
}

export function checkTypedAnswer(input: string, expected: string): AnswerResult {
  const given = input.trim()
  const options = solutions(expected)
  const exact = options.some((option) => simplify(given) === simplify(option))
  const accepted = options.flatMap(variants)
  const correct = given !== '' && variants(given).some((form) => accepted.includes(form))
  return { given, correct, exact: correct && exact }
}
