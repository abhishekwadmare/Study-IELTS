import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import type { Block, ExamPaper as Paper } from '../content/types'
import { ExamProvider, bandFromRaw, useExam, type ExamMode } from '../lib/exam'
import { useAuth } from '../lib/auth'
import { isDryRun } from '../lib/progress'
import { supabase } from '../lib/supabase'
import { sfx } from '../lib/sounds'
import { LessonBlocks } from './LessonBlocks'
import { Button, Inline, cx } from './ui'
import { fireConfetti } from './Celebrations'

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const RULES: Record<Paper['paper'], string[]> = {
  listening: [
    'There are four sections and 40 questions. Each recording is played **once**: press play when you reach each section.',
    'Read the questions for each section before you play its recording.',
    'Answers are only marked when you submit, so you won’t see right or wrong as you go.',
    'Check your spelling: misspelt answers are marked wrong.',
  ],
  reading: [
    'There are three passages and 40 questions. Spend about **20 minutes** on each passage.',
    'Use the 📄 Passage button to keep the text open beside the questions.',
    'Answers are only marked when you submit, so you won’t see right or wrong as you go.',
    'Copy words from the passage exactly when a question asks for words from the text.',
  ],
}

/** A timed practice-test paper: rules → running with a countdown → submitted with a band score. */
export function ExamPaper({
  paper,
  blocks,
  lessonId,
  quizIds,
  accent,
  mode,
  setMode,
}: {
  paper: Paper
  blocks: Block[]
  lessonId: string
  quizIds: string[]
  accent: string
  mode: ExamMode
  setMode: (m: ExamMode) => void
}) {
  const [endsAt, setEndsAt] = useState(0)
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (mode !== 'running') return
    const t = setInterval(() => setNow(Date.now()), 500)
    // Leaving mid-test loses the answers, so ask first.
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => {
      clearInterval(t)
      window.removeEventListener('beforeunload', warn)
    }
  }, [mode])

  const left = Math.max(0, (endsAt - now) / 1000)
  useEffect(() => {
    if (mode === 'running' && endsAt && left <= 0) submit()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, left, endsAt])

  const start = () => {
    setEndsAt(Date.now() + paper.minutes * 60_000)
    setNow(Date.now())
    setMode('running')
    window.scrollTo({ top: 0 })
  }
  function submit() {
    setMode('submitted')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (mode === 'idle') {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-surface p-6 shadow-sm ring-1 ring-line/10 sm:p-8">
        <p className="text-4xl" aria-hidden>
          {paper.paper === 'listening' ? '🎧' : '📖'}
        </p>
        <h2 className="mt-3 text-2xl font-extrabold">
          {paper.minutes}-minute {paper.paper === 'listening' ? 'Listening' : 'Reading'} test
        </h2>
        <p className="mt-1 text-sm text-ink-soft/80">Find a quiet place{paper.paper === 'listening' ? ' and use headphones if you can' : ''}. The timer starts when you press start.</p>
        <ul className="mt-5 space-y-2 text-[15px]">
          {RULES[paper.paper].map((r) => (
            <li key={r} className="flex gap-2">
              <span style={{ color: accent }}>●</span>
              <span>
                <Inline text={r} />
              </span>
            </li>
          ))}
        </ul>
        <Button size="lg" className="mt-6" onClick={start} style={{ background: accent }}>
          ▶ Start the test
        </Button>
      </motion.div>
    )
  }

  return (
    <ExamProvider paper={paper} mode={mode}>
      <ExamBar paper={paper} left={left} mode={mode} quizIds={quizIds} lessonId={lessonId} accent={accent} onSubmit={submit} />
      <LessonBlocks blocks={blocks} accent={accent} lessonId={lessonId} />
      {mode === 'running' && (
        <div className="mt-8 rounded-2xl bg-line/[0.04] p-5 text-center">
          <p className="text-sm text-ink-soft/80">Finished? Check your answers, then submit the whole paper.</p>
          <Button className="mt-3" onClick={() => confirmSubmit(submit)} style={{ background: accent }}>
            Submit answers
          </Button>
        </div>
      )}
    </ExamProvider>
  )
}

function confirmSubmit(submit: () => void) {
  if (window.confirm('Submit your answers? You can’t change them afterwards.')) submit()
}

function ExamBar({
  paper,
  left,
  mode,
  quizIds,
  lessonId,
  accent,
  onSubmit,
}: {
  paper: Paper
  left: number
  mode: ExamMode
  quizIds: string[]
  lessonId: string
  accent: string
  onSubmit: () => void
}) {
  const exam = useExam()!
  const { profile } = useAuth()
  const userId = profile?.status === 'approved' && !isDryRun() ? profile.id : null
  const answered = Object.values(exam.answered).reduce((a, b) => a + b, 0)
  const all = quizIds.every((id) => exam.scores[id])
  const raw = Object.values(exam.scores).reduce((a, b) => a + b.points, 0)
  const max = Object.values(exam.scores).reduce((a, b) => a + b.max, 0)
  const band = all ? bandFromRaw(paper, raw, max) : null
  const saved = useRef(false)

  useEffect(() => {
    if (band === null || saved.current) return
    saved.current = true
    if (band >= 7) fireConfetti(180)
    sfx.complete()
    if (userId) void supabase.from('self_assessments').insert({ user_id: userId, task_id: `exam:${lessonId}`, response: `${raw}/${max}`, checklist: exam.scores, band })
  }, [band, userId, lessonId, raw, max, exam.scores])

  if (mode === 'running') {
    return (
      <div className="sticky top-16 z-20 -mx-1 mb-4 flex items-center gap-3 rounded-2xl bg-surface/95 px-4 py-3 shadow-md ring-1 ring-line/10 backdrop-blur">
        <span className={cx('rounded-full px-3 py-1 font-mono text-lg font-extrabold tabular-nums', left < 300 ? 'bg-rose-100 text-rose-700' : 'bg-line/5')} aria-live="off">
          ⏱ {mmss(left)}
        </span>
        <span className="text-sm text-ink-soft/80">{answered} answered</span>
        <Button size="sm" className="ml-auto" onClick={() => confirmSubmit(onSubmit)} style={{ background: accent }}>
          Submit
        </Button>
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-white">
      <p className="text-sm text-white/80">{paper.paper === 'listening' ? 'Listening' : 'Reading'} result</p>
      {band === null ? (
        <p className="mt-2 text-lg font-bold">Marking…</p>
      ) : (
        <>
          <div className="mt-1 flex flex-wrap items-end gap-x-6 gap-y-2">
            <p>
              <span className="text-5xl font-extrabold">{raw}</span>
              <span className="text-xl text-white/70"> / {max}</span>
            </p>
            <p className="pb-1">
              <span className="text-sm text-white/70">Estimated band </span>
              <span className="text-3xl font-extrabold" style={{ color: '#ffd166' }}>
                {band}
              </span>
            </p>
          </div>
          <p className="mt-2 text-xs text-white/70">
            {userId ? 'Saved to your account.' : 'Preview mode: not saved.'} Band conversion is a guide: real tests adjust it slightly for difficulty. Scroll down to see each answer.
          </p>
        </>
      )}
    </motion.div>
  )
}
