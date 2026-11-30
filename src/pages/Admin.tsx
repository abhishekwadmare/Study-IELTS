import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { supabase } from '../lib/supabase'
import type { Profile } from '../lib/auth'
import { levelFor, localDay, streakFrom } from '../lib/gamify'
import { COURSES, courseLessonIds, lessonLocation } from '../content/courses'
import { Button, Card, Chip, ProgressBar, Spinner, formatMinutes, cx } from '../components/ui'

type Stats = { xp: number; completed: string[]; quizzes: { score: number; max: number }[]; days: Map<string, number>; lastActive: string | null }

const STATUS_STYLE = {
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-rose-100 text-rose-800',
}

export default function Admin() {
  const [profiles, setProfiles] = useState<Profile[] | null>(null)
  const [stats, setStats] = useState<Map<string, Stats>>(new Map())
  const [tab, setTab] = useState<'pending' | 'approved' | 'rejected'>('pending')
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    const [p, xp, lp, qa, sd] = await Promise.all([
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('xp_events').select('user_id,amount,created_at'),
      supabase.from('lesson_progress').select('user_id,lesson_id,status,updated_at'),
      supabase.from('quiz_attempts').select('user_id,quiz_id,score,max_score'),
      supabase.from('study_days').select('user_id,day,seconds'),
    ])
    if (p.error) return setError(p.error.message)
    const m = new Map<string, Stats>()
    const get = (id: string) => {
      if (!m.has(id)) m.set(id, { xp: 0, completed: [], quizzes: [], days: new Map(), lastActive: null })
      return m.get(id)!
    }
    const touch = (s: Stats, t: string) => {
      if (!s.lastActive || t > s.lastActive) s.lastActive = t
    }
    for (const e of xp.data ?? []) {
      const s = get(e.user_id)
      s.xp += e.amount
      touch(s, e.created_at)
      const d = localDay(new Date(e.created_at))
      s.days.set(d, Math.max(s.days.get(d) ?? 0, 60))
    }
    for (const r of lp.data ?? []) {
      const s = get(r.user_id)
      if (r.status === 'completed') s.completed.push(r.lesson_id)
      touch(s, r.updated_at)
    }
    // Best score per quiz.
    const best = new Map<string, { score: number; max: number }>()
    for (const a of qa.data ?? []) {
      const k = `${a.user_id}|${a.quiz_id}`
      const b = best.get(k)
      if (!b || a.score > b.score) best.set(k, { score: a.score, max: a.max_score })
    }
    for (const [k, v] of best) get(k.split('|')[0]).quizzes.push(v)
    for (const r of sd.data ?? []) {
      const s = get(r.user_id)
      s.days.set(r.day, (s.days.get(r.day) ?? 0) + r.seconds)
    }
    setProfiles(p.data as Profile[])
    setStats(m)
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const setStatus = async (id: string, status: Profile['status']) => {
    setBusy(id)
    setError(null)
    const { error } = await supabase.from('profiles').update({ status }).eq('id', id)
    if (error) setError(error.message)
    await load()
    setBusy(null)
  }

  const counts = useMemo(() => {
    const c = { pending: 0, approved: 0, rejected: 0 }
    for (const p of profiles ?? []) c[p.status]++
    return c
  }, [profiles])

  if (!profiles)
    return (
      <div className="grid h-64 place-items-center text-cam-500">
        <Spinner />
      </div>
    )

  const list = profiles.filter((p) => p.status === tab)
  const totalLessons = COURSES.filter((c) => c.available).reduce((s, c) => s + courseLessonIds(c).length, 0)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="text-2xl font-extrabold sm:text-3xl">Admin</h1>
      <p className="mt-1 text-navy-700/70">Approve new learners and keep an eye on everyone’s progress.</p>

      <div className="mt-6 flex gap-2">
        {(['pending', 'approved', 'rejected'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cx(
              'relative cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold capitalize transition',
              tab === t ? 'text-white' : 'bg-white text-navy-700 ring-1 ring-navy-900/10 hover:bg-cam-50',
            )}
          >
            {tab === t && <motion.span layoutId="admin-tab" className="absolute inset-0 rounded-xl bg-navy-900" />}
            <span className="relative">
              {t === 'approved' ? 'Learners' : t} ({counts[t]})
            </span>
            {t === 'pending' && counts.pending > 0 && tab !== t && (
              <span className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full bg-rose-500" />
            )}
          </button>
        ))}
      </div>

      {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.length === 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-navy-700/60 md:col-span-2">
              {tab === 'pending' ? 'No one is waiting for approval. 🎉' : 'Nobody here yet.'}
            </motion.p>
          )}
          {list.map((p) => {
            const s = stats.get(p.id)
            const activeDays = new Set([...(s?.days ?? new Map()).entries()].filter(([, v]) => v >= 60).map(([k]) => k))
            const lvl = levelFor(s?.xp ?? 0)
            const avg = s?.quizzes.length ? s.quizzes.reduce((a, q) => a + q.score / q.max, 0) / s.quizzes.length : null
            const week = [...(s?.days ?? new Map()).entries()]
              .filter(([d]) => d >= localDay(new Date(Date.now() - 6 * 864e5)))
              .reduce((a, [, v]) => a + v, 0)
            const last = s?.completed.length ? lessonLocation(s.completed[s.completed.length - 1]) : null
            return (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <Card className="p-5">
                  <div className="flex items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-cam-400 to-speaking text-lg font-bold text-white">
                      {(p.display_name || p.email).slice(0, 1).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 font-bold">
                        <span className="truncate">{p.display_name}</span>
                        {p.is_admin && <Chip className="bg-navy-900 text-white">Admin</Chip>}
                      </p>
                      <p className="truncate text-sm text-navy-700/60">{p.email}</p>
                      <p className="mt-0.5 text-xs text-navy-700/50">Joined {new Date(p.created_at).toLocaleDateString()}</p>
                    </div>
                    <Chip className={STATUS_STYLE[p.status]}>{p.status}</Chip>
                  </div>

                  {p.status === 'approved' && (
                    <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                      <Mini label="Streak" value={`🔥 ${streakFrom(activeDays)}`} />
                      <Mini label="XP" value={`⚡ ${s?.xp ?? 0}`} />
                      <Mini label="Level" value={String(lvl.level)} />
                      <Mini label="Quiz avg" value={avg === null ? '–' : `${Math.round(avg * 100)}%`} />
                    </div>
                  )}
                  {p.status === 'approved' && (
                    <div className="mt-4 text-sm">
                      <div className="flex justify-between text-xs text-navy-700/60">
                        <span>
                          {s?.completed.length ?? 0}/{totalLessons} lessons
                        </span>
                        <span>{formatMinutes(week)} this week</span>
                      </div>
                      <ProgressBar value={(s?.completed.length ?? 0) / Math.max(totalLessons, 1)} className="mt-1.5" />
                      {s?.lastActive && (
                        <p className="mt-2 text-xs text-navy-700/50">
                          Last active {new Date(s.lastActive).toLocaleString()} {last && `· ${last.lesson.title}`}
                        </p>
                      )}
                    </div>
                  )}

                  {!p.is_admin && (
                    <div className="mt-4 flex gap-2">
                      {p.status !== 'approved' && (
                        <Button size="sm" variant="success" loading={busy === p.id} onClick={() => setStatus(p.id, 'approved')}>
                          ✓ Approve
                        </Button>
                      )}
                      {p.status !== 'rejected' && (
                        <Button size="sm" variant="secondary" disabled={busy === p.id} onClick={() => setStatus(p.id, 'rejected')}>
                          {p.status === 'approved' ? 'Remove access' : 'Reject'}
                        </Button>
                      )}
                    </div>
                  )}
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-navy-900/[0.03] px-2 py-2">
      <p className="text-sm font-bold">{value}</p>
      <p className="text-[10px] uppercase tracking-wide text-navy-700/50">{label}</p>
    </div>
  )
}
