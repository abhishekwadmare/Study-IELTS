import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import type { Block, Passage } from '../content/types'
import { findLesson, loadLessonBlocks, unitsFor, type LessonRef } from '../content/courses'
import { useModule } from '../lib/auth'
import { SKILL_STYLE } from '../content/skills'
import { useProgress, useStudyTimer } from '../lib/progress'
import { sfx } from '../lib/sounds'
import { LessonBlocks } from '../components/LessonBlocks'
import { ExamPaper } from '../components/ExamPaper'
import type { ExamMode } from '../lib/exam'
import { PassageCard } from '../components/PassageCard'
import { AudioProvider, useAudioActive } from '../components/AudioPlayer'
import { Button, cx } from '../components/ui'
import { fireConfetti } from '../components/Celebrations'
import { SoundToggle, StatPills } from '../layouts/AppLayout'

export default function LessonPage() {
  const { courseId, lessonId } = useParams()
  const ref = findLesson(courseId, lessonId, useModule())
  if (!ref) return <Navigate to={`/courses/${courseId ?? ''}`} replace />
  // A fresh audio player per lesson: leaving a lesson stops its recording.
  return (
    <AudioProvider key={ref.lesson.id}>
      <LessonView lessonRef={ref} />
    </AudioProvider>
  )
}

function useLessonBlocks(courseId: string, lessonId: string) {
  const [state, setState] = useState<{ id: string; blocks: Block[] | null; error: boolean }>({ id: lessonId, blocks: null, error: false })
  useEffect(() => {
    let active = true
    setState({ id: lessonId, blocks: null, error: false })
    loadLessonBlocks(courseId, lessonId)
      .then((blocks) => active && setState({ id: lessonId, blocks, error: false }))
      .catch(() => active && setState({ id: lessonId, blocks: null, error: true }))
    return () => {
      active = false
    }
  }, [courseId, lessonId])
  return state.id === lessonId ? state : { blocks: null, error: false }
}

