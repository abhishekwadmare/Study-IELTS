import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { useAuth } from '../lib/auth'
import { useProgress } from '../lib/progress'
import { COURSES, courseLessonIds, findLesson, lessonLocation, unitsFor } from '../content/courses'
import { useModule } from '../lib/auth'
import { SKILL_STYLE } from '../content/skills'
import { ButtonLink, Card, ProgressBar, ProgressRing, formatMinutes, cx } from '../components/ui'

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

function useIsDesktop() {
  const q = '(min-width: 1024px)'
  const [match, setMatch] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return match
}

export default function Dashboard() {
  const desktop = useIsDesktop()
  const module = useModule()
  const { profile } = useAuth()
  const p = useProgress()
  const goalPct = Math.min(1, p.todaySeconds / p.goalSeconds)
  const goalMet = goalPct >= 1

  // Where to continue: the last lesson touched, or the next uncompleted one after it.
  const resume = (() => {
    const found = p.lastLesson ? lessonLocation(p.lastLesson) : null
    const last = found ? findLesson(found.course.id, found.lesson.id, module) : null
    if (last) {
      if (!p.completed.has(last.lesson.id)) return last
      const next = last.flat[last.index + 1]
      if (next) return findLesson(last.course.id, next.id, module)
    }
    return lessonLocation(COURSES[0].units[0].lessons[0].id)
  })()
  const maxWeek = Math.max(...p.weekSeconds.map((d) => d.seconds), p.goalSeconds)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-extrabold sm:text-3xl">
        {greeting()}, {profile?.display_name?.split(' ')[0]} {goalMet ? '🏆' : '✨'}
      </motion.h1>
      <p className="mt-1 text-ink-soft/80">
        {goalMet ? 'Daily goal smashed! Anything more is a bonus.' : p.streak > 0 ? `You’re on a ${p.streak}-day streak. Don’t break it!` : 'Start a streak today: just one lesson counts.'}
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Continue card */}
        {resume && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2">
            <Link
              to={`/learn/${resume.course.id}/${resume.lesson.id}`}
              className={cx('group relative block h-full overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-xl sm:p-8', SKILL_STYLE[resume.course.id].gradient)}
            >
              <motion.span
                className="absolute -right-6 -top-6 text-[9rem] leading-none opacity-15"
                animate={{ rotate: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                {SKILL_STYLE[resume.course.id].emoji}
              </motion.span>
              <p className="text-sm font-semibold text-white/80">{p.lastLesson ? 'Continue where you left off' : 'Start your first lesson'}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-white/60">
                {resume.course.title} · Unit {resume.unit.number}
              </p>
              <h2 className="mt-3 max-w-md text-2xl font-extrabold sm:text-3xl">{resume.lesson.title}</h2>
              <p className="mt-1 text-white/80">{resume.unit.title}</p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-navy-950 shadow-lg transition group-hover:gap-4">
                ▶ {p.started.has(resume.lesson.id) ? 'Resume' : 'Start'} lesson · {resume.lesson.minutes} min
              </span>
            </Link>
          </motion.div>
        )}

        {/* Daily goal */}
        <Card className="flex items-center gap-4 p-4 lg:flex-col lg:gap-0 lg:p-6 lg:text-center">
          <p className="hidden text-sm font-bold uppercase tracking-wider text-ink-soft/80 lg:block">Daily goal</p>
          <div className="shrink-0 lg:mt-4">
            <ProgressRing value={goalPct} size={desktop ? 140 : 76} stroke={desktop ? 14 : 9} color={goalMet ? '#16a34a' : '#1e6fd9'}>
              <div className="text-center">
                <p className={cx('font-extrabold', desktop ? 'text-2xl' : 'text-lg')}>{Math.floor(p.todaySeconds / 60)}</p>
                <p className="text-[10px] text-ink-soft/80 lg:text-xs">of {p.goalSeconds / 60} min</p>
              </div>
            </ProgressRing>
          </div>
          <div className="min-w-0 flex-1 lg:w-full">
          <p className="mb-2 text-sm font-bold lg:hidden">Daily goal · {Math.floor(p.todaySeconds / 60)}/{p.goalSeconds / 60} min</p>
          <div className="flex w-full items-end justify-between gap-1.5 lg:mt-5">
            {p.weekSeconds.map((d) => {
              const h = Math.max(4, (d.seconds / maxWeek) * (desktop ? 56 : 32))
              const isToday = d === p.weekSeconds[6]
              return (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: h }}
                    transition={{ duration: 0.6 }}
                    className={cx('w-full rounded-md', d.seconds >= p.goalSeconds ? 'bg-emerald-400' : d.seconds > 0 ? 'bg-cam-400' : 'bg-line/8', isToday && 'ring-2 ring-cam-500/40')}
                  />
                  <span className={cx('text-[10px] font-semibold', isToday ? 'text-cam-500' : 'text-ink-soft/80')}>
                    {new Date(d.day + 'T12:00').toLocaleDateString(undefined, { weekday: 'narrow' })}
                  </span>
                </div>
              )
            })}
          </div>
          </div>
        </Card>
      </div>

      {/* Stats row */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Stat icon="🔥" label="Day streak" value={p.streak} tint="bg-orange-50" />
        <Stat icon="⚡" label="Total XP" value={p.xp} tint="bg-amber-50" />
        <Stat icon="✅" label="Lessons done" value={p.completed.size} tint="bg-emerald-50" />
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-cam-50 text-lg font-extrabold text-cam-500">{p.level.level}</span>
            <div className="min-w-0">
              <p className="text-xs text-ink-soft/80">Level</p>
              <p className="truncate font-bold">{p.level.title}</p>
            </div>
          </div>
          <ProgressBar value={p.level.progress} className="mt-3" />
          <p className="mt-1 text-[11px] text-ink-soft/80">
            {p.level.span - p.level.into} XP to level {p.level.level + 1}
          </p>
        </Card>
      </div>

      {/* Courses */}
      <div className="mt-10 flex items-end justify-between">
        <h2 className="text-xl font-extrabold">Your courses</h2>
        <Link to="/courses" className="text-sm font-semibold text-cam-500 hover:underline">
          See all
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {COURSES.filter((c) => c.id !== 'tests').map((c, i) => {
          const ids = courseLessonIds(c, module)
          const done = ids.filter((id) => p.completed.has(id)).length
          const st = SKILL_STYLE[c.id]
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} whileHover={{ y: -4 }}>
              <Link to={`/courses/${c.id}`} className="block h-full rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line/5 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className={cx('grid h-11 w-11 place-items-center rounded-xl text-xl', st.soft)}>{st.emoji}</span>
                  {!c.available && <span className="rounded-full bg-line/5 px-2 py-0.5 text-[11px] font-semibold text-ink-soft/80">Coming soon</span>}
                </div>
                <p className="mt-3 font-bold">{st.label}</p>
                <p className="text-xs text-ink-soft/80">{c.available ? `${done}/${ids.length} lessons` : `${unitsFor(c, module).length} units`}</p>
                <ProgressBar value={ids.length ? done / ids.length : 0} color={st.bg} className="mt-3" />
              </Link>
            </motion.div>
          )
        })}
      </div>

      {p.todaySeconds > 0 && (
        <p className="mt-8 text-center text-xs text-ink-soft/80">Studied {formatMinutes(p.todaySeconds)} today</p>
      )}
      {!p.ready && (
        <div className="mt-6 text-center">
          <ButtonLink to="/courses" variant="secondary">
            Browse courses
          </ButtonLink>
        </div>
      )}
    </div>
  )
}

function Stat({ icon, label, value, tint }: { icon: string; label: string; value: number; tint: string }) {
  return (
    <Card className="flex items-center gap-3 p-4">
      <span className={cx('grid h-11 w-11 place-items-center rounded-xl text-xl', tint)}>{icon}</span>
      <div>
        <motion.p key={value} initial={{ scale: 1.3, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className="text-xl font-extrabold">
          {value}
        </motion.p>
        <p className="text-xs text-ink-soft/80">{label}</p>
      </div>
    </Card>
  )
}
