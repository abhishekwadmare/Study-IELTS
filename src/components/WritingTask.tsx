import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { WritingTask as Task } from '../content/types'
import { useNote } from '../lib/notes'
import { useAuth } from '../lib/auth'
import { isDryRun } from '../lib/progress'
import { supabase } from '../lib/supabase'
import { sfx } from '../lib/sounds'
import { Button, Md, cx } from './ui'
import { fireConfetti } from './Celebrations'

/** Self-assessment checklists, paraphrasing the public IELTS Writing band descriptors. */
const FIRST: Record<Task['criteria'], { name: string; items: string[] }> = {
  task1: {
    name: 'Task Achievement',
    items: [
      'I wrote an overview sentence summarising the main trend(s)',
      'I reported all the key features, not every small detail',
      'I made comparisons where the data allowed',
      'Every figure I gave is accurate, with no opinions or reasons not in the data',
      'I wrote at least 150 words',
    ],
  },
  letter: {
    name: 'Task Achievement',
    items: [
      'I covered all three bullet points in the task',
      'The purpose of my letter is clear from the start',
      'My tone (formal or informal) fits the reader and stays consistent',
      'I used a suitable opening and closing for this kind of letter',
      'I wrote at least 150 words',
    ],
  },
  task2: {
    name: 'Task Response',
    items: [
      'I answered every part of the question',
      'My position is clear and consistent throughout',
      'Each main idea is supported with reasons or examples',
      'All my ideas are relevant to the question',
      'I wrote at least 250 words',
    ],
  },
}
const SHARED = [
  {
    name: 'Coherence & Cohesion',
    items: ['I used paragraphs, each with one clear main idea', 'I linked ideas with a variety of linking words, used correctly', 'Words like “this”, “these” and “it” clearly refer back to something'],
  },
  {
    name: 'Lexical Resource',
    items: ['I paraphrased instead of copying words from the question', 'I chose words accurately and avoided repeating the same ones', 'I checked my spelling'],
  },
  {
    name: 'Grammatical Range & Accuracy',
    items: ['I used a mix of simple and complex sentences', 'Most of my sentences have no grammar mistakes', 'My punctuation is correct'],
  },
]

const countWords = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0)

/** Rough band from how many checklist points a criterion meets (a guide, not an official score). */
function bandFor(ticked: number, total: number) {
  const r = total ? ticked / total : 0
  return r >= 1 ? 7.5 : r >= 0.8 ? 7 : r >= 0.6 ? 6.5 : r >= 0.4 ? 6 : r >= 0.2 ? 5.5 : 5
}