function Curriculum({ lessonRef }: { lessonRef: LessonRef }) {
  const { completed } = useProgress()
  const module = useModule()
  const { course, lesson } = lessonRef
  const st = SKILL_STYLE[course.id]
  return (
    <nav className="space-y-5" aria-label="Lessons in this course">
      {unitsFor(course, module)
        .filter((u) => u.lessons.length || u.lessons.some((l) => l.id === lesson.id))
        .map((u) => (
          <div key={u.id}>
            <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-ink-soft/80">
              Unit {u.number} · {u.title}
            </p>
            <ul className="mt-1.5 space-y-0.5">
              {u.lessons.map((l) => (
                <li key={l.id}>
                  <Link
                    to={`/learn/${course.id}/${l.id}`}
                    aria-current={l.id === lesson.id ? 'page' : undefined}
                    className={cx('flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm', l.id === lesson.id ? cx('font-semibold', st.soft, st.text) : 'text-ink-soft hover:bg-line/5')}
                  >
                    <span
                      className={cx(
                        'grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold',
                        completed.has(l.id) ? 'bg-emerald-600 text-white' : 'bg-line/10 text-ink-soft',
                      )}
                      aria-label={completed.has(l.id) ? 'Completed' : undefined}
                    >
                      {completed.has(l.id) ? '✓' : ''}
                    </span>
                    <span className="line-clamp-2">{l.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </nav>
  )
}

function PassageButton({ passages, open, setOpen }: { passages: Passage[]; open: boolean; setOpen: (o: boolean) => void }) {
  const audioActive = useAudioActive()
  if (!passages.length) return null
  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={cx(
          'fixed right-5 z-40 flex cursor-pointer items-center gap-2 rounded-full bg-reading px-5 py-3 text-sm font-bold text-white shadow-xl shadow-reading/30',
          audioActive ? 'bottom-24' : 'bottom-5',
        )}
      >
        📄 {open ? 'Hide passage' : 'Passage'}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            aria-label="Reading passage"
            className="fixed inset-y-0 right-0 z-30 w-full max-w-xl overflow-y-auto border-l border-line/10 bg-page p-4 pb-28 shadow-2xl sm:w-[min(36rem,50vw)]"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold">Passage</p>
              <button onClick={() => setOpen(false)} className="cursor-pointer text-xl text-ink-soft" aria-label="Close passage">
                ✕
              </button>
            </div>
            <div className="space-y-4">
              {passages.map((p) => (
                <PassageCard key={p.id} passage={p} compact />
              ))}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}

function LessonView({ lessonRef }: { lessonRef: LessonRef }) {
  const { course, unit, lesson, index, flat } = lessonRef
  const nav = useNavigate()
  const { completed, quizBest, startLesson, completeLesson } = useProgress()
  const { blocks, error } = useLessonBlocks(course.id, lesson.id)
  const [menu, setMenu] = useState(false)
  const [sidebar, setSidebar] = useState(true)
  const [reader, setReader] = useState(false)
  const [saving, setSaving] = useState(false)
  const [examMode, setExamMode] = useState<ExamMode>('idle')
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  useStudyTimer()

  useEffect(() => {
    void startLesson(lesson.id)
    window.scrollTo({ top: 0 })
    setMenu(false)
    setReader(false)
    setExamMode('idle')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id])

  const st = SKILL_STYLE[course.id]
  const prev = flat[index - 1]
  const next = flat[index + 1]
  const isDone = completed.has(lesson.id)
  const unitDone = unit.lessons.every((l) => completed.has(l.id) || l.id === lesson.id)
  // In a test paper the passages stay hidden until the timer starts.
  const passages = lesson.exam && examMode === 'idle' ? [] : (blocks ?? []).flatMap((b) => (b.type === 'passage' ? [b.passage] : []))
  const required = lesson.quizIds
  const checkedCount = required.filter((id) => quizBest.has(id)).length
  const canComplete = isDone || checkedCount === required.length
  const firstUnchecked = required.find((id) => !quizBest.has(id))

  const finish = async () => {
    setSaving(true)
    await completeLesson(lesson.id)
    setSaving(false)
    if (!isDone) {
      sfx.complete()
      if (unitDone) fireConfetti(160)
    }
    nav(next ? `/learn/${course.id}/${next.id}` : `/courses/${course.id}`)
  }

  return (
    <div className="min-h-screen">
      <motion.div className="fixed left-0 right-0 top-0 z-50 h-1 origin-left" style={{ scaleX: bar, background: st.hex }} />

      {/* Lesson top bar */}
      <header className="sticky top-0 z-30 border-b border-line/5 bg-surface/90 backdrop-blur-lg">
        <div className="flex h-14 items-center gap-2 px-3 sm:px-4">
          <Link to={`/courses/${course.id}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-lg text-ink-soft hover:bg-line/5" aria-label={`Back to ${course.title}`}>
            ←
          </Link>
          <button
            onClick={() => setSidebar((s) => !s)}
            className="hidden h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-semibold text-ink-soft ring-1 ring-line/10 hover:bg-line/5 lg:flex"
            aria-pressed={sidebar}
          >
            ☰ {sidebar ? 'Hide lessons' : 'Show lessons'}
          </button>
          <div className="min-w-0 flex-1 px-1">
            <p className="truncate text-sm font-semibold">{course.title}</p>
            <p className="truncate text-xs text-ink-soft/80">
              Lesson {index + 1} of {flat.length}
            </p>
          </div>
          <div className="hidden sm:block">
            <StatPills />
          </div>
          <SoundToggle />
          <button onClick={() => setMenu(true)} className="cursor-pointer rounded-full px-3 py-1.5 text-sm font-semibold text-cam-500 ring-1 ring-cam-100 lg:hidden">
            Lessons
          </button>
        </div>
      </header>

      {/* Mobile / tablet lesson drawer */}
      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-navy-950/50" onClick={() => setMenu(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute inset-y-0 right-0 w-80 max-w-[85vw] overflow-y-auto bg-surface p-4"
              role="dialog"
              aria-label="Lessons"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="font-bold">{course.title}</p>
                <button onClick={() => setMenu(false)} className="cursor-pointer text-xl" aria-label="Close lessons">
                  ✕
                </button>
              </div>
              <Curriculum lessonRef={lessonRef} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PassageButton passages={passages} open={reader} setOpen={setReader} />

      <div className="flex">
        <AnimatePresence initial={false}>
          {sidebar && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 288, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 overflow-y-auto overflow-x-hidden border-r border-line/5 bg-surface lg:block"
            >
              <div className="w-72 px-3 py-6">
                <Curriculum lessonRef={lessonRef} />
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <article className="mx-auto w-full min-w-0 max-w-3xl px-4 pb-32 pt-6 sm:px-6 sm:pt-8">
          <div className="mb-4 sm:hidden">
            <StatPills />
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className={cx('text-xs font-bold uppercase tracking-wider', st.text)}>
              Unit {unit.number} · {unit.title}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{lesson.title}</h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 text-sm text-ink-soft/80">
              <span>⏱ {lesson.minutes} min</span>
              {lesson.exam ? <span>· 40 questions</span> : <span>· {required.length} exercises</span>}
              {isDone && <span className="font-semibold text-emerald-700">· ✓ Completed</span>}
            </p>
          </motion.div>

          <div className="mt-6">
            {blocks ? (
              lesson.exam ? (
                <ExamPaper
                  paper={lesson.exam}
                  blocks={blocks}
                  lessonId={lesson.id}
                  quizIds={required}
                  accent={st.hex}
                  mode={examMode}
                  setMode={setExamMode}
                />
              ) : (
                <LessonBlocks blocks={blocks} accent={st.hex} lessonId={lesson.id} />
              )
            ) : error ? (
              <div className="rounded-2xl bg-rose-50 p-5 text-sm text-rose-800 ring-1 ring-rose-100">
                Couldn’t load this lesson. Check your connection and{' '}
                <button className="cursor-pointer font-semibold underline" onClick={() => window.location.reload()}>
                  try again
                </button>
                .
              </div>
            ) : (
              <div className="space-y-4" aria-busy="true" aria-label="Loading lesson">
                {[80, 100, 60, 100].map((w, i) => (
                  <div key={i} className="h-4 animate-pulse rounded bg-line/10 motion-reduce:animate-none" style={{ width: `${w}%` }} />
                ))}
                <div className="h-40 animate-pulse rounded-2xl bg-line/10 motion-reduce:animate-none" />
              </div>
            )}
          </div>

          {blocks && !(lesson.exam && examMode !== 'submitted' && !isDone) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-center text-white sm:p-8"
            >
              <p className="text-3xl">{isDone ? '🌟' : canComplete ? '🎉' : '📝'}</p>
              <h2 className="mt-2 text-xl font-extrabold">
                {isDone ? 'You’ve completed this lesson' : canComplete ? 'Nice work! Ready to finish?' : 'Almost there!'}
              </h2>
              <p className="mt-1 text-sm text-white/80">
                {isDone
                  ? 'Review any time, or move on.'
                  : canComplete
                    ? 'Mark it complete to earn XP and keep your streak alive.'
                    : `Check every exercise to finish this lesson: ${checkedCount} of ${required.length} done.`}
              </p>
              {!canComplete && (
                <div className="mx-auto mt-4 h-2 max-w-xs overflow-hidden rounded-full bg-white/15">
                  <div className="h-full rounded-full transition-[width]" style={{ width: `${(checkedCount / required.length) * 100}%`, background: st.hex }} />
                </div>
              )}
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                {prev && (
                  <Button variant="ghost" className="text-white ring-1 ring-white/20 hover:bg-white/10" onClick={() => nav(`/learn/${course.id}/${prev.id}`)}>
                    ← Previous
                  </Button>
                )}
                {canComplete ? (
                  <Button size="lg" loading={saving} onClick={finish} style={{ background: st.hex }}>
                    {isDone ? (next ? 'Next lesson →' : 'Back to course') : next ? 'Complete & continue →' : 'Complete course 🏁'}
                  </Button>
                ) : (
                  <Button
                    size="lg"
                    style={{ background: st.hex }}
                    onClick={() => document.getElementById(`quiz-${firstUnchecked}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  >
                    Go to next exercise ↑
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </article>
      </div>
    </div>
  )
}
