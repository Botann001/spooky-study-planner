import { isOverdue } from './deadlines.js'

/**
 * Group tasks by course. Courses without tasks never appear.
 * Returns [{ course, total, done, percent }] sorted: least finished first, then name.
 */
export function courseProgress(tasks) {
  const map = new Map()
  for (const task of tasks) {
    const entry = map.get(task.course) ?? { course: task.course, total: 0, done: 0 }
    entry.total += 1
    if (task.done) entry.done += 1
    map.set(task.course, entry)
  }
  return [...map.values()]
    .map((c) => ({ ...c, percent: Math.round((c.done / c.total) * 100) }))
    .sort((a, b) => a.percent - b.percent || a.course.localeCompare(b.course))
}

export function taskStats(tasks, now = new Date()) {
  return {
    total: tasks.length,
    done: tasks.filter((t) => t.done).length,
    overdue: tasks.filter((t) => isOverdue(t, now)).length,
  }
}
