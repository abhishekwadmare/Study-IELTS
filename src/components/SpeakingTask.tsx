import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { SpeakingTask as Task } from '../content/types'
import { useNote } from '../lib/notes'
import { useAuth } from '../lib/auth'
import { isDryRun } from '../lib/progress'
import { supabase } from '../lib/supabase'
import { sfx } from '../lib/sounds'
import { Button, Md, cx } from './ui'
import { fireConfetti } from './Celebrations'

/** Self-assessment checklists, paraphrasing the public IELTS Speaking band descriptors. */
const FLUENCY: Record<Task['part'], string> = {
  1: 'I answered each question and added a reason or detail, not just “yes” or “no”',
  2: 'I kept talking for the whole time and covered every point on the card',
  3: 'I gave my opinion and expanded it with examples, reasons or the other side',
}
const groupsFor = (part: Task['part']) => [
  {
    name: 'Fluency & Coherence',
    items: [FLUENCY[part], 'I spoke without long pauses or lots of “er…”', 'I linked my ideas with a variety of connecting words'],
  },
  {
    name: 'Lexical Resource',
    items: ['I used some less common words or expressions', 'I avoided repeating the same words', 'When I didn’t know a word, I explained it another way'],
  },
  {
    name: 'Grammatical Range & Accuracy',
    items: ['I used the right tenses for each question', 'I used some complex sentences (because, which, if…)', 'I made only a few small grammar mistakes'],
  },
  {
    name: 'Pronunciation',
    items: ['My individual sounds and word endings were clear', 'I stressed the important words', 'I grouped words naturally, not word by word, with varied intonation'],
  },
]

