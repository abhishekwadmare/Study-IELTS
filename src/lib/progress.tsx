import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { supabase } from './supabase'
import { useAuth } from './auth'
import { XP, levelFor, localDay, streakFrom } from './gamify'

type QuizBest = { score: number; max: number; attempts: number }

export type Celebration =
  | { id: number; kind: 'xp'; amount: number; label: string }
  | { id: number; kind: 'level'; level: number; title: string }

type ProgressState = {
  ready: boolean
  completed: Set<string>
  started: Set<string>
  lastLesson: string | null
  xp: number
  level: ReturnType<typeof levelFor>
  streak: number
  todaySeconds: number
  goalSeconds: number
  weekSeconds: { day: string; seconds: number }[]
  quizBest: Map<string, QuizBest>
  celebrations: Celebration[]
  dismiss: (id: number) => void
  startLesson: (lessonId: string) => Promise<void>
  completeLesson: (lessonId: string) => Promise<void>
  recordQuiz: (quizId: string, score: number, max: number, answers: Record<string, unknown>) => Promise<void>
  addStudySeconds: (seconds: number) => void
}

const ProgressContext = createContext<ProgressState | null>(null)

/** Local development preview (/dev/…): never read or write anyone's real progress. */
export function isDryRun() {
  return import.meta.env.DEV && window.location.pathname.includes('/dev/')
}
let celebrationId = 1

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { profile } = useAuth()
  const userId = profile?.status === 'approved' && !isDryRun() ? profile.id : null

  const [ready, setReady] = useState(false)
  const [completed, setCompleted] = useState<Set<string>>(new Set())
  const [started, setStarted] = useState<Set<string>>(new Set())
  const [lastLesson, setLastLesson] = useState<string | null>(null)
  const [xpEvents, setXpEvents] = useState<{ source: string; ref: string; amount: number; created_at: string }[]>([])
  const [days, setDays] = useState<Map<string, number>>(new Map())
  const [quizBest, setQuizBest] = useState<Map<string, QuizBest>>(new Map())
  const [celebrations, setCelebrations] = useState<Celebration[]>([])

  useEffect(() => {
    if (!userId) {
      setReady(false)
      return
    }
    let active = true
    ;(async () => {
      const since = new Date()
      since.setDate(since.getDate() - 400)
      const [lp, xe, sd, qa] = await Promise.all([
        supabase.from('lesson_progress').select('lesson_id,status,updated_at').eq('user_id', userId).order('updated_at', { ascending: false }),
        supabase.from('xp_events').select('source,ref,amount,created_at').eq('user_id', userId),
        supabase.from('study_days').select('day,seconds').eq('user_id', userId).gte('day', localDay(since)),
        supabase.from('quiz_attempts').select('quiz_id,score,max_score').eq('user_id', userId),
      ])
      if (!active) return
      const done = new Set<string>()
      const st = new Set<string>()
      for (const r of lp.data ?? []) (r.status === 'completed' ? done : st).add(r.lesson_id)
      setCompleted(done)
      setStarted(st)
      setLastLesson(lp.data?.[0]?.lesson_id ?? null)
      setXpEvents(xe.data ?? [])
      setDays(new Map((sd.data ?? []).map((r) => [r.day as string, r.seconds as number])))
      const best = new Map<string, QuizBest>()
      for (const a of qa.data ?? []) {
        const b = best.get(a.quiz_id)
        best.set(a.quiz_id, {
          score: Math.max(b?.score ?? 0, a.score),
          max: a.max_score,
          attempts: (b?.attempts ?? 0) + 1,
        })
      }
      setQuizBest(best)
      setReady(true)
    })()
    return () => {
      active = false
    }
  }, [userId])

  const xp = useMemo(() => xpEvents.reduce((s, e) => s + e.amount, 0), [xpEvents])
  const level = useMemo(() => levelFor(xp), [xp])

  const activeDays = useMemo(() => {
    const s = new Set<string>()
    for (const [d, sec] of days) if (sec >= 60) s.add(d)
    for (const e of xpEvents) s.add(localDay(new Date(e.created_at)))
    return s
  }, [days, xpEvents])
  const streak = useMemo(() => streakFrom(activeDays), [activeDays])

  const today = localDay()
  const todaySeconds = days.get(today) ?? 0
  const weekSeconds = useMemo(() => {
    const out: { day: string; seconds: number }[] = []
    const d = new Date()
    d.setDate(d.getDate() - 6)
    for (let i = 0; i < 7; i++) {
      const k = localDay(d)
      out.push({ day: k, seconds: days.get(k) ?? 0 })
      d.setDate(d.getDate() + 1)
    }
    return out
  }, [days])

  const push = useCallback((c: { kind: 'xp'; amount: number; label: string } | { kind: 'level'; level: number; title: string }) => {
    setCelebrations((cs) => [...cs, { ...c, id: celebrationId++ } as Celebration])
  }, [])
  const dismiss = useCallback((id: number) => setCelebrations((cs) => cs.filter((c) => c.id !== id)), [])

  // A ref mirror of xpEvents so back-to-back awards (quiz XP, then perfect bonus)
  // each see the latest list instead of a stale render's copy.
  const xpRef = useRef(xpEvents)
  useEffect(() => {
    xpRef.current = xpEvents
  }, [xpEvents])

  // Award XP once per (source, ref). Returns true if newly awarded.
  const award = useCallback(
    async (source: string, ref: string, amount: number, label: string) => {
      if (!userId || amount <= 0) return false
      if (xpRef.current.some((e) => e.source === source && e.ref === ref)) return false
      const { error } = await supabase.from('xp_events').insert({ user_id: userId, source, ref, amount })
      if (error) return false
      const prev = xpRef.current
      const before = levelFor(prev.reduce((s, e) => s + e.amount, 0)).level
      const next = [...prev, { source, ref, amount, created_at: new Date().toISOString() }]
      xpRef.current = next
      setXpEvents(next)
      push({ kind: 'xp', amount, label })
      const after = levelFor(next.reduce((s, e) => s + e.amount, 0))
      if (after.level > before) push({ kind: 'level', level: after.level, title: after.title })
      return true
    },
    [userId, push],
  )

  const startLesson = useCallback(
    async (lessonId: string) => {
      if (!userId) return
      setLastLesson(lessonId)
      if (completed.has(lessonId) || started.has(lessonId)) {
        await supabase.from('lesson_progress').update({ updated_at: new Date().toISOString() }).eq('user_id', userId).eq('lesson_id', lessonId)
        return
      }
      setStarted((s) => new Set(s).add(lessonId))
      await supabase.from('lesson_progress').upsert({ user_id: userId, lesson_id: lessonId, status: 'started' })
    },
    [userId, completed, started],
  )

  const completeLesson = useCallback(
    async (lessonId: string) => {
      if (!userId) return
      if (!completed.has(lessonId)) {
        setCompleted((s) => new Set(s).add(lessonId))
        await supabase.from('lesson_progress').upsert({
          user_id: userId,
          lesson_id: lessonId,
          status: 'completed',
          completed_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
      }
      await award('lesson', lessonId, XP.lesson, 'Lesson complete')
    },
    [userId, completed, award],
  )

  const recordQuiz = useCallback(
    async (quizId: string, score: number, max: number, answers: Record<string, unknown>) => {
      // Remember the check locally first (unlocks transcripts / completion even before saving).
      setQuizBest((m) => {
        const b = m.get(quizId)
        const n = new Map(m)
        n.set(quizId, { score: Math.max(b?.score ?? 0, score), max, attempts: (b?.attempts ?? 0) + 1 })
        return n
      })
      if (!userId) return
      await supabase.from('quiz_attempts').insert({ user_id: userId, quiz_id: quizId, score, max_score: max, answers })
      await award('quiz', quizId, score * XP.quizPerCorrect, 'Exercise checked')
      if (score === max && max > 0) await award('perfect', quizId, XP.perfectBonus, 'Perfect score!')
    },
    [userId, award],
  )

  // Study time: batched and flushed to the database at most once a minute.
  const pending = useRef(0)
  const addStudySeconds = useCallback(
    (seconds: number) => {
      if (!userId) return
      pending.current += seconds
      const day = localDay()
      setDays((m) => new Map(m).set(day, (m.get(day) ?? 0) + seconds))
    },
    [userId],
  )
  useEffect(() => {
    if (!userId) return
    const flush = () => {
      const s = pending.current
      if (s <= 0) return
      pending.current = 0
      void supabase.rpc('log_study_time', { p_seconds: s, p_day: localDay() })
    }
    const t = setInterval(flush, 60_000)
    window.addEventListener('pagehide', flush)
    return () => {
      flush()
      clearInterval(t)
      window.removeEventListener('pagehide', flush)
    }
  }, [userId])

  const value: ProgressState = {
    ready,
    completed,
    started,
    lastLesson,
    xp,
    level,
    streak,
    todaySeconds,
    goalSeconds: (profile?.daily_goal_minutes ?? 20) * 60,
    weekSeconds,
    quizBest,
    celebrations,
    dismiss,
    startLesson,
    completeLesson,
    recordQuiz,
    addStudySeconds,
  }
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}

/** Counts visible, focused time on the page and adds it to today's study time. */
export function useStudyTimer() {
  const { addStudySeconds } = useProgress()
  useEffect(() => {
    let last = Date.now()
    // Time since `last` is counted only if the page was visible during it.
    let visible = document.visibilityState === 'visible'
    const tick = () => {
      const now = Date.now()
      const delta = Math.round((now - last) / 1000)
      last = now
      if (visible && delta > 0 && delta < 120) addStudySeconds(delta)
    }
    const t = setInterval(tick, 15_000)
    const onVis = () => {
      tick()
      visible = document.visibilityState === 'visible'
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      tick()
      clearInterval(t)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [addStudySeconds])
}
