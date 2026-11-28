import { addDays, parseDateString } from './dates.js'

/**
 * Task shape (see design.md, "Data model"):
 * {
 *   id: string,
 *   course: string,
 *   title: string,
 *   deadline: 'YYYY-MM-DD',
 *   weight: number | null,   // optional credits/weight
 *   done: boolean,
 *   createdAt: ISO string
 * }
 */

export function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

function normalizeWeight(weight) {
  if (weight === '' || weight === null || weight === undefined) return null
  const n = Number(weight)
  return Number.isFinite(n) && n > 0 ? n : null
}

export function createTask({ course, title, deadline, weight }) {
  return {
    id: createId(),
    course: course.trim(),
    title: title.trim(),
    deadline,
    weight: normalizeWeight(weight),
    done: false,
    createdAt: new Date().toISOString(),
  }
}

/** Validate untrusted data (from localStorage) into a task, or null if unusable. */
export function sanitizeTask(raw) {
  if (!raw || typeof raw !== 'object') return null
  const course = typeof raw.course === 'string' ? raw.course.trim() : ''
  const title = typeof raw.title === 'string' ? raw.title.trim() : ''
  if (!course || !title || !parseDateString(raw.deadline)) return null
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : createId(),
    course,
    title,
    deadline: raw.deadline,
    weight: normalizeWeight(raw.weight),
    done: raw.done === true,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
  }
}

/** A few cursed example tasks for first launch (Requirement 5.3). */
export function createSampleTasks(now = new Date()) {
  const samples = [
    { course: 'Database Systems', title: 'Normalize the haunted schema', offset: -1, weight: 3, done: false },
    { course: 'Algorithms', title: 'Graph traversal problem set', offset: 0, weight: 4, done: false },
    { course: 'Database Systems', title: 'ER diagram of the crypt', offset: 3, weight: 3, done: false },
    { course: 'Algorithms', title: 'Dynamic programming quiz prep', offset: 10, weight: 4, done: false },
    { course: 'Literature', title: 'Essay: ghosts in Gothic novels', offset: 6, weight: 2, done: false },
    { course: 'Literature', title: 'Read chapters 1 to 3', offset: -4, weight: 2, done: true },
  ]
  return samples.map(({ offset, ...rest }) => ({
    id: createId(),
    ...rest,
    deadline: addDays(offset, now),
    createdAt: now.toISOString(),
  }))
}
