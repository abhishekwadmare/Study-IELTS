// Navigation data comes from the small generated outline; full lesson content (text, quizzes,
// passages) is loaded on demand per course, so it is not part of the first download.
import type { Block, CourseMeta, LessonMeta, Module, UnitMeta } from './types'
import outline from './outline.json'
import { importWithReload } from '../lib/chunks'

export const COURSES = outline as unknown as CourseMeta[]

export function getCourse(id: string | undefined) {
  return COURSES.find((c) => c.id === id)
}

export type LessonRef = { course: CourseMeta; unit: UnitMeta; lesson: LessonMeta; index: number; flat: LessonMeta[] }

/** Units a learner preparing for `module` should see (shared units + their module's units). */
export function unitsFor(course: CourseMeta, module?: Module) {
  return module ? course.units.filter((u) => !u.module || u.module === module) : course.units
}

/** Units hidden for this module (shown as a hint so learners know they exist). */
export function hiddenUnitsFor(course: CourseMeta, module: Module) {
  return course.units.filter((u) => u.module && u.module !== module)
}

/**
 * Finds a lesson. With a module, "previous / next" walk only that module's lessons
 * (a hidden lesson opened by direct link still works, using the full list).
 */
export function findLesson(courseId: string | undefined, lessonId: string | undefined, module?: Module): LessonRef | null {
  const course = getCourse(courseId)
  if (!course) return null
  const visible = unitsFor(course, module).flatMap((u) => u.lessons)
  const flat = visible.some((l) => l.id === lessonId) ? visible : course.units.flatMap((u) => u.lessons)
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

export function courseLessonIds(course: CourseMeta, module?: Module) {
  return unitsFor(course, module).flatMap((u) => u.lessons.map((l) => l.id))
}

const loaders: Record<string, () => Promise<{ units: { lessons: { id: string; blocks: Block[] }[] }[] }>> = {
  listening: () => importWithReload(() => import('./listening')).then((m) => ({ units: m.listeningUnits })),
  reading: () => importWithReload(() => import('./reading')).then((m) => ({ units: m.readingUnits })),
  writing: () => importWithReload(() => import('./writing')).then((m) => ({ units: m.writingUnits })),
  speaking: () => importWithReload(() => import('./speaking')).then((m) => ({ units: m.speakingUnits })),
  tests: () => importWithReload(() => import('./tests')).then((m) => ({ units: m.testUnits })),
}

/** Loads the blocks of one lesson (downloads that course's content the first time). */
export async function loadLessonBlocks(courseId: string, lessonId: string): Promise<Block[]> {
  const load = loaders[courseId]
  if (!load) return []
  const { units } = await load()
  return units.flatMap((u) => u.lessons).find((l) => l.id === lessonId)?.blocks ?? []
}
