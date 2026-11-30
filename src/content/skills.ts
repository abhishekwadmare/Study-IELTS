import type { Skill } from './types'

// Tailwind class names must appear in full so the compiler keeps them.
export const SKILL_STYLE: Record<
  Skill,
  { label: string; hex: string; bg: string; text: string; soft: string; ring: string; gradient: string; emoji: string }
> = {
  listening: {
    label: 'Listening',
    hex: '#0fa3a3',
    bg: 'bg-listening',
    text: 'text-listening',
    soft: 'bg-listening-soft',
    ring: 'ring-listening/30',
    gradient: 'from-listening to-teal-700',
    emoji: '🎧',
  },
  reading: {
    label: 'Reading',
    hex: '#2f6fed',
    bg: 'bg-reading',
    text: 'text-reading',
    soft: 'bg-reading-soft',
    ring: 'ring-reading/30',
    gradient: 'from-reading to-indigo-700',
    emoji: '📖',
  },
  writing: {
    label: 'Writing',
    hex: '#f0624d',
    bg: 'bg-writing',
    text: 'text-writing',
    soft: 'bg-writing-soft',
    ring: 'ring-writing/30',
    gradient: 'from-writing to-rose-700',
    emoji: '✍️',
  },
  speaking: {
    label: 'Speaking',
    hex: '#8b5cf6',
    bg: 'bg-speaking',
    text: 'text-speaking',
    soft: 'bg-speaking-soft',
    ring: 'ring-speaking/30',
    gradient: 'from-speaking to-violet-800',
    emoji: '🎤',
  },
  tests: {
    label: 'Practice Tests',
    hex: '#0b2545',
    bg: 'bg-navy-900',
    text: 'text-navy-900',
    soft: 'bg-cam-100',
    ring: 'ring-navy-900/30',
    gradient: 'from-navy-800 to-navy-950',
    emoji: '🏁',
  },
}
