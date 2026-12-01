// Validates course content: unique ids, answer indexes in range, gap prompts with one blank,
// and that every referenced audio track / video exists in content/data.
// Usage: node scripts/check-content.mjs
import { createServer } from 'vite'
import { readFileSync } from 'node:fs'

const server = await createServer({ logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' })
const { FULL_COURSES: COURSES } = await server.ssrLoadModule('/src/content/full.ts')
const { FIGURES } = await server.ssrLoadModule('/src/content/figures/index.tsx')
await server.close()

const tracks = new Set(JSON.parse(readFileSync('content/data/tracks.json', 'utf8')).map((t) => t.track))
const videos = new Set(JSON.parse(readFileSync('content/data/videos.json', 'utf8')).map((v) => v.video))
const errors = []
const seen = { lesson: new Set(), quiz: new Set() }
let lessons = 0
let quizzes = 0
let questions = 0

for (const course of COURSES) {
  for (const unit of course.units) {
    for (const lesson of unit.lessons) {
      lessons++
      const where = `${course.id}/${lesson.id}`
      if (seen.lesson.has(lesson.id)) errors.push(`${where}: duplicate lesson id`)
      seen.lesson.add(lesson.id)
      if (lesson.exam) {
        // A practice-test paper is marked out of 40, like the real test ("choose TWO" = 2 marks).
        const marks = lesson.blocks
          .filter((b) => b.type === 'quiz')
          .flatMap((b) => b.quiz.questions)
          .reduce((n, q) => n + (q.kind === 'multi' ? q.answer.length : 1), 0)
        if (marks !== 40) errors.push(`${where}: exam paper has ${marks} marks, expected 40`)
      }
      for (const b of lesson.blocks) {
        if ((b.type === 'audio' || b.type === 'transcript') && !tracks.has(b.track)) errors.push(`${where}: unknown track ${b.track}`)
        if (b.type === 'video' && !videos.has(b.video)) errors.push(`${where}: unknown video ${b.video}`)
        if (b.type === 'figure' && !FIGURES[b.name]) errors.push(`${where}: unknown figure ${b.name}`)
        if (b.type !== 'quiz') continue
        const q = b.quiz
        quizzes++
        if (seen.quiz.has(q.id)) errors.push(`${where}: duplicate quiz id ${q.id}`)
        seen.quiz.add(q.id)
        if (q.track && !tracks.has(q.track)) errors.push(`${q.id}: unknown track ${q.track}`)
        const ids = new Set()
        for (const item of q.questions) {
          questions++
          const at = `${q.id}#${item.id}`
          if (ids.has(item.id)) errors.push(`${at}: duplicate question id`)
          ids.add(item.id)
          if (item.kind === 'gap') {
            if (item.prompt.split('{{blank}}').length !== 2) errors.push(`${at}: gap prompt needs exactly one {{blank}}`)
            if (!item.accept.length) errors.push(`${at}: no accepted answers`)
          } else if (item.kind === 'multi') {
            if (!item.answer.length || item.answer.some((a) => a < 0 || a >= item.options.length)) errors.push(`${at}: answer out of range`)
          } else if (!(item.answer >= 0 && item.answer < item.options.length)) {
            errors.push(`${at}: answer ${item.answer} out of range (${item.options.length} options)`)
          }
        }
      }
    }
  }
}

console.log(`${lessons} lessons, ${quizzes} quizzes, ${questions} questions checked`)
if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log('Content OK')
