import type { Course, Lesson, Unit } from './types'
import { listeningUnits } from './listening'
import { readingUnits } from './reading'

const stub = (prefix: string, titles: string[]): Unit[] =>
  titles.map((title, i) => ({ id: `${prefix}-${i + 1}`, number: i + 1, title, summary: '', skills: [], lessons: [] }))

/** Written units, followed by "coming soon" placeholders for the rest. */
const withStubs = (prefix: string, written: Unit[], titles: string[]): Unit[] =>
  stub(prefix, titles).map((s) => written.find((u) => u.number === s.number) ?? s)

export const COURSES: Course[] = [
  {
    id: 'listening',
    title: 'IELTS Listening',
    tagline: 'Hear it once, get it right',
    description:
      'Eight units that build every skill the Listening paper tests: predicting, spelling, numbers, paraphrase, maps, processes, opinions and lectures. Real Cambridge recordings with auto-marked exercises.',
    emoji: '🎧',
    available: true,
    units: listeningUnits,
    outcomes: [
      'Predict what you will hear before the recording starts',
      'Spell names and write numbers without losing marks',
      'Spot distractors and paraphrase like an examiner',
      'Follow directions on maps and plans',
      'Understand opinions, decisions and academic lectures',
    ],
  },
  {
    id: 'reading',
    title: 'IELTS Reading',
    tagline: 'Read smarter, not slower',
    description:
      'Eight units that take you from skimming at exam speed to True/False/Not Given, matching headings, multiple choice and General Training texts, with a passage reader you can keep open while you answer.',
    emoji: '📖',
    available: true,
    units: withStubs('reading', readingUnits, [
      'Reading strategies',
      'Descriptive passages',
      'Understanding the main ideas',
      'Locating and matching information',
      'Discursive passages',
      'Multiple-choice questions',
      'Opinions and attitudes',
      'General Training Reading',
    ]),
    outcomes: [
      'Skim 100 words in 30 seconds and find information fast',
      'Use headings, footnotes and context to understand new words',
      'Answer True/False/Not Given and Yes/No/Not Given with confidence',
      'Match headings, information and features to paragraphs',
      'Handle General Training and work-related texts',
    ],
  },
  {
    id: 'writing',
    title: 'IELTS Writing',
    tagline: 'Plan it, write it, check it',
    description: 'Task 1 charts, diagrams, maps and letters, and Task 2 essays, with model answers and band checklists.',
    emoji: '✍️',
    available: false,
    units: stub('writing', [
      'Task 1: Describing a chart, table or graph',
      'Task 1: Comparing and contrasting',
      'Task 1: Describing diagrams',
      'Task 1: Describing maps',
      'General Training Task 1: A letter',
      'Task 2: Getting ready to write',
      'Task 2: Expressing your ideas clearly',
      'Task 2: Checking and correcting',
    ]),
    outcomes: [],
  },
  {
    id: 'speaking',
    title: 'IELTS Speaking',
    tagline: 'Speak with confidence',
    description: 'All three parts of the Speaking test with 17 real exam videos, recording practice and self-assessment.',
    emoji: '🎤',
    available: false,
    units: stub('speaking', ['Part 1: Familiar topics', 'Part 2: Giving a talk', 'Part 3: Abstract topics', 'Checking, correcting and assessing']),
    outcomes: [],
  },
  {
    id: 'tests',
    title: 'Practice Tests',
    tagline: 'The real thing, timed',
    description: 'Eight full practice tests with exam timing and band score estimates. Test 1 is fully guided.',
    emoji: '🏁',
    available: false,
    units: stub('test', ['Practice Test 1 (guided)', 'Practice Test 2', 'Practice Test 3', 'Practice Test 4', 'Practice Test 5', 'Practice Test 6', 'Practice Test 7', 'Practice Test 8']),
    outcomes: [],
  },
]

export function getCourse(id: string | undefined) {
  return COURSES.find((c) => c.id === id)
}

export type LessonRef = { course: Course; unit: Unit; lesson: Lesson; index: number; flat: Lesson[] }

export function findLesson(courseId: string | undefined, lessonId: string | undefined): LessonRef | null {
  const course = getCourse(courseId)
  if (!course) return null
  const flat = course.units.flatMap((u) => u.lessons)
  const index = flat.findIndex((l) => l.id === lessonId)
  if (index < 0) return null
  const unit = course.units.find((u) => u.lessons.some((l) => l.id === lessonId))!
  return { course, unit, lesson: flat[index], index, flat }
}

/** Finds which course a lesson id belongs to. */
export function lessonLocation(lessonId: string): LessonRef | null {
  for (const c of COURSES) {
    const r = findLesson(c.id, lessonId)
    if (r) return r
  }
  return null
}

export function courseLessonIds(course: Course) {
  return course.units.flatMap((u) => u.lessons.map((l) => l.id))
}
