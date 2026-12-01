import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Block } from '../content/types'
import { AudioPlayer, VideoPlayer } from './AudioPlayer'
import { Quiz } from './Quiz'
import { FIGURES } from '../content/figures'
import { PassageCard } from './PassageCard'
import { ChartView } from './ChartView'
import { WritingTask } from './WritingTask'
import { SpeakingTask } from './SpeakingTask'
import { Button, Inline, Md, cx } from './ui'
import { useProgress } from '../lib/progress'
import { useNote } from '../lib/notes'

const TIP = {
  test: { label: 'Test Tip', icon: '🎯', cls: 'bg-cam-50 ring-cam-100', badge: 'bg-cam-600 text-white' },
  study: { label: 'Study Tip', icon: '📚', cls: 'bg-amber-50 ring-amber-100', badge: 'bg-gold text-navy-950' },
  note: { label: 'Note', icon: '📝', cls: 'bg-line/[0.03] ring-line/10', badge: 'bg-navy-700 text-white' },
}

/** For each transcript, the exercise that must be checked before it unlocks (same track, closest before it). */
function transcriptGuards(blocks: Block[]) {
  const guards = new Map<number, string>()
  blocks.forEach((b, i) => {
    if (b.type !== 'transcript') return
    const before = blocks.slice(0, i).flatMap((x) => (x.type === 'quiz' ? [x.quiz] : []))
    const guard = [...before].reverse().find((q) => q.track === b.track) ?? before[before.length - 1]
    if (guard) guards.set(i, guard.id)
  })
  return guards
}

export function LessonBlocks({ blocks, accent, lessonId }: { blocks: Block[]; accent: string; lessonId: string }) {
  const guards = transcriptGuards(blocks)
  return (
    <div className="text-[15.5px] leading-relaxed text-ink">
      {blocks.map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
        >
          <BlockView block={b} accent={accent} noteId={`${lessonId}#${i}`} guard={guards.get(i)} />
        </motion.div>
      ))}
    </div>
  )
}

