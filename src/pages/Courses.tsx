import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { useProgress } from '../lib/progress'
import { COURSES, courseLessonIds, getCourse, hiddenUnitsFor, unitsFor } from '../content/courses'
import { MODULE_LABEL, useModule } from '../lib/auth'
import { SKILL_STYLE } from '../content/skills'
import { ButtonLink, Chip, ProgressBar, cx } from '../components/ui'

export function Catalogue() {
  const { completed } = useProgress()
  const module = useModule()
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="text-2xl font-extrabold sm:text-3xl">Courses</h1>
      <p className="mt-1 text-ink-soft/80">Work through each unit in order: the skills build on each other.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {COURSES.map((c, i) => {
          const st = SKILL_STYLE[c.id]
          const ids = courseLessonIds(c, module)
          const done = ids.filter((id) => completed.has(id)).length
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileHover={{ y: -5 }}>
              <Link to={`/courses/${c.id}`} className="group block overflow-hidden rounded-3xl bg-surface shadow-sm ring-1 ring-line/5 transition hover:shadow-xl">
                <div className={cx('relative h-32 bg-gradient-to-br p-6 text-white', st.gradient)}>
                  <motion.span className="absolute right-6 top-4 text-6xl drop-shadow-lg" whileHover={{ rotate: 12, scale: 1.1 }}>
                    {c.emoji}
                  </motion.span>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/70">{c.tagline}</p>
                  <h2 className="mt-1 text-2xl font-extrabold">{c.title}</h2>
                </div>
                <div className="p-6">
                  <p className="text-sm text-ink-soft/80">{c.description}</p>
                  <div className="mt-4 flex items-center gap-3 text-xs font-semibold text-ink-soft/80">
                    <span>{unitsFor(c, module).length} {c.id === 'tests' ? 'tests' : 'units'}</span>
                    {c.available && <span>· {ids.length} lessons</span>}
                    {!c.available && <Chip className="bg-line/5">Coming soon</Chip>}
                  </div>
                  {c.available && (
                    <>
                      <ProgressBar value={ids.length ? done / ids.length : 0} color={st.bg} className="mt-4" />
                      <p className="mt-1.5 text-xs text-ink-soft/80">{Math.round((done / Math.max(ids.length, 1)) * 100)}% complete</p>
                    </>
                  )}
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export function CoursePage() {
  const { courseId } = useParams()
  const course = getCourse(courseId)
  const { completed, started, quizBest } = useProgress()
  const module = useModule()
  const [open, setOpen] = useState<string | null>(null)
  if (!course) return <Navigate to="/courses" replace />
  const st = SKILL_STYLE[course.id]
  const units = unitsFor(course, module)
  const hidden = hiddenUnitsFor(course, module)
  const ids = courseLessonIds(course, module)
  const done = ids.filter((id) => completed.has(id)).length
  const next = units.flatMap((u) => u.lessons).find((l) => !completed.has(l.id))
  const openUnit = open ?? units.find((u) => u.lessons.some((l) => !completed.has(l.id)))?.id ?? null
  const totalMin = units.flatMap((u) => u.lessons).reduce((s, l) => s + l.minutes, 0)
  const hasModuleContent = course.units.some((u) => u.module)

  return (
    <div>
      <section className={cx('relative overflow-hidden bg-gradient-to-br text-white', st.gradient)}>
        <motion.span
          className="pointer-events-none absolute -right-10 -top-10 text-[14rem] leading-none opacity-10"
          animate={{ rotate: [0, 6, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          {course.emoji}
        </motion.span>
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <Link to="/courses" className="text-sm font-semibold text-white/70 hover:text-white">
            ← All courses
          </Link>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{course.title}</h1>
          <p className="mt-2 max-w-2xl text-white/85">{course.description}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <Chip className="bg-white/15">{units.length} {course.id === 'tests' ? 'tests' : 'units'}</Chip>
            {course.available && <Chip className="bg-white/15">{ids.length} lessons</Chip>}
            {course.available && <Chip className="bg-white/15">≈ {Math.max(1, Math.round(totalMin / 60))} {Math.max(1, Math.round(totalMin / 60)) === 1 ? "hour" : "hours"}</Chip>}
            {hasModuleContent && (
              <Link to="/profile" className="rounded-full bg-white/25 px-2.5 py-0.5 hover:bg-white/35" title="Change in your Profile">
                {MODULE_LABEL[module]} · change
              </Link>
            )}
          </div>
          {course.available && (
            <div className="mt-6 max-w-md">
              <ProgressBar value={ids.length ? done / ids.length : 0} color="bg-white" className="bg-white/20" />
              <p className="mt-1.5 text-sm text-white/80">
                {done} of {ids.length} lessons complete
              </p>
            </div>
          )}
          {next && (
            <ButtonLink to={`/learn/${course.id}/${next.id}`} variant="light" className="mt-6 px-6 py-3">
              ▶ {done ? 'Continue' : 'Start course'}
            </ButtonLink>
          )}
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-extrabold">Course content</h2>
          {!course.available && (
            <p className="mt-2 rounded-xl bg-amber-50 p-4 text-sm text-amber-800 ring-1 ring-amber-100">
              🚧 This course is being built. Here’s what’s coming. Start with Listening in the meantime!
            </p>
          )}
          <div className="mt-4 space-y-3">
            {units.map((u) => {
              const uDone = u.lessons.filter((l) => completed.has(l.id)).length
              const isOpen = openUnit === u.id
              const complete = u.lessons.length > 0 && uDone === u.lessons.length
              return (
                <div key={u.id} className="overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-line/5">
                  <button
                    disabled={!u.lessons.length}
                    onClick={() => setOpen(isOpen ? '' : u.id)}
                    className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left disabled:cursor-default"
                  >
                    <span
                      className={cx(
                        'grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-extrabold',
                        complete ? 'bg-emerald-500 text-white' : u.lessons.length ? cx(st.soft, st.text) : 'bg-line/5 text-ink-soft/80',
                      )}
                    >
                      {complete ? '✓' : u.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{u.title}</p>
                      {u.lessons.length > 0 ? (
                        <p className="text-xs text-ink-soft/80">
                          {uDone}/{u.lessons.length} lessons · {u.lessons.reduce((s, l) => s + l.minutes, 0)} min
                        </p>
                      ) : (
                        <p className="text-xs text-ink-soft/80">Coming soon</p>
                      )}
                    </div>
                    {u.lessons.length > 0 && (
                      <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-ink-soft/80">
                        ⌄
                      </motion.span>
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                        {u.summary && <p className="px-5 pb-3 text-sm text-ink-soft/80">{u.summary}</p>}
                        <ul className="border-t border-line/5">
                          {u.lessons.map((l) => {
                            const quizzes = l.quizIds.length
                            const scored = l.quizIds.filter((id) => quizBest.has(id)).length
                            return (
                              <li key={l.id}>
                                <Link to={`/learn/${course.id}/${l.id}`} className="flex items-center gap-3 px-5 py-3 text-sm hover:bg-cam-50">
                                  <span
                                    className={cx(
                                      'grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold',
                                      completed.has(l.id) ? 'bg-emerald-500 text-white' : started.has(l.id) ? 'bg-cam-100 text-cam-500' : 'bg-line/5 text-ink-soft/80',
                                    )}
                                  >
                                    {completed.has(l.id) ? '✓' : '▶'}
                                  </span>
                                  <span className="flex-1 font-medium">{l.title}</span>
                                  {quizzes > 0 && (
                                    <span className="hidden text-xs text-ink-soft/80 sm:inline">
                                      {scored}/{quizzes} exercises
                                    </span>
                                  )}
                                  <span className="text-xs text-ink-soft/80">{l.minutes} min</span>
                                </Link>
                              </li>
                            )
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
          {hidden.length > 0 && (
            <p className="mt-4 rounded-xl bg-line/[0.03] px-4 py-3 text-sm text-ink-soft/80 ring-1 ring-line/10">
              {hidden.length === 1 ? `1 unit is` : `${hidden.length} units are`} only for {MODULE_LABEL[module === 'academic' ? 'general' : 'academic']} (
              {hidden.map((u) => u.title).join(', ')}). You’re studying for <strong className="text-ink">{MODULE_LABEL[module]}</strong>.{' '}
              <Link to="/profile" className="font-semibold text-cam-500 hover:underline">
                Change in Profile
              </Link>
            </p>
          )}
        </div>
        {course.outcomes.length > 0 && (
          <aside>
            <div className="sticky top-24 rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-line/5">
              <h3 className="font-extrabold">What you’ll learn</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className={cx('mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white', st.bg)}>✓</span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
