// Exam mode for practice-test papers: one timer for the whole paper, answers hidden until
// the learner submits, then every question is marked together and converted to a band.
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import type { ExamPaper, Question } from '../content/types'
import { normalise } from './gamify'

export type ExamMode = 'idle' | 'running' | 'submitted'

type ExamState = {
  paper: ExamPaper
  mode: ExamMode
  /** Points per quiz, filled in as each quiz marks itself after submitting. */
  scores: Record<string, { points: number; max: number }>
  report: (quizId: string, points: number, max: number) => void
  /** Live count of answered questions, per quiz. */
  answered: Record<string, number>
  setAnswered: (quizId: string, n: number) => void
}

const ExamContext = createContext<ExamState | null>(null)

/** The exam this quiz belongs to, or null in a normal lesson. */
export const useExam = () => useContext(ExamContext)

export function ExamProvider({ paper, mode, children }: { paper: ExamPaper; mode: ExamMode; children: ReactNode }) {
  const [scores, setScores] = useState<ExamState['scores']>({})
  const [answered, setAnsweredState] = useState<Record<string, number>>({})
  const report = useCallback((quizId: string, points: number, max: number) => setScores((s) => ({ ...s, [quizId]: { points, max } })), [])
  const last = useRef<Record<string, number>>({})
  const setAnswered = useCallback((quizId: string, n: number) => {
    if (last.current[quizId] === n) return
    last.current[quizId] = n
    setAnsweredState((s) => ({ ...s, [quizId]: n }))
  }, [])
  const value = useMemo(() => ({ paper, mode, scores, report, answered, setAnswered }), [paper, mode, scores, report, answered, setAnswered])
  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>
}

/**
 * Exam marks for one question. "Choose TWO letters" questions are worth one mark per letter, as in
 * the real test; picking extra letters cancels out correct ones.
 */
export function examPoints(q: Question, a: unknown): { points: number; max: number } {
  switch (q.kind) {
    case 'multi': {
      const got = Array.isArray(a) ? (a as number[]) : []
      const right = got.filter((x) => q.answer.includes(x)).length
      const extra = Math.max(0, got.length - q.answer.length)
      return { points: Math.max(0, right - extra), max: q.answer.length }
    }
    case 'gap':
      return { points: typeof a === 'string' && q.accept.some((x) => normalise(x) === normalise(a)) ? 1 : 0, max: 1 }
    default:
      return { points: a === q.answer ? 1 : 0, max: 1 }
  }
}

// Raw score → band. Based on the conversion tables IELTS publishes as a guide; these vary
// slightly from test to test, so the result is an estimate.
const LISTENING: [number, number][] = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]]
const ACADEMIC: [number, number][] = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]]
const GENERAL: [number, number][] = [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5], [0, 0]]

export function bandFromRaw(paper: ExamPaper, raw: number, max = 40) {
  const scaled = max === 40 ? raw : Math.round((raw / max) * 40)
  const table = paper.paper === 'listening' ? LISTENING : paper.module === 'general' ? GENERAL : ACADEMIC
  return table.find(([min]) => scaled >= min)![1]
}