function BlockView({ block: b, accent, noteId, guard }: { block: Block; accent: string; noteId: string; guard?: string }) {
  switch (b.type) {
    case 'text':
      return <Md text={b.md} className="my-4" />
    case 'heading':
      return <h3 className="mb-2 mt-8 text-lg font-bold text-ink">{b.text}</h3>
    case 'tip': {
      const t = TIP[b.kind]
      return (
        <aside className={cx('my-5 flex gap-3 rounded-2xl p-4 ring-1', t.cls)}>
          <span className="text-2xl leading-none">{t.icon}</span>
          <div>
            <span className={cx('inline-block rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide', t.badge)}>{t.label}</span>
            <Md text={b.md} className="mt-1.5 text-[15px]" />
          </div>
        </aside>
      )
    }
    case 'list': {
      const Tag = b.ordered ? 'ol' : 'ul'
      return (
        <Tag className={cx('my-4 space-y-1.5 pl-6', b.ordered ? 'list-decimal' : 'list-disc')}>
          {b.items.map((it, i) => (
            <li key={i}>
              <Inline text={it} />
            </li>
          ))}
        </Tag>
      )
    }
    case 'keypoints':
      return (
        <div className="my-5 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-5 text-white">
          {b.title && <p className="mb-3 text-sm font-bold uppercase tracking-wider text-cam-400">{b.title}</p>}
          <ul className="space-y-2.5">
            {b.items.map((it, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-3"
              >
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold" style={{ background: accent }}>
                  {i + 1}
                </span>
                <span className="text-white/90 [&_strong]:text-white">
                  <Inline text={it} />
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      )
    case 'table':
      return (
        <figure className="my-5 overflow-x-auto rounded-2xl ring-1 ring-line/10">
          {b.caption && <figcaption className="bg-line/[0.03] px-4 py-2.5 text-sm font-semibold">{b.caption}</figcaption>}
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="text-white" style={{ background: accent }}>
                {b.head.map((h) => (
                  <th key={h} className="px-4 py-2.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line/5 bg-surface">
              {b.rows.map((r, i) => (
                <tr key={i} className="align-top">
                  {r.map((c, j) => (
                    <td key={j} className={cx('px-4 py-2.5', j === 0 && 'font-medium')}>
                      <Md text={c} className="space-y-1" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      )
    case 'audio':
      return <AudioPlayer track={b.track} title={b.title} accent={accent} />
    case 'video':
      return <VideoPlayer video={b.video} title={b.title} />
    case 'quiz':
      return <Quiz quiz={b.quiz} accent={accent} />
    case 'transcript':
      return <Transcript track={b.track} md={b.md} guard={guard} />
    case 'reflect':
      return <Reflect prompt={b.prompt} model={b.model} accent={accent} noteId={noteId} />
    case 'chart':
      return <ChartView chart={b.chart} />
    case 'write':
      return <WritingTask task={b.task} accent={accent} />
    case 'speak':
      return <SpeakingTask task={b.task} accent={accent} />
    case 'passage':
      return <PassageCard passage={b.passage} />
    case 'figure': {
      const Fig = FIGURES[b.name]
      return (
        <figure className="my-5">
          {Fig ? <Fig /> : <p className="text-sm text-rose-600">Missing figure: {b.name}</p>}
          {b.caption && <figcaption className="mt-2 text-center text-sm text-ink-soft/80">{b.caption}</figcaption>}
        </figure>
      )
    }
  }
}

function Transcript({ track, md, guard }: { track: number; md: string; guard?: string }) {
  const [open, setOpen] = useState(false)
  const { quizBest } = useProgress()
  const locked = Boolean(guard && !quizBest.has(guard))
  return (
    <div className={cx('my-4 rounded-2xl ring-1 ring-line/10', locked ? 'bg-line/[0.03]' : 'bg-surface')}>
      <button
        onClick={() => !locked && setOpen((o) => !o)}
        disabled={locked}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold disabled:cursor-not-allowed"
      >
        <span>
          {locked ? '🔒' : '📄'} Transcript · Track {String(track).padStart(2, '0')}
          {locked && <span className="ml-2 font-normal text-ink-soft/80">Check your answers above to unlock</span>}
        </span>
        {!locked && <motion.span animate={{ rotate: open ? 180 : 0 }}>⌄</motion.span>}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <Md text={md} className="border-t border-line/5 px-4 py-4 text-sm leading-relaxed text-ink-soft" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Reflect({ prompt, model, accent, noteId }: { prompt: string; model?: string; accent: string; noteId: string }) {
  const note = useNote(noteId)
  const [show, setShow] = useState(false)
  return (
    <div className="my-6 rounded-2xl bg-surface p-5 ring-1 ring-line/10">
      <p className="mb-1 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>
        ✏️ Your turn
      </p>
      <Md text={prompt} />
      <textarea
        value={note.text}
        onChange={(e) => note.update(e.target.value)}
        rows={4}
        aria-label="Your notes"
        placeholder={note.status === 'loading' ? 'Loading your notes…' : 'Write your notes here…'}
        className="mt-3 w-full rounded-xl bg-cam-50 p-3 text-sm text-ink outline-none ring-1 ring-cam-100 placeholder:text-ink-soft/70 focus:bg-surface focus:ring-2 focus:ring-cam-400"
      />
      {note.canSave && (
        <p className="mt-1 h-4 text-right text-[11px] text-ink-soft/80" aria-live="polite">
          {note.status === 'saving' ? 'Saving…' : note.status === 'saved' ? '✓ Saved to your account' : note.status === 'error' ? '⚠ Couldn’t save, check your connection' : ''}
        </p>
      )}
      {model && (
        <>
          <Button variant="secondary" size="sm" className="mt-2" onClick={() => setShow((s) => !s)}>
            {show ? 'Hide' : 'Compare with'} suggested answer
          </Button>
          <AnimatePresence>
            {show && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <Md text={model} className="mt-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900 ring-1 ring-emerald-100" />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}
