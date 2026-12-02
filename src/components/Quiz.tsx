import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Question, Quiz as QuizT } from '../content/types'
import { normalise } from '../lib/gamify'
import { useProgress } from '../lib/progress'
import { Button, Inline, cx } from './ui'
import { fireConfetti } from './Celebrations'
import { sfx } from '../lib/sounds'
import { examPoints, useExam } from '../lib/exam'

type Answer = number | number[] | string | undefined

function isCorrect(q: Question, a: Answer): boolean {
  switch (q.kind) {
    case 'choice':
    case 'match':
      return a === q.answer
    case 'multi': {
      const got = [...((a as number[]) ?? [])].sort()
      const want = [...q.answer].sort()
      return got.length === want.length && got.every((v, i) => v === want[i])
    }
    case 'gap':
      return typeof a === 'string' && q.accept.some((x) => normalise(x) === normalise(a))
  }
}

function correctText(q: Question): string {
  switch (q.kind) {
    case 'choice':
    case 'match':
      return q.options[q.answer]
    case 'multi':
      return q.answer.map((i) => q.options[i]).join(', ')
    case 'gap':
      return q.accept[0]
  }
}

export function Quiz({ quiz, accent = '#1e6fd9', onChecked }: { quiz: QuizT; accent?: string; onChecked?: (quizId: string) => void }) {
  const { recordQuiz, quizBest } = useProgress()
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [checked, setChecked] = useState(false)
  const [saving, setSaving] = useState(false)
  const best = quizBest.get(quiz.id)

  const results = useMemo(() => Object.fromEntries(quiz.questions.map((q) => [q.id, isCorrect(q, answers[q.id])])), [quiz, answers])
  const score = Object.values(results).filter(Boolean).length
  const max = quiz.questions.length
  const answered = quiz.questions.filter((q) => {
    const a = answers[q.id]
    return Array.isArray(a) ? a.length > 0 : a !== undefined && a !== ''
  }).length

  const set = (id: string, a: Answer) => !checked && setAnswers((s) => ({ ...s, [id]: a }))

  // Exam mode: no per-exercise checking; everything is marked when the paper is submitted.
  const exam = useExam()
  const examPts = useMemo(() => {
    const r = quiz.questions.map((q) => examPoints(q, answers[q.id]))
    return { points: r.reduce((a, b) => a + b.points, 0), max: r.reduce((a, b) => a + b.max, 0) }
  }, [quiz, answers])
  const setAnswered = exam?.setAnswered
  useEffect(() => setAnswered?.(quiz.id, answered), [setAnswered, quiz.id, answered])
  const markedRef = useRef(false)
  useEffect(() => {
    if (exam?.mode !== 'submitted' || markedRef.current) return
    markedRef.current = true
    exam.report(quiz.id, examPts.points, examPts.max)
    void check(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exam?.mode])

  const check = async (silent = false) => {
    setChecked(true)
    setSaving(true)
    if (silent) {
      // The exam bar celebrates once for the whole paper.
    } else if (score === max) {
      fireConfetti(100)
      sfx.correct()
    } else if (score >= max / 2) sfx.partial()
    else sfx.wrong()
    onChecked?.(quiz.id)
    try {
      await recordQuiz(quiz.id, score, max, answers)
    } finally {
      setSaving(false)
    }
  }

  const retry = () => {
    // Keep correct answers, clear wrong ones.
    setAnswers((s) => Object.fromEntries(Object.entries(s).filter(([id]) => results[id])))
    setChecked(false)
  }

  const usesLetters = quiz.questions.some((q) => q.kind === 'match' || q.kind === 'multi')

  return (
    <section id={`quiz-${quiz.id}`} className="my-6 scroll-mt-20 overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-line/8">
      <header className="flex items-start justify-between gap-3 border-b border-line/5 px-5 py-4" style={{ background: `${accent}0d` }}>
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold">
            <span className="grid h-7 w-7 place-items-center rounded-lg text-sm text-white" style={{ background: accent }}>
              ✓
            </span>
            {quiz.title}
          </h3>
          {quiz.instructions && <p className="mt-1.5 text-sm text-ink-soft/80"><Inline text={quiz.instructions} /></p>}
        </div>
        {best && !exam && (
          <span className="shrink-0 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-ink-soft ring-1 ring-line/10">
            Best {best.score}/{best.max}
          </span>
        )}
      </header>

      {usesLetters && quiz.optionBox && (
        <div className="mx-5 mt-4 rounded-xl bg-cam-50 p-4 text-sm ring-1 ring-cam-100">
          {quiz.optionBox.title && <p className="mb-2 font-semibold">{quiz.optionBox.title}</p>}
          <ul className="grid gap-1 sm:grid-cols-2">
            {quiz.optionBox.items.map((it) => (
              <li key={it}>
                <span className="font-bold">{it.slice(0, 1)}</span>
                {it.slice(1)}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ol className="divide-y divide-line/5">
        {quiz.questions.map((q, i) => (
          <QuestionRow
            key={q.id}
            q={q}
            n={i + 1}
            value={answers[q.id]}
            onChange={(a) => set(q.id, a)}
            checked={checked}
            correct={results[q.id]}
            accent={accent}
          />
        ))}
      </ol>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line/5 bg-line/[0.02] px-5 py-4">
        <>
          {checked ? (
            <motion.div key="score" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
              <motion.span
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className={cx(
                  'grid h-12 w-12 place-items-center rounded-full text-lg font-extrabold',
                  score === max ? 'bg-emerald-600 text-white' : score >= max / 2 ? 'bg-gold text-navy-950' : 'bg-rose-600 text-white',
                )}
              >
                {score}
              </motion.span>
              <div className="text-sm">
                <p className="font-bold">{score === max ? 'Perfect! 🎉' : score >= max / 2 ? 'Nice work! 💪' : 'Keep practising 🌱'}</p>
                <p className="text-ink-soft/80">
                  {score} of {max} correct
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.p key="count" className="text-sm text-ink-soft/80">
              {answered}/{max} answered
            </motion.p>
          )}
        </>
        {exam ? null : checked ? (
          score < max && (
            <Button variant="secondary" onClick={retry} disabled={saving}>
              ↻ Try the wrong ones again
            </Button>
          )
        ) : (
          <Button onClick={() => void check()} disabled={answered === 0} style={{ background: accent }}>
            Check answers
          </Button>
        )}
      </footer>
    </section>
  )
}

function QuestionRow({
  q,
  n,
  value,
  onChange,
  checked,
  correct,
  accent,
}: {
  q: Question
  n: number
  value: Answer
  onChange: (a: Answer) => void
  checked: boolean
  correct: boolean
  accent: string
}) {
  const state = checked ? (correct ? 'right' : 'wrong') : 'idle'
  // Show the book's own label (1, a, A…) in the badge and drop it from the start of the prompt.
  const { label, prompt } = splitLabel(q, n)
  const shown = { ...q, prompt } as Question
  return (
    <motion.li
      className={cx('px-5 py-4 transition-colors', state === 'right' && 'bg-emerald-50/70', state === 'wrong' && 'bg-rose-50/70')}
      animate={state === 'wrong' ? { x: [0, -6, 6, -4, 4, 0] } : {}}
      transition={{ duration: 0.4 }}
    >
      <div className="flex gap-3">
        <span
          className={cx(
            'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold',
            state === 'idle' && 'bg-line/5 text-ink-soft',
            state === 'right' && 'bg-emerald-500 text-white',
            state === 'wrong' && 'bg-rose-500 text-white',
          )}
        >
          {state === 'right' ? '✓' : state === 'wrong' ? '✕' : label}
        </span>
        <div className="min-w-0 flex-1">
          {q.kind === 'gap' ? (
            <GapPrompt q={shown as Extract<Question, { kind: 'gap' }>} value={(value as string) ?? ''} onChange={onChange} disabled={checked} state={state} />
          ) : (
            <p className="font-medium">
              <Inline text={prompt} />
            </p>
          )}

          {(q.kind === 'choice' || q.kind === 'multi') && (
            <div className={cx('mt-3 grid gap-2', q.options.every((o) => o.length < 14) && 'flex flex-wrap')}>
              {q.options.map((opt, i) => {
                const selected = q.kind === 'multi' ? ((value as number[]) ?? []).includes(i) : value === i
                const isAnswer = q.kind === 'multi' ? q.answer.includes(i) : q.answer === i
                return (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.97 }}
                    disabled={checked}
                    aria-pressed={selected}
                    onClick={() => {
                      if (q.kind === 'multi') {
                        const cur = (value as number[]) ?? []
                        onChange(cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i])
                      } else onChange(i)
                    }}
                    className={cx(
                      'flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm ring-1 transition disabled:cursor-default',
                      !checked && !selected && 'bg-surface ring-line/10 hover:bg-cam-50 hover:ring-cam-400',
                      !checked && selected && 'text-white ring-transparent',
                      checked && isAnswer && 'bg-emerald-500 text-white ring-emerald-500',
                      checked && selected && !isAnswer && 'bg-rose-100 text-rose-800 ring-rose-300 line-through',
                      checked && !selected && !isAnswer && 'bg-surface opacity-60 ring-line/10',
                    )}
                    style={!checked && selected ? { background: accent } : undefined}
                  >
                    <span
                      className={cx(
                        'grid h-6 w-6 shrink-0 place-items-center rounded-md text-xs font-bold',
                        selected || (checked && isAnswer) ? 'bg-white/25' : 'bg-line/5',
                      )}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    <Inline text={opt} />
                  </motion.button>
                )
              })}
            </div>
          )}

          {q.kind === 'match' && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {q.options.map((opt, i) => {
                const selected = value === i
                const isAnswer = q.answer === i
                return (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.9 }}
                    disabled={checked}
                    aria-pressed={selected}
                    aria-label={`${q.prompt.replace(/\*/g, '')}: ${opt}`}
                    onClick={() => onChange(i)}
                    className={cx(
                      'h-9 min-w-9 cursor-pointer rounded-lg px-2 text-sm font-bold ring-1 transition disabled:cursor-default',
                      !checked && !selected && 'bg-surface ring-line/10 hover:ring-cam-400',
                      !checked && selected && 'text-white ring-transparent',
                      checked && isAnswer && 'bg-emerald-500 text-white ring-emerald-500',
                      checked && selected && !isAnswer && 'bg-rose-100 text-rose-700 ring-rose-300 line-through',
                      checked && !selected && !isAnswer && 'opacity-40 ring-line/10',
                    )}
                    style={!checked && selected ? { background: accent } : undefined}
                  >
                    {opt}
                  </motion.button>
                )
              })}
            </div>
          )}

          <AnimatePresence>
            {checked && (!correct || q.explain) && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                <p className="mt-2 text-sm text-ink-soft">
                  {!correct && q.kind === 'gap' && (
                    <>
                      Answer: <strong className="text-emerald-700">{correctText(q)}</strong>{' '}
                    </>
                  )}
                  {q.explain && <span className="text-ink-soft/80">💡 {q.explain}</span>}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.li>
  )
}

function splitLabel(q: Question, n: number) {
  const id = q.id
  if (id.length > 3) return { label: String(n), prompt: q.prompt }
  const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`^(\\*\\*)?${esc}(\\*\\*)?[).:]?\\s+`)
  const m = q.prompt.match(re)
  if (m) return { label: id, prompt: q.prompt.slice(m[0].length) }
  // Prompt is only the label, e.g. "a)" or "1 {{blank}}".
  const bare = new RegExp(`^${esc}[).]?$`)
  if (bare.test(q.prompt.trim())) return { label: id, prompt: '' }
  // Only real book labels (1, 12, 3a, a, A) are shown; internal ids like "s1" fall back to the position.
  return { label: /^(\d{1,2}[a-z]?|[a-zA-Z])$/.test(id) ? id : String(n), prompt: q.prompt }
}

function GapPrompt({
  q,
  value,
  onChange,
  disabled,
  state,
}: {
  q: Extract<Question, { kind: 'gap' }>
  value: string
  onChange: (a: string) => void
  disabled: boolean
  state: 'idle' | 'right' | 'wrong'
}) {
  const [before, after = ''] = q.prompt.split('{{blank}}')
  const longest = Math.max(...q.accept.map((a) => a.length), 6)
  return (
    <p className="font-medium leading-9">
      <Inline text={before} />
      <input
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`Answer ${q.id}`}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className={cx(
          'mx-1 inline-block rounded-lg border-0 px-2 py-1 font-semibold outline-none ring-2 transition',
          state === 'idle' && 'bg-cam-50 ring-cam-100 focus:bg-surface focus:ring-cam-400',
          state === 'right' && 'bg-emerald-100 text-emerald-800 ring-emerald-400',
          state === 'wrong' && 'bg-rose-100 text-rose-800 ring-rose-300',
        )}
        style={{ width: `${Math.min(longest + 3, 30)}ch` }}
      />
      <Inline text={after} />
    </p>
  )
}
