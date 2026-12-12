// Tolerante Prüfung eingetippter Antworten.
//
// Egal sind: Gross-/Kleinschreibung, Leerzeichen am Rand und doppelte Leerzeichen, Bindestrich
// statt Leerzeichen, ß statt ss und Akzente («Reykjavik» für «Reykjavík»). Umlaute dürfen auch
// als ae/oe/ue geschrieben werden («Oesterreich»).

import type { AnswerResult } from './quiz'

const COMBINING_MARKS = /[̀-ͯ]/g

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

/** Zwei Vergleichsformen: Umlaut ohne Punkte (ö → o) und als Doppellaut (ö → oe). */
function variants(text: string): string[] {
  const simple = simplify(text)
  const digraphs = simple.replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue')
  return [stripMarks(simple), stripMarks(digraphs)]
}

export function checkTypedAnswer(input: string, expected: string): AnswerResult {
  const given = input.trim()
  const exact = simplify(given) === simplify(expected)
  const accepted = variants(expected)
  const correct = given !== '' && variants(given).some((form) => accepted.includes(form))
  return { given, correct, exact: correct && exact }
}
