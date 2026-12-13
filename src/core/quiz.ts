// Quiz-Logik für alle Sammlungen: eine Runde zusammenstellen und Antwortvorschläge erzeugen.
// Reine Funktionen ohne React, damit jeder Spielmodus sie nutzen kann.

import type { Collection, CollectionMap, Item, ModeId } from './types'

/** Eine Frage innerhalb einer Runde. */
export interface Question {
  item: Item
  /** Was gezeigt wird, z.B. «Schweiz». */
  prompt: string
  /** Die richtige Antwort, z.B. «Bern» (im Kartenmodus: der Name der gesuchten Fläche). */
  answer: string
  /** Antwortvorschläge (nur bei Multiple Choice, sonst leer). */
  choices: string[]
}

/** Ergebnis einer beantworteten Frage. */
export interface AnswerResult {
  /** Was die spielende Person gewählt oder eingetippt hat (im Kartenmodus: der erste Klick). */
  given: string
  /** Richtig beim ersten Versuch. */
  correct: boolean
  /** false, wenn die Antwort zwar zählt, aber anders geschrieben ist (z.B. «Reykjavik»). */
  exact: boolean
  /** Nur Kartenmodus: Anzahl Klicks auf falsche Flächen. */
  wrongClicks?: number
}

export interface RoundSettings {
  /** ID der Fragestellung (bei Modus Karte: ID der Kartenfrage). */
  questionTypeId: string
  mode: ModeId
  /** Anzahl Fragen (höchstens so viele, wie die Sammlung Einträge hat). */
  length: number
}

/** Was für die gewählte Fragestellung gezeigt und gefragt wird, unabhängig vom Modus. */
export interface ResolvedQuestion {
  label: string
  promptField: string
  answerField: string
  /** Nur Kartenmodus: Fläche oder Punkt anklicken. */
  target?: MapTarget
}

/** Kartenmodus: Was man anklickt, die Fläche des Eintrags oder einen seiner Punkte. */
export type MapTarget = 'area' | 'point'

/** Kartenmodus: Nach so vielen Fehlklicks wird das gesuchte Land gezeigt. */
export const MAX_WRONG_CLICKS = 3

/** Kartenmodus: beim ersten Klick gefunden, mit weiteren Versuchen gefunden oder nicht gefunden. */
export type MapOutcome = 'first' | 'retry' | 'missed'

export function mapOutcome(result: AnswerResult): MapOutcome {
  const wrong = result.wrongClicks ?? 0
  if (wrong === 0) return 'first'
  return wrong < MAX_WRONG_CLICKS ? 'retry' : 'missed'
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

/** Name des Kartenmodus einer Sammlung: «Karte» oder z.B. «Periodensystem». */
export function mapTitle(map: CollectionMap | undefined): string {
  return map?.title ?? 'Karte'
}

/** Die Fragestellungen, die ein Modus anbietet, mit Beschriftung wie «Land → Hauptstadt». */
export function questionChoices(collection: Collection, mode: ModeId): { id: string; title: string }[] {
  const label = (field: string) => collection.fieldLabels[field] ?? field
  if (mode === 'map') {
    // Punktfragen heissen «Hauptstadt → Punkt», damit sie sich von «Hauptstadt → Karte» (Land anklicken) abheben.
    const target = mapTitle(collection.map)
    return (collection.map?.questions ?? []).map((q) => ({
      id: q.id,
      title: `${label(q.promptField)} → ${q.target === 'point' ? 'Punkt' : target}`,
    }))
  }
  return collection.questions.map((q) => ({
    id: q.id,
    title: `${label(q.promptField)} → ${label(q.answerField)}`,
  }))
}

export function resolveQuestion(collection: Collection, settings: RoundSettings): ResolvedQuestion {
  if (settings.mode === 'map') {
    const mapQuestion = collection.map?.questions.find((q) => q.id === settings.questionTypeId)
    if (!collection.map || !mapQuestion) {
      throw new Error(`Kartenfrage «${settings.questionTypeId}» gibt es in «${collection.id}» nicht`)
    }
    const target = mapQuestion.target ?? 'area'
    return {
      label: mapQuestion.label,
      promptField: mapQuestion.promptField,
      // Punktfragen zeigen den Ort selbst (z.B. «Bern»); die Antwort ist dann derselbe Name.
      answerField: target === 'point' ? mapQuestion.promptField : collection.map.labelField,
      target,
    }
  }
  const questionType = collection.questions.find((q) => q.id === settings.questionTypeId)
  if (!questionType) {
    throw new Error(`Fragestellung «${settings.questionTypeId}» gibt es in «${collection.id}» nicht`)
  }
  return questionType
}

/** Richtige Antwort plus zufällige falsche aus derselben Sammlung, gemischt. */
export function makeChoices(collection: Collection, item: Item, answerField: string, count = 4): string[] {
  const answer = item.fields[answerField]
  const others = new Set(collection.items.map((other) => other.fields[answerField]).filter((v) => v !== answer))
  return shuffle([answer, ...shuffle([...others]).slice(0, count - 1)])
}

/** Stellt eine Runde zusammen: zufällige Einträge, bei Multiple Choice mit fertigen Vorschlägen. */
export function buildRound(collection: Collection, settings: RoundSettings): Question[] {
  const { promptField, answerField } = resolveQuestion(collection, settings)
  return shuffle(collection.items)
    .slice(0, settings.length)
    .map((item) => ({
      item,
      prompt: item.fields[promptField],
      answer: item.fields[answerField],
      choices: settings.mode === 'choice' ? makeChoices(collection, item, answerField) : [],
    }))
}
