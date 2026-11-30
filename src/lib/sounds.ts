// Short, quiet sound effects synthesised with the Web Audio API (no files to download).
import { getPrefs } from './prefs'

let ctx: AudioContext | null = null

function audio() {
  if (!getPrefs().sound) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(c: AudioContext, freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.12) {
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, c.currentTime + start)
  g.gain.setValueAtTime(0.0001, c.currentTime + start)
  g.gain.exponentialRampToValueAtTime(vol, c.currentTime + start + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur)
  o.connect(g).connect(c.destination)
  o.start(c.currentTime + start)
  o.stop(c.currentTime + start + dur + 0.05)
}

export const sfx = {
  /** All answers right. */
  correct() {
    const c = audio()
    if (!c) return
    tone(c, 880, 0, 0.18)
    tone(c, 1318.5, 0.09, 0.28)
  },
  /** Some answers wrong. */
  wrong() {
    const c = audio()
    if (!c) return
    tone(c, 220, 0, 0.22, 'triangle', 0.1)
    tone(c, 185, 0.12, 0.28, 'triangle', 0.1)
  },
  /** Mixed result. */
  partial() {
    const c = audio()
    if (!c) return
    tone(c, 659.3, 0, 0.18)
  },
  /** Lesson complete. */
  complete() {
    const c = audio()
    if (!c) return
    ;[523.3, 659.3, 784].forEach((f, i) => tone(c, f, i * 0.09, 0.25))
  },
  /** Level up / approval. */
  fanfare() {
    const c = audio()
    if (!c) return
    ;[523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(c, f, i * 0.11, 0.32, 'triangle', 0.13))
    tone(c, 1318.5, 0.5, 0.5, 'sine', 0.1)
  },
}
