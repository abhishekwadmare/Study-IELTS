// Content model for courses, lessons and quizzes.
// Inline text supports **bold**, *italic* and `{{blank}}` placeholders (gap questions only).

export type Skill = 'listening' | 'reading' | 'writing' | 'speaking' | 'tests'

/** Which IELTS module a learner is preparing for. */
export type Module = 'academic' | 'general'

export type Block =
  | { type: 'text'; md: string }
  | { type: 'heading'; text: string }
  | { type: 'tip'; kind: 'test' | 'study' | 'note'; md: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'keypoints'; title?: string; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { type: 'audio'; track: number; title?: string }
  | { type: 'video'; video: number; title?: string }
  | { type: 'quiz'; quiz: Quiz }
  | { type: 'transcript'; track: number; md: string }
  | { type: 'reflect'; prompt: string; model?: string }
  /** A line, bar or pie chart drawn from data (Writing Task 1). */
  | { type: 'chart'; chart: Chart }
  /** A timed writing task with word count, model answer and band self-assessment. */
  | { type: 'write'; task: WritingTask }
  /** A speaking practice: optional prep time with notes, a recorder with a target time, and band self-assessment. */
  | { type: 'speak'; task: SpeakingTask }
  /** A reading passage. Lessons with passages get a floating "Passage" button that opens it in a side panel. */
  | { type: 'passage'; passage: Passage }
  /** A hand-drawn diagram from src/content/figures (maps, plans, machines). */
  | { type: 'figure'; name: string; caption?: string }

export type Question =
  /** Pick one option (also used for True/False/Not Given etc.). `answer` is the option index. */
  | { kind: 'choice'; id: string; prompt: string; options: string[]; answer: number; explain?: string }
  /** Pick several options. `answer` lists the correct option indexes. */
  | { kind: 'multi'; id: string; prompt: string; options: string[]; answer: number[]; explain?: string }
  /**
   * Type the missing word(s). `prompt` contains one `{{blank}}`.
   * `accept` lists every accepted answer (case/space/hyphen-insensitive).
   */
  | { kind: 'gap'; id: string; prompt: string; accept: string[]; explain?: string }
  /** Choose a letter/option from a shared list for one item (e.g. matching A–F). */
  | { kind: 'match'; id: string; prompt: string; options: string[]; answer: number; explain?: string }

export type Chart =
  | {
      kind: 'line'
      title: string
      x: (string | number)[]
      series: { name: string; values: number[] }[]
      yMin?: number
      yMax: number
      yStep: number
      unit?: string
      xLabel?: string
      yLabel?: string
      /** Shade the area between two series (e.g. a projection range). */
      band?: { from: string; to: string; label?: string }
    }
  | {
      kind: 'bar'
      title: string
      x: string[]
      series: { name: string; values: number[] }[]
      stacked?: boolean
      /** Below zero, for charts with negative values. */
      yMin?: number
      yMax: number
      yStep: number
      unit?: string
      yLabel?: string
    }
  | { kind: 'pie'; title: string; pies: { label: string; slices: { name: string; value: number }[] }[] }

export type WritingTask = {
  id: string
  title: string
  /** The task as the learner sees it (markdown). */
  prompt: string
  minWords: number
  minutes: number
  /** Which band-descriptor checklist to use. */
  criteria: 'task1' | 'letter' | 'task2'
  /** The book's model answer, shown after submitting. */
  model?: string
}

export type SpeakingTask = {
  id: string
  title: string
  /** Which part of the Speaking test this practises (sets the checklist and the look of the prompt). */
  part: 1 | 2 | 3
  /** Overrides the “Part N” label (e.g. “Pronunciation drill”). */
  label?: string
  /** The questions or Part 2 cue card (markdown). */
  prompt: string
  /** Preparation time with a notes box (Part 2: 60). */
  prepSeconds?: number
  /** How long to aim to speak for. */
  talkSeconds: number
  /** A sample answer, shown after self-assessing. */
  model?: string
}

export type Passage = {
  id: string
  title: string
  subtitle?: string
  /** Paragraphs, optionally lettered (A, B, C…). Inline **bold** / *italic* allowed. */
  paragraphs: { label?: string; text: string }[]
  footnotes?: string[]
  /** Show a skim-reading timer (target: 30 seconds per 100 words). */
  skimTimer?: boolean
}

export type Quiz = {
  id: string
  title: string
  instructions?: string
  /** Audio track to play with this quiz. */
  track?: number
  /** Box of options shown once above "match" questions, e.g. ["A shopping for food", ...]. */
  optionBox?: { title?: string; items: string[] }
  questions: Question[]
}

export type Lesson = {
  id: string
  title: string
  minutes: number
  blocks: Block[]
  /** Makes this lesson a timed practice-test paper (answers hidden until the learner submits). */
  exam?: ExamPaper
}

export type ExamPaper = {
  paper: 'listening' | 'reading'
  minutes: number
  /** Which band table to use for Reading. */
  module?: Module
}

export type Unit = {
  id: string
  number: number
  title: string
  summary: string
  /** Skills practised, shown as chips on the course page. */
  skills: string[]
  /** Only for one module (e.g. General Training Reading). Unset = for everyone. */
  module?: Module
  lessons: Lesson[]
}

/** Lightweight outline used for navigation (generated into outline.json; no lesson blocks). */
export type LessonMeta = Omit<Lesson, 'blocks'> & { quizIds: string[]; passages: number }
export type UnitMeta = Omit<Unit, 'lessons'> & { lessons: LessonMeta[] }
export type CourseMeta = Omit<Course, 'units'> & { units: UnitMeta[] }

export type Course = {
  id: Skill
  title: string
  tagline: string
  description: string
  emoji: string
  available: boolean
  units: Unit[]
  outcomes: string[]
}
