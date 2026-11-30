// XP, levels and streak maths. Pure functions so they are easy to reason about.

export const XP = {
  lesson: 20,
  quizPerCorrect: 2,
  perfectBonus: 10,
} as const

/** XP needed to reach each level: 0, 100, 250, 450, 700, ... (each step +50 more). */
export function levelThreshold(level: number): number {
  let total = 0
  for (let l = 1; l < level; l++) total += 100 + (l - 1) * 50
  return total
}

export function levelFor(xp: number) {
  let level = 1
  while (xp >= levelThreshold(level + 1)) level++
  const floor = levelThreshold(level)
  const next = levelThreshold(level + 1)
  return { level, into: xp - floor, span: next - floor, progress: (xp - floor) / (next - floor), title: levelTitle(level) }
}

const TITLES = ['Starter', 'Explorer', 'Learner', 'Achiever', 'Scholar', 'Expert', 'Master', 'Band 9 Hero']
export function levelTitle(level: number) {
  return TITLES[Math.min(level - 1, TITLES.length - 1)]
}

export function localDay(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** Consecutive active days ending today (or yesterday, so the streak survives until tonight). */
export function streakFrom(activeDays: Set<string>): number {
  const d = new Date()
  if (!activeDays.has(localDay(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (activeDays.has(localDay(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

/** Normalise a typed answer for comparison. */
export function normalise(s: string): string {
  return s
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[-–—_/]/g, ' ')
    .replace(/[.,!?;:"()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
