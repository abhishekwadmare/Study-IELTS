import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import type { Passage } from '../content/types'
import { Button, Inline, cx } from './ui'

export function wordCount(p: Passage) {
  return p.paragraphs.reduce((n, para) => n + para.text.split(/\s+/).filter(Boolean).length, 0)
}

function SkimTimer({ words }: { words: number }) {
  const [start, setStart] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [done, setDone] = useState(false)
  const target = Math.round((words / 100) * 30)

  useEffect(() => {
    if (start === null || done) return
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 250)
    return () => clearInterval(t)
  }, [start, done])

  const over = elapsed > target
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl bg-cam-50 px-4 py-3 text-sm ring-1 ring-cam-100">
      <span className="font-semibold">⏱ Skim challenge</span>
      <span className="text-navy-700/70">Target: {target}s for {words} words</span>
      {start !== null && (
        <motion.span key={elapsed} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className={cx('font-mono text-base font-bold tabular-nums', over ? 'text-rose-600' : 'text-emerald-600')}>
          {elapsed}s
        </motion.span>
      )}
      <span className="ml-auto flex gap-2">
        {start === null || done ? (
          <Button
            size="sm"
            onClick={() => {
              setStart(Date.now())
              setElapsed(0)
              setDone(false)
            }}
          >
            {done ? 'Try again' : 'Start'}
          </Button>
        ) : (
          <Button size="sm" variant="success" onClick={() => setDone(true)}>
            Done!
          </Button>
        )}
      </span>
      {done && (
        <p className="w-full text-sm font-semibold">
          {over ? `${elapsed - target}s over target. Focus on nouns and verbs, and skip the details.` : `🎉 ${target - elapsed}s under target. Great skimming!`}
        </p>
      )}
    </div>
  )
}

export function PassageCard({ passage, compact = false }: { passage: Passage; compact?: boolean }) {
  const words = useMemo(() => wordCount(passage), [passage])
  return (
    <article className={cx('rounded-2xl bg-white ring-1 ring-navy-900/10', compact ? 'p-4' : 'my-6 p-5 shadow-sm sm:p-7')}>
      {!compact && passage.skimTimer && <SkimTimer words={words} />}
      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-reading">Reading passage · {words} words</p>
      <h3 className="mt-1 text-xl font-extrabold leading-tight sm:text-2xl">{passage.title}</h3>
      {passage.subtitle && <p className="mt-1 italic text-navy-700/70">{passage.subtitle}</p>}
      <div className="mt-4 space-y-3.5 font-[Georgia,serif] text-[15.5px] leading-[1.75] text-navy-900">
        {passage.paragraphs.map((p, i) => (
          <p key={i} className={cx(p.label && 'relative pl-9')}>
            {p.label && (
              <span className="absolute left-0 top-0.5 grid h-6 w-6 place-items-center rounded-md bg-reading font-sans text-xs font-bold text-white">{p.label}</span>
            )}
            <Inline text={p.text} />
          </p>
        ))}
      </div>
      {passage.footnotes && (
        <ol className="mt-5 space-y-1 border-t border-navy-900/10 pt-3 text-xs text-navy-700/70">
          {passage.footnotes.map((f, i) => (
            <li key={i}>
              <sup>{i + 1}</sup> {f}
            </li>
          ))}
        </ol>
      )}
    </article>
  )
}