export function WritingTask({ task, accent }: { task: Task; accent: string }) {
  const draft = useNote(`write:${task.id}`)
  const { profile } = useAuth()
  const [stage, setStage] = useState<'write' | 'assess' | 'done'>('write')
  const [ticks, setTicks] = useState<Record<string, boolean>>({})
  const [timerEnd, setTimerEnd] = useState<number | null>(null)
  const [now, setNow] = useState(Date.now())
  const [saving, setSaving] = useState(false)
  const [attempts, setAttempts] = useState<number | null>(null)
  const words = countWords(draft.text)
  const groups = useMemo(() => [FIRST[task.criteria], ...SHARED], [task.criteria])
  const userId = profile?.status === 'approved' && !isDryRun() ? profile.id : null

  useEffect(() => {
    if (!timerEnd) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [timerEnd])

  useEffect(() => {
    if (!userId) return
    supabase
      .from('self_assessments')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('task_id', task.id)
      .then(({ count }) => setAttempts(count ?? 0))
  }, [userId, task.id])

  const left = timerEnd ? Math.max(0, Math.round((timerEnd - now) / 1000)) : null
  const bands = groups.map((g) => bandFor(g.items.filter((_, i) => ticks[`${g.name}:${i}`]).length, g.items.length))
  const overall = Math.round((bands.reduce((a, b) => a + b, 0) / bands.length) * 2) / 2

  const submit = async () => {
    setSaving(true)
    if (userId) {
      await supabase.from('self_assessments').insert({ user_id: userId, task_id: task.id, response: draft.text, checklist: ticks, band: overall })
      setAttempts((a) => (a ?? 0) + 1)
    }
    setSaving(false)
    setStage('done')
    if (overall >= 7) {
      fireConfetti(120)
      sfx.correct()
    } else sfx.partial()
  }

  return (
    <section id={`write-${task.id}`} className="my-6 scroll-mt-20 overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-line/10">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line/5 px-5 py-4" style={{ background: `${accent}12` }}>
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold">
            <span className="grid h-7 w-7 place-items-center rounded-lg text-sm text-white" style={{ background: accent }}>
              ✍
            </span>
            {task.title}
          </h3>
          <p className="mt-1 text-xs text-ink-soft/80">
            {task.minutes} minutes · at least {task.minWords} words{attempts ? ` · ${attempts} attempt${attempts > 1 ? 's' : ''} saved` : ''}
          </p>
        </div>
        {stage === 'write' && (
          <div className="flex items-center gap-2">
            {left !== null ? (
              <span className={cx('rounded-full px-3 py-1 font-mono text-sm font-bold tabular-nums', left < 120 ? 'bg-rose-100 text-rose-700' : 'bg-line/5')} aria-live="off">
                ⏱ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
              </span>
            ) : (
              <Button size="sm" variant="secondary" onClick={() => setTimerEnd(Date.now() + task.minutes * 60_000)}>
                ⏱ Start {task.minutes}-min timer
              </Button>
            )}
          </div>
        )}
      </header>

      <div className="px-5 py-4">
        <Md text={task.prompt} className="rounded-xl bg-line/[0.03] p-4 text-[15px] ring-1 ring-line/5" />

        <div className="mt-4">
          <textarea
            value={draft.text}
            onChange={(e) => draft.update(e.target.value)}
            readOnly={stage !== 'write'}
            rows={12}
            aria-label="Your answer"
            placeholder={draft.status === 'loading' ? 'Loading your draft…' : 'Write your answer here. It saves automatically.'}
            className="w-full rounded-xl bg-page p-4 font-[Georgia,serif] text-[15px] leading-relaxed text-ink outline-none ring-1 ring-line/10 placeholder:font-sans placeholder:text-ink-soft/70 focus:ring-2 focus:ring-cam-400 read-only:opacity-80"
          />
          <div className="mt-1 flex items-center justify-between text-xs">
            <span className={cx('font-semibold', words >= task.minWords ? 'text-emerald-700' : 'text-ink-soft/80')}>
              {words} / {task.minWords} words {words >= task.minWords && '✓'}
            </span>
            <span className="text-ink-soft/80" aria-live="polite">
              {draft.status === 'saving' ? 'Saving…' : draft.status === 'saved' ? '✓ Draft saved' : ''}
            </span>
          </div>
        </div>

        {stage === 'write' && (
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={() => setStage('assess')} disabled={words < 20} style={{ background: accent }}>
              Finish & self-assess →
            </Button>
            {left === 0 && <span className="self-center text-sm font-semibold text-rose-600">Time’s up! In the exam you’d stop here.</span>}
          </div>
        )}

        <AnimatePresence>
          {stage !== 'write' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
              <h4 className="font-extrabold">Check your answer honestly</h4>
              <p className="text-sm text-ink-soft/80">Tick each statement that is true for what you wrote. This mirrors how examiners mark.</p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {groups.map((g, gi) => (
                  <fieldset key={g.name} className="rounded-xl p-3 ring-1 ring-line/10">
                    <legend className="px-1 text-sm font-bold">
                      {g.name} <span className="font-normal text-ink-soft/80">· ≈ {bands[gi]}</span>
                    </legend>
                    {g.items.map((it, i) => {
                      const k = `${g.name}:${i}`
                      return (
                        <label key={k} className="flex cursor-pointer gap-2 rounded-lg px-1 py-1 text-sm hover:bg-line/5">
                          <input
                            type="checkbox"
                            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-cam-500)]"
                            checked={!!ticks[k]}
                            disabled={stage === 'done'}
                            onChange={(e) => setTicks((t) => ({ ...t, [k]: e.target.checked }))}
                          />
                          {it}
                        </label>
                      )
                    })}
                  </fieldset>
                ))}
              </div>
              {stage === 'assess' ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button onClick={submit} loading={saving} style={{ background: accent }}>
                    Save & see the model answer
                  </Button>
                  <Button variant="ghost" onClick={() => setStage('write')}>
                    ← Keep editing
                  </Button>
                </div>
              ) : (
                <div className="mt-4 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-5 text-white">
                  <p className="text-sm text-white/80">Your self-assessed band (a rough guide, not an official score)</p>
                  <p className="text-4xl font-extrabold">≈ {overall}</p>
                  <p className="mt-1 text-xs text-white/70">{userId ? 'Saved to your account. Write it again any time to improve.' : 'Preview mode: not saved.'}</p>
                </div>
              )}
              {stage === 'done' && task.model && (
                <div className="mt-4">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                    Model answer
                  </p>
                  <Md text={task.model} className="rounded-xl bg-emerald-50 p-4 font-[Georgia,serif] text-[15px] leading-relaxed text-emerald-900 ring-1 ring-emerald-100" />
                  <p className="mt-1 text-right text-xs text-ink-soft/80">{countWords(task.model)} words</p>
                </div>
              )}
              {stage === 'done' && (
                <Button
                  variant="secondary"
                  className="mt-3"
                  onClick={() => {
                    setStage('write')
                    setTicks({})
                    setTimerEnd(null)
                  }}
                >
                  ↻ Improve my answer
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
