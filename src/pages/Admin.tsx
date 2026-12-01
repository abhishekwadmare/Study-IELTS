import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { supabase } from '../lib/supabase'
import type { Profile } from '../lib/auth'
import { levelFor, localDay, streakFrom } from '../lib/gamify'
import { COURSES, courseLessonIds, lessonLocation } from '../content/courses'
import type { Module } from '../content/types'
import { MODULE_LABEL } from '../lib/auth'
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
  const [requests, setRequests] = useState<ResetRequest[]>([])
  const firstLoad = useRef(true)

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
    const rq = await supabase.from('password_reset_requests').select('id,user_id,email,created_at').eq('status', 'pending').order('created_at')
    setRequests((rq.data as ResetRequest[]) ?? [])
    // Open on Learners when nobody is waiting for approval.
    if (!firstLoad.current) return
    firstLoad.current = false
    if (!(p.data as Profile[]).some((x) => x.status === 'pending')) setTab('approved')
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
  const totalLessonsFor = (m: Module) => COURSES.filter((c) => c.available).reduce((s, c) => s + courseLessonIds(c, m).length, 0)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="text-2xl font-extrabold sm:text-3xl">Admin</h1>
      <p className="mt-1 text-ink-soft/80">Approve new learners and keep an eye on everyone’s progress.</p>

      <div className="mt-6 flex gap-2">
        {(['pending', 'approved', 'rejected'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cx(
              'relative cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold capitalize transition',
              tab === t ? 'text-white' : 'bg-surface text-ink-soft ring-1 ring-line/10 hover:bg-cam-50',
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

      {requests.length > 0 && (
        <section className="mt-6 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-100" aria-label="Password reset requests">
          <h2 className="flex items-center gap-2 font-extrabold">
            🔑 Password requests <Chip className="bg-amber-100 text-amber-800">{requests.length}</Chip>
          </h2>
          <p className="mt-1 text-sm text-ink-soft/80">Set a new password, then tell the learner what it is. They can change it in their Profile.</p>
          <ul className="mt-4 space-y-3">
            {requests.map((r) => {
              const who = profiles.find((x) => x.id === r.user_id)
              return (
                <li key={r.id} className="rounded-xl bg-surface p-4 ring-1 ring-line/10">
                  <p className="font-semibold">
                    {who?.display_name ?? r.email} <span className="font-normal text-ink-soft/80">· {r.email}</span>
                  </p>
                  <p className="text-xs text-ink-soft/80">Requested {new Date(r.created_at).toLocaleString()}</p>
                  <PasswordForm
                    userId={r.user_id}
                    name={who?.display_name ?? r.email}
                    onDone={load}
                    onDismiss={async () => {
                      await supabase.from('password_reset_requests').update({ status: 'dismissed', resolved_at: new Date().toISOString() }).eq('id', r.id)
                      await load()
                    }}
                  />
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.length === 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-ink-soft/80 md:col-span-2">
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
            const learnerModule: Module = p.module_pref === 'general' ? 'general' : 'academic'
            const totalLessons = totalLessonsFor(learnerModule)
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
                      <p className="truncate text-sm text-ink-soft/80">{p.email}</p>
                      <p className="mt-0.5 text-xs text-ink-soft/80">
                        Joined {new Date(p.created_at).toLocaleDateString()} · {MODULE_LABEL[p.module_pref === 'general' ? 'general' : 'academic']}
                      </p>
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
                      <div className="flex justify-between text-xs text-ink-soft/80">
                        <span>
                          {s?.completed.length ?? 0}/{totalLessons} lessons
                        </span>
                        <span>{formatMinutes(week)} this week</span>
                      </div>
                      <ProgressBar value={(s?.completed.length ?? 0) / Math.max(totalLessons, 1)} className="mt-1.5" />
                      {s?.lastActive && (
                        <p className="mt-2 text-xs text-ink-soft/80">
                          Last active {new Date(s.lastActive).toLocaleString()} {last && `· ${last.lesson.title}`}
                        </p>
                      )}
                    </div>
                  )}

                  {p.status === 'approved' && <LearnerTools learner={p} onChanged={load} />}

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

type ResetRequest = { id: number; user_id: string; email: string; created_at: string }

/** Admin types a new password for a learner. */
function PasswordForm({ userId, name, onDone, onDismiss }: { userId: string; name: string; onDone: () => void; onDismiss?: () => void }) {
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(true)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setMsg(null)
    const { error } = await supabase.rpc('admin_set_password', { p_user: userId, p_password: pw })
    setBusy(false)
    if (error) return setMsg({ ok: false, text: error.message })
    setMsg({ ok: true, text: `Done! Tell ${name} their new password: ${pw}` })
    setPw('')
    onDone()
  }
  return (
    <form onSubmit={submit} className="mt-3">
      <label className="block text-xs font-semibold" htmlFor={`pw-${userId}`}>
        New password for {name}
      </label>
      <div className="mt-1 flex flex-wrap gap-2">
        <input
          id={`pw-${userId}`}
          type={show ? 'text' : 'password'}
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          minLength={8}
          required
          autoComplete="off"
          placeholder="At least 8 characters"
          className="min-w-0 flex-1 rounded-lg bg-surface px-3 py-2 text-sm outline-none ring-1 ring-line/15 focus:ring-2 focus:ring-cam-400"
        />
        <Button type="button" size="sm" variant="ghost" onClick={() => setShow((s) => !s)} aria-pressed={show}>
          {show ? 'Hide' : 'Show'}
        </Button>
        <Button type="submit" size="sm" loading={busy} disabled={pw.length < 8}>
          Set password
        </Button>
        {onDismiss && (
          <Button type="button" size="sm" variant="secondary" onClick={onDismiss}>
            Dismiss
          </Button>
        )}
      </div>
      {msg && <p className={cx('mt-2 rounded-lg px-3 py-2 text-xs', msg.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700')}>{msg.text}</p>}
    </form>
  )
}

/** Per-learner extras: reset password and read their saved notes. */
function LearnerTools({ learner, onChanged }: { learner: Profile; onChanged: () => void }) {
  const [open, setOpen] = useState<'password' | 'notes' | null>(null)
  const [notes, setNotes] = useState<{ note_id: string; body: string; updated_at: string }[] | null>(null)
  const toggle = async (which: 'password' | 'notes') => {
    setOpen(open === which ? null : which)
    if (which === 'notes' && notes === null) {
      const { data } = await supabase
        .from('notes')
        .select('note_id,body,updated_at')
        .eq('user_id', learner.id)
        .neq('body', '')
        .order('updated_at', { ascending: false })
      setNotes(data ?? [])
    }
  }
  return (
    <div className="mt-3 border-t border-line/5 pt-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="ghost" onClick={() => toggle('password')} aria-expanded={open === 'password'}>
          🔑 Reset password
        </Button>
        <Button size="sm" variant="ghost" onClick={() => toggle('notes')} aria-expanded={open === 'notes'}>
          📝 Notes
        </Button>
      </div>
      {open === 'password' && <PasswordForm userId={learner.id} name={learner.display_name} onDone={onChanged} />}
      {open === 'notes' && (
        <div className="mt-2 max-h-72 space-y-2 overflow-y-auto">
          {notes === null ? (
            <Spinner className="h-5 w-5 text-cam-500" />
          ) : notes.length === 0 ? (
            <p className="text-xs text-ink-soft/80">No notes yet.</p>
          ) : (
            notes.map((n) => {
              const loc = lessonLocation(n.note_id.split('#')[0])
              return (
                <div key={n.note_id} className="rounded-lg bg-line/[0.03] p-3 text-sm">
                  <p className="text-xs font-semibold text-ink-soft/80">
                    {loc ? `${loc.course.title} · ${loc.lesson.title}` : n.note_id} · {new Date(n.updated_at).toLocaleDateString()}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap">{n.body}</p>
                </div>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-line/[0.03] px-2 py-2">
      <p className="text-sm font-bold">{value}</p>
      <p className="text-[10px] uppercase tracking-wide text-ink-soft/80">{label}</p>
    </div>
  )
}
