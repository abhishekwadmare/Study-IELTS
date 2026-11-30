import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { findLesson } from '../content/courses'
import { SKILL_STYLE } from '../content/skills'
import { useProgress, useStudyTimer } from '../lib/progress'
import { LessonBlocks } from '../components/LessonBlocks'
import { PassageCard } from '../components/PassageCard'
import { Button, cx } from '../components/ui'
import { fireConfetti } from '../components/Celebrations'
import { StatPills } from '../layouts/AppLayout'

export default function LessonPage() {
  const { courseId, lessonId } = useParams()
  const ref = findLesson(courseId, lessonId)
  const nav = useNavigate()
  const { completed, startLesson, completeLesson } = useProgress()
  const [menu, setMenu] = useState(false)
  const [reader, setReader] = useState(false)
  const [saving, setSaving] = useState(false)
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  useStudyTimer()

  useEffect(() => {
    if (ref) void startLesson(ref.lesson.id)
    window.scrollTo({ top: 0 })
    setMenu(false)
    setReader(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId])

  if (!ref) return <Navigate to={`/courses/${courseId ?? ''}`} replace />
  const { course, unit, lesson, index, flat } = ref
  const st = SKILL_STYLE[course.id]
  const prev = flat[index - 1]
  const next = flat[index + 1]
  const isDone = completed.has(lesson.id)
  const passages = lesson.blocks.flatMap((b) => (b.type === 'passage' ? [b.passage] : []))
  const unitDone = unit.lessons.filter((l) => completed.has(l.id) || l.id === lesson.id).length === unit.lessons.length

  const finish = async () => {
    setSaving(true)
    await completeLesson(lesson.id)
    setSaving(false)
    if (unitDone) fireConfetti(160)
    if (next) nav(`/learn/${course.id}/${next.id}`)
    else nav(`/courses/${course.id}`)
  }

  const curriculum = (
    <nav className="space-y-5">
      {course.units
        .filter((u) => u.lessons.length)
        .map((u) => (
          <div key={u.id}>
            <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-navy-700/50">
              Unit {u.number} · {u.title}
            </p>
            <ul className="mt-1.5 space-y-0.5">
              {u.lessons.map((l) => (
                <li key={l.id}>
                  <Link
                    to={`/learn/${course.id}/${l.id}`}
                    className={cx(
                      'flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm',
                      l.id === lesson.id ? cx('font-semibold', st.soft, st.text) : 'text-navy-700/80 hover:bg-navy-900/5',
                    )}
                  >
                    <span
                      className={cx(
                        'grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold',
                        completed.has(l.id) ? 'bg-emerald-500 text-white' : 'bg-navy-900/8 text-navy-700/60',
                      )}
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

  return (
    <div className="min-h-screen">
      <motion.div className="fixed left-0 right-0 top-0 z-40 h-1 origin-left lg:left-64" style={{ scaleX: bar, background: st.hex }} />

      {/* Mobile lesson header */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-navy-900/5 bg-white/90 px-4 backdrop-blur-lg lg:hidden">
        <Link to={`/courses/${course.id}`} className="text-xl text-navy-700" aria-label="Back to course">
          ←
        </Link>
        <p className="min-w-0 flex-1 truncate text-sm font-semibold">{unit.title}</p>
        <button onClick={() => setMenu(true)} className="cursor-pointer rounded-lg px-2 py-1 text-sm font-semibold text-cam-500">
          Lessons
        </button>
      </header>

      {/* Passage side panel: read and answer at the same time */}
      {passages.length > 0 && (
        <>
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setReader((r) => !r)}
            className="fixed bottom-5 right-5 z-40 flex cursor-pointer items-center gap-2 rounded-full bg-reading px-5 py-3 text-sm font-bold text-white shadow-xl shadow-reading/30"
          >
            📄 {reader ? 'Hide passage' : 'Passage'}
          </motion.button>
          <AnimatePresence>
            {reader && (
              <motion.aside
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed inset-y-0 right-0 z-30 w-full max-w-xl overflow-y-auto border-l border-navy-900/10 bg-[#f7f9fc] p-4 pb-24 shadow-2xl sm:w-[min(36rem,50vw)]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold">Passage</p>
                  <button onClick={() => setReader(false)} className="cursor-pointer text-xl text-navy-700" aria-label="Close passage">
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
      )}

      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-navy-950/40" onClick={() => setMenu(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute inset-y-0 right-0 w-80 max-w-[85vw] overflow-y-auto bg-white p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="font-bold">{course.title}</p>
                <button onClick={() => setMenu(false)} className="cursor-pointer text-xl">
                  ✕
                </button>
              </div>
              {curriculum}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto flex max-w-6xl gap-8 px-4 sm:px-6">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-72 shrink-0 overflow-y-auto py-8 xl:block">{curriculum}</aside>

        <article className="min-w-0 max-w-3xl flex-1 py-6 sm:py-8">
          <div className="hidden items-center justify-between lg:flex">
            <Link to={`/courses/${course.id}`} className="text-sm font-semibold text-navy-700/60 hover:text-navy-900">
              ← {course.title}
            </Link>
          </div>
          <div className="lg:hidden">
            <StatPills />
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
            <p className={cx('text-xs font-bold uppercase tracking-wider', st.text)}>
              Unit {unit.number} · {unit.title}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{lesson.title}</h1>
            <p className="mt-2 flex items-center gap-3 text-sm text-navy-700/60">
              <span>⏱ {lesson.minutes} min</span>
              <span>· {lesson.blocks.filter((b) => b.type === 'quiz').length} exercises</span>
              {isDone && <span className="font-semibold text-emerald-600">· ✓ Completed</span>}
            </p>
          </motion.div>

          <div className="mt-6">
            <LessonBlocks blocks={lesson.blocks} accent={st.hex} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-center text-white sm:p-8"
          >
            <p className="text-3xl">{isDone ? '🌟' : '🎉'}</p>
            <h2 className="mt-2 text-xl font-extrabold">{isDone ? 'You’ve completed this lesson' : 'Finished the lesson?'}</h2>
            <p className="mt-1 text-sm text-white/70">{isDone ? 'Review any time, or move on.' : 'Mark it complete to earn XP and keep your streak alive.'}</p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              {prev && (
                <Button variant="ghost" className="text-white ring-1 ring-white/20 hover:bg-white/10" onClick={() => nav(`/learn/${course.id}/${prev.id}`)}>
                  ← Previous
                </Button>
              )}
              <Button size="lg" loading={saving} onClick={finish} style={{ background: st.hex }}>
                {isDone ? (next ? 'Next lesson →' : 'Back to course') : next ? 'Complete & continue →' : 'Complete course 🏁'}
              </Button>
            </div>
          </motion.div>
        </article>
      </div>
    </div>
  )
}