function bandFor(ticked: number, total: number) {
  const r = total ? ticked / total : 0
  return r >= 1 ? 7.5 : r >= 0.66 ? 6.5 : r >= 0.33 ? 5.5 : 5
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

type Stage = 'ready' | 'prep' | 'talk' | 'review' | 'assess' | 'done'

function pickMime() {
  if (typeof MediaRecorder === 'undefined') return null
  for (const t of ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg']) if (MediaRecorder.isTypeSupported?.(t)) return t
  return ''
}

export function SpeakingTask({ task, accent }: { task: Task; accent: string }) {
  const notes = useNote(`speak:${task.id}`)
  const { profile } = useAuth()
  const userId = profile?.status === 'approved' && !isDryRun() ? profile.id : null
  const groups = useMemo(() => groupsFor(task.part), [task.part])

  const [stage, setStage] = useState<Stage>('ready')
  const [startedAt, setStartedAt] = useState(0)
  const [now, setNow] = useState(Date.now())
  const [spoke, setSpoke] = useState(0)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [micError, setMicError] = useState<string | null>(null)
  const [recording, setRecording] = useState(false)
  const [ticks, setTicks] = useState<Record<string, boolean>>({})
  const [saving, setSaving] = useState(false)
  const [attempts, setAttempts] = useState<number | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const chunks = useRef<Blob[]>([])

  const timing = stage === 'prep' || stage === 'talk'
  useEffect(() => {
    if (!timing) return
    const t = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(t)
  }, [timing])

  useEffect(() => {
    if (!userId) return
    supabase
      .from('self_assessments')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('task_id', task.id)
      .then(({ count }) => setAttempts(count ?? 0))
  }, [userId, task.id])

  // Free the microphone and the recording when leaving the lesson.
  useEffect(
    () => () => {
      stream.current?.getTracks().forEach((t) => t.stop())
      if (recorder.current?.state === 'recording') recorder.current.stop()
    },
    [],
  )
  useEffect(() => () => void (audioUrl && URL.revokeObjectURL(audioUrl)), [audioUrl])

  const elapsed = Math.max(0, (now - startedAt) / 1000)
  const prepLeft = task.prepSeconds ? Math.max(0, task.prepSeconds - elapsed) : 0

  // Preparation ends by itself, like in the exam.
  useEffect(() => {
    if (stage === 'prep' && prepLeft <= 0) void startTalk()
  }, [stage, prepLeft])

  const startPrep = () => {
    setStartedAt(Date.now())
    setNow(Date.now())
    setStage('prep')
  }

  async function startTalk() {
    setMicError(null)
    if (audioUrl) setAudioUrl(null)
    window.dispatchEvent(new CustomEvent('media-play', { detail: null }))
    const mime = pickMime()
    if (mime !== null && navigator.mediaDevices?.getUserMedia) {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true })
        stream.current = s
        chunks.current = []
        const r = new MediaRecorder(s, mime ? { mimeType: mime } : undefined)
        r.ondataavailable = (e) => e.data.size && chunks.current.push(e.data)
        r.onstop = () => {
          const blob = new Blob(chunks.current, { type: r.mimeType || mime || 'audio/webm' })
          setAudioUrl(URL.createObjectURL(blob))
          s.getTracks().forEach((t) => t.stop())
          stream.current = null
          setRecording(false)
        }
        r.start()
        recorder.current = r
        setRecording(true)
      } catch {
        setMicError('No microphone access, so this attempt isn’t recorded. You can still practise with the timer, or allow the microphone in your browser settings and try again.')
      }
    } else {
      setMicError('Your browser can’t record audio here. You can still practise with the timer.')
    }
    setStartedAt(Date.now())
    setNow(Date.now())
    setStage('talk')
  }

  const stopTalk = () => {
    setSpoke(Math.round((Date.now() - startedAt) / 1000))
    if (recorder.current?.state === 'recording') recorder.current.stop()
    recorder.current = null
    setStage('review')
    sfx.partial()
  }

  const bands = groups.map((g) => bandFor(g.items.filter((_, i) => ticks[`${g.name}:${i}`]).length, g.items.length))
  const overall = Math.round((bands.reduce((a, b) => a + b, 0) / bands.length) * 2) / 2

  const submit = async () => {
    setSaving(true)
    if (userId) {
      const response = `Spoke for ${mmss(spoke)}${notes.text.trim() ? `\n\nNotes:\n${notes.text.trim()}` : ''}`
      await supabase.from('self_assessments').insert({ user_id: userId, task_id: task.id, response, checklist: ticks, band: overall })
      setAttempts((a) => (a ?? 0) + 1)
    }
    setSaving(false)
    setStage('done')
    if (overall >= 7) {
      fireConfetti(120)
      sfx.correct()
    } else sfx.partial()
  }

  const again = () => {
    setTicks({})
    setSpoke(0)
    setAudioUrl(null)
    setStage('ready')
  }

  const pct = Math.min(1, elapsed / task.talkSeconds)
  const reached = stage === 'talk' ? elapsed >= task.talkSeconds : spoke >= task.talkSeconds
  const showNotes = !!task.prepSeconds && stage !== 'ready'

  return (
    <section id={`speak-${task.id}`} className="my-6 scroll-mt-20 overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-line/10">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line/5 px-5 py-4" style={{ background: `${accent}12` }}>
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold">
            <span className="grid h-7 w-7 place-items-center rounded-lg text-sm text-white" style={{ background: accent }} aria-hidden>
              🎙
            </span>
            {task.title}
          </h3>
          <p className="mt-1 text-xs text-ink-soft/80">
            {task.label ?? `Part ${task.part}`}
            {task.prepSeconds ? ` · ${task.prepSeconds / 60} min to prepare` : ''} · aim for {mmss(task.talkSeconds)}
            {attempts ? ` · ${attempts} attempt${attempts > 1 ? 's' : ''} saved` : ''}
          </p>
        </div>
      </header>

      <div className="px-5 py-4">
        <div
          className={cx(
            'rounded-xl p-4 text-[15px] ring-1',
            task.part === 2 ? 'bg-amber-50 text-amber-950 ring-amber-200 dark:bg-amber-950/30 dark:text-amber-100 dark:ring-amber-800/40' : 'bg-line/[0.03] ring-line/5',
          )}
        >
          {task.part === 2 && <p className="mb-2 text-[11px] font-bold uppercase tracking-wider opacity-70">Task card</p>}
          <Md text={task.prompt} />
        </div>

        {showNotes && (
          <div className="mt-4">
            <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-ink-soft/80" htmlFor={`notes-${task.id}`}>
              Your notes
            </label>
            <textarea
              id={`notes-${task.id}`}
              value={notes.text}
              onChange={(e) => notes.update(e.target.value)}
              rows={4}
              placeholder="Key words only: who, what, why, how you felt…"
              className="w-full rounded-xl bg-page p-3 text-[15px] leading-relaxed text-ink outline-none ring-1 ring-line/10 placeholder:text-ink-soft/70 focus:ring-2 focus:ring-cam-400"
            />
          </div>
        )}

        <div className="mt-4">
          {stage === 'ready' && (
            <div className="flex flex-wrap items-center gap-3">
              {task.prepSeconds ? (
                <Button onClick={startPrep} style={{ background: accent }}>
                  ▶ Start {task.prepSeconds / 60}-minute preparation
                </Button>
              ) : (
                <Button onClick={() => void startTalk()} style={{ background: accent }}>
                  🎙 Start speaking
                </Button>
              )}
              <span className="text-xs text-ink-soft/80">Your recording stays on this device and is never uploaded.</span>
            </div>
          )}

          {stage === 'prep' && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl bg-line/[0.04] p-3">
              <span className="font-mono text-2xl font-extrabold tabular-nums" aria-live="off">
                {mmss(Math.ceil(prepLeft))}
              </span>
              <span className="text-sm text-ink-soft/80">Make notes. Speaking starts automatically.</span>
              <Button size="sm" variant="secondary" className="ml-auto" onClick={() => void startTalk()}>
                I’m ready, start now
              </Button>
            </div>
          )}

          {stage === 'talk' && (
            <div className="rounded-xl bg-line/[0.04] p-4">
              <div className="flex items-center gap-3">
                <span className="relative grid h-10 w-10 place-items-center" aria-hidden>
                  {recording && <span className="absolute inset-0 animate-ping rounded-full bg-rose-400/50" />}
                  <span className={cx('relative h-4 w-4 rounded-full', recording ? 'bg-rose-500' : 'bg-ink-soft/40')} />
                </span>
                <span className="font-mono text-2xl font-extrabold tabular-nums">{mmss(elapsed)}</span>
                <span className={cx('text-sm font-semibold', reached ? 'text-emerald-700 dark:text-emerald-400' : 'text-ink-soft/80')}>
                  {reached ? '✓ Target reached, finish your point' : recording ? 'Recording…' : 'Speak now'}
                </span>
                <Button size="sm" className="ml-auto" onClick={stopTalk} style={{ background: accent }}>
                  ■ Stop
                </Button>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-line/10" role="progressbar" aria-valuemin={0} aria-valuemax={task.talkSeconds} aria-valuenow={Math.round(elapsed)} aria-label="Speaking time">
                <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${pct * 100}%`, background: reached ? '#059669' : accent }} />
              </div>
              {micError && <p className="mt-2 text-sm text-amber-700 dark:text-amber-400">{micError}</p>}
            </div>
          )}

          {(stage === 'review' || stage === 'assess' || stage === 'done') && (
            <div className="rounded-xl bg-line/[0.04] p-4">
              <p className="text-sm">
                You spoke for <b>{mmss(spoke)}</b>{' '}
                <span className={reached ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
                  {reached ? '✓ on target' : `(aim for ${mmss(task.talkSeconds)})`}
                </span>
              </p>
              {audioUrl ? (
                <audio controls src={audioUrl} className="mt-2 w-full" onPlay={(e) => window.dispatchEvent(new CustomEvent('media-play', { detail: e.currentTarget }))} />
              ) : (
                micError && <p className="mt-1 text-sm text-ink-soft/80">Not recorded this time.</p>
              )}
              {stage === 'review' && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button onClick={() => setStage('assess')} style={{ background: accent }}>
                    {audioUrl ? 'Listen back, then self-assess →' : 'Self-assess →'}
                  </Button>
                  <Button variant="ghost" onClick={again}>
                    ↻ Try again
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        <AnimatePresence>
          {(stage === 'assess' || stage === 'done') && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
              <h4 className="font-extrabold">How did it go?</h4>
              <p className="text-sm text-ink-soft/80">Listen to your recording and tick each statement that is true. These are the four things examiners mark.</p>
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
                <Button className="mt-4" onClick={submit} loading={saving} style={{ background: accent }}>
                  Save{task.model ? ' & see a sample answer' : ''}
                </Button>
              ) : (
                <div className="mt-4 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-5 text-white">
                  <p className="text-sm text-white/80">Your self-assessed band (a rough guide, not an official score)</p>
                  <p className="text-4xl font-extrabold">≈ {overall}</p>
                  <p className="mt-1 text-xs text-white/70">{userId ? 'Saved to your account. Try again any time to improve.' : 'Preview mode: not saved.'}</p>
                </div>
              )}
              {stage === 'done' && task.model && (
                <div className="mt-4">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
                    Sample answer
                  </p>
                  <Md text={task.model} className="rounded-xl bg-emerald-50 p-4 text-[15px] leading-relaxed text-emerald-900 ring-1 ring-emerald-100" />
                </div>
              )}
              {stage === 'done' && (
                <Button variant="secondary" className="mt-3" onClick={again}>
                  ↻ Try again
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
