// Quiz-Logik für alle Sammlungen: eine Runde zusammenstellen und Antwortvorschläge erzeugen.
// Reine Funktionen ohne React, damit jeder Spielmodus sie nutzen kann.

import type { Collection, Item, ModeId, QuestionType } from './types'

/** Eine Frage innerhalb einer Runde. */
export interface Question {
  item: Item
  /** Was gezeigt wird, z.B. «Schweiz». */
  prompt: string
  /** Die richtige Antwort, z.B. «Bern». */
  answer: string
  /** Antwortvorschläge (nur bei Multiple Choice, sonst leer). */
  choices: string[]
}

/** Ergebnis einer beantworteten Frage. */
export interface AnswerResult {
  /** Was die spielende Person gewählt oder eingetippt hat. */
  given: string
  correct: boolean
  /** false, wenn die Antwort zwar zählt, aber anders geschrieben ist (z.B. «Reykjavik»). */
  exact: boolean
}

export interface RoundSettings {
  questionTypeId: string
  mode: ModeId
  /** Anzahl Fragen (höchstens so viele, wie die Sammlung Einträge hat). */
  length: number
}

/** Gibt eine neu gemischte Kopie der Liste zurück (Fisher-Yates). */
export function shuffle<T>(list: readonly T[]): T[] {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function getQuestionType(collection: Collection, id: string): QuestionType {
  const questionType = collection.questions.find((q) => q.id === id)
  if (!questionType) throw new Error(`Fragestellung «${id}» gibt es in «${collection.id}» nicht`)
  return questionType
}

/** Richtige Antwort plus zufällige falsche aus derselben Sammlung, gemischt. */
export function makeChoices(
  collection: Collection,
  item: Item,
  questionType: QuestionType,
  count = 4,
): string[] {
  const answer = item.fields[questionType.answerField]
  const others = new Set(
    collection.items.map((other) => other.fields[questionType.answerField]).filter((v) => v !== answer),
  )
  return shuffle([answer, ...shuffle([...others]).slice(0, count - 1)])
}

/** Stellt eine Runde zusammen: zufällige Einträge, bei Multiple Choice mit fertigen Vorschlägen. */
export function buildRound(collection: Collection, settings: RoundSettings): Question[] {
  const questionType = getQuestionType(collection, settings.questionTypeId)
  return shuffle(collection.items)
    .slice(0, settings.length)
    .map((item) => ({
      item,
      prompt: item.fields[questionType.promptField],
      answer: item.fields[questionType.answerField],
      choices: settings.mode === 'choice' ? makeChoices(collection, item, questionType) : [],
    }))
}
