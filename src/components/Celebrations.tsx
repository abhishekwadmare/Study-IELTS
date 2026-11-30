import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useProgress } from '../lib/progress'
import { Button } from './ui'
import { sfx } from '../lib/sounds'

// --- Confetti -------------------------------------------------------------
const COLORS = ['#1e6fd9', '#0fa3a3', '#f0624d', '#8b5cf6', '#f5b72e', '#22c55e']
type Piece = { id: number; x: number; drift: number; rotate: number; delay: number; color: string; size: number; round: boolean }
let burstId = 0

export function fireConfetti(amount = 90) {
  window.dispatchEvent(new CustomEvent('confetti', { detail: amount }))
}

export function ConfettiLayer() {
  const [pieces, setPieces] = useState<Piece[]>([])
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const on = (e: Event) => {
      if (reduce) return
      const n = (e as CustomEvent<number>).detail
      const batch: Piece[] = Array.from({ length: n }, () => ({
        id: burstId++,
        x: Math.random() * 100,
        drift: (Math.random() - 0.5) * 30,
        rotate: Math.random() * 720 - 360,
        delay: Math.random() * 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 6 + Math.random() * 8,
        round: Math.random() > 0.6,
      }))
      setPieces((p) => [...p, ...batch])
      setTimeout(() => setPieces((p) => p.filter((x) => !batch.includes(x))), 3200)
    }
    window.addEventListener('confetti', on)
    return () => window.removeEventListener('confetti', on)
  }, [])
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 block"
          style={{ left: `${p.x}vw`, width: p.size, height: p.round ? p.size : p.size * 0.45, background: p.color, borderRadius: p.round ? 999 : 2 }}
          initial={{ y: -20, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: '105vh', x: `${p.drift}vw`, rotate: p.rotate, opacity: [1, 1, 0.8] }}
          transition={{ duration: 2.4 + Math.random(), delay: p.delay, ease: [0.2, 0.6, 0.4, 1] }}
        />
      ))}
    </div>
  )
}

// --- XP toasts and level-up modal ----------------------------------------
export function Celebrations() {
  const { celebrations, dismiss } = useProgress()
  const toasts = celebrations.filter((c) => c.kind === 'xp')
  const levelUp = celebrations.find((c) => c.kind === 'level')

  const toastKey = toasts.map((t) => t.id).join(',')
  useEffect(() => {
    if (!toastKey) return
    const ids = toastKey.split(',').map(Number)
    const timers = ids.map((id) => setTimeout(() => dismiss(id), 2600))
    return () => timers.forEach(clearTimeout)
  }, [toastKey, dismiss])

  useEffect(() => {
    if (levelUp) {
      fireConfetti(140)
      sfx.fanfare()
    }
  }, [levelUp])

  return (
    <>
      <div className="pointer-events-none fixed left-1/2 top-4 z-50 flex -translate-x-1/2 flex-col items-center gap-2">
        <AnimatePresence>
          {toasts.map((t) =>
            t.kind === 'xp' ? (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: -20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                className="flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white shadow-xl"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-xs text-navy-950">⚡</span>+{t.amount} XP
                <span className="font-normal text-white/70">· {t.label}</span>
              </motion.div>
            ) : null,
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {levelUp && levelUp.kind === 'level' && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-navy-950/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.6, rotate: -6, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="w-full max-w-sm rounded-3xl bg-surface p-8 text-center shadow-2xl"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -6, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 1, delay: 0.2 }}
                className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-gold to-orange-400 text-4xl font-extrabold text-navy-950 shadow-lg shadow-gold/40"
              >
                {levelUp.level}
              </motion.div>
              <h2 className="mt-5 text-2xl font-extrabold">Level up!</h2>
              <p className="mt-1 text-ink-soft/80">
                You are now a <strong className="text-cam-500">{levelUp.title}</strong>. Keep it going!
              </p>
              <Button className="mt-6 w-full" size="lg" onClick={() => dismiss(levelUp.id)}>
                Awesome 🎉
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
