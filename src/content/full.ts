// Full course content (with lesson blocks). Imported only by build scripts and on-demand loaders;
// the app itself navigates with the small generated outline (see courses.ts).
import type { Course, Module, Unit } from './types'
import { listeningUnits } from './listening'
import { readingUnits } from './reading'
import { writingUnits } from './writing'
import { speakingUnits } from './speaking'
import { testUnits } from './tests'

type StubTitle = string | [string, Module]
const stub = (prefix: string, titles: StubTitle[]): Unit[] =>
  titles.map((entry, i) => {
    const [title, module] = typeof entry === 'string' ? [entry, undefined] : entry
    return { id: `${prefix}-${i + 1}`, number: i + 1, title, summary: '', skills: [], lessons: [], ...(module ? { module } : {}) }
  })

/** Written units, followed by "coming soon" placeholders for the rest. */
const withStubs = (prefix: string, written: Unit[], titles: StubTitle[]): Unit[] =>
  stub(prefix, titles).map((s) => written.find((u) => u.number === s.number) ?? s)

export const FULL_COURSES: Course[] = [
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
      'From skimming at exam speed to True/False/Not Given, matching headings and multiple choice, with a passage reader you can keep open while you answer. General Training learners also get a unit on GT texts.',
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
      ['General Training Reading', 'general'],
    ]),
    outcomes: [
      'Skim 100 words in 30 seconds and find information fast',
      'Use headings, footnotes and context to understand new words',
      'Answer True/False/Not Given and Yes/No/Not Given with confidence',
      'Match headings, information and features to paragraphs',
      'Practise every Reading question type in the real test',
    ],
  },
  {
    id: 'writing',
    title: 'IELTS Writing',
    tagline: 'Plan it, write it, check it',
    description: 'Task 1 charts, diagrams, maps and letters, and Task 2 essays, with model answers and band checklists.',
    emoji: '✍️',
    available: true,
    units: withStubs('writing', writingUnits, [
      ['Task 1: Describing a chart, table or graph', 'academic'],
      ['Task 1: Comparing and contrasting', 'academic'],
      ['Task 1: Describing diagrams', 'academic'],
      ['Task 1: Describing maps', 'academic'],
      ['General Training Task 1: A letter', 'general'],
      'Task 2: Getting ready to write',
      'Task 2: Expressing your ideas clearly',
      'Task 2: Checking and correcting',
    ]),
    outcomes: [
      'Read any chart, graph, table or diagram quickly and accurately',
      'Write an overview that scores well for Task Achievement',
      'Organise and link your ideas clearly',
      'Avoid repetition and use a wider range of vocabulary and grammar',
      'Plan, write and check a Task 2 essay in 40 minutes',
    ],
  },
  {
    id: 'speaking',
    title: 'IELTS Speaking',
    tagline: 'Speak with confidence',
    description: 'All three parts of the Speaking test with 17 real exam videos, a voice recorder for practice and band self-assessment.',
    emoji: '🎤',
    available: true,
    units: speakingUnits,
    outcomes: [
      'Know exactly what happens in each part of the Speaking test',
      'Answer Part 1 questions naturally and fully, in the right tense',
      'Make quick notes and keep talking for two minutes in Part 2',
      'Give, expand and defend your opinions in Part 3',
      'Improve your pronunciation, stress and chunking',
      'Record yourself and judge your own band level',
    ],
  },
  {
    id: 'tests',
    title: 'Practice Tests',
    tagline: 'The real thing, timed',
    description: 'Eight full practice tests with exam timing, instant marking and band estimates. Test 1 is fully guided.',
    emoji: '🏁',
    available: true,
    units: withStubs('test', testUnits, [
      'Practice Test 1 (guided)',
      'Practice Test 2',
      'Practice Test 3',
      'Practice Test 4',
      'Practice Test 5',
      'Practice Test 6',
      'Practice Test 7',
      'Practice Test 8',
      ['General Training Reading & Writing Test A', 'general'],
      ['General Training Reading & Writing Test B', 'general'],
    ]),
    outcomes: [
      'Sit full Listening and Reading papers against the clock',
      'Get a raw score out of 40 and an estimated band for each paper',
      'See every answer explained after you submit',
      'Practise Writing and Speaking under exam timing, with self-assessment',
    ],
  },
]
