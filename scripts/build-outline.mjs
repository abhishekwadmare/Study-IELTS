// Generates src/content/outline.json: course/unit/lesson titles, minutes and quiz ids,
// without lesson blocks, so the app's first download stays small. Lesson content loads
// on demand (see src/content/courses.ts). Runs automatically before dev/build.
import { createServer } from 'vite'
import { writeFileSync, readFileSync, existsSync } from 'node:fs'

const OUT = 'src/content/outline.json'
const server = await createServer({ logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' })
const { FULL_COURSES } = await server.ssrLoadModule('/src/content/full.ts')
await server.close()

const outline = FULL_COURSES.map(({ units, ...course }) => ({
  ...course,
  units: units.map(({ lessons, ...unit }) => ({
    ...unit,
    lessons: lessons.map(({ blocks, ...lesson }) => ({
      ...lesson,
      quizIds: blocks.filter((b) => b.type === 'quiz').map((b) => b.quiz.id),
      passages: blocks.filter((b) => b.type === 'passage').length,
    })),
  })),
}))

const json = JSON.stringify(outline, null, 1) + '\n'
if (!existsSync(OUT) || readFileSync(OUT, 'utf8') !== json) {
  writeFileSync(OUT, json)
  console.log('outline.json updated')
} else {
  console.log('outline.json up to date')
}
