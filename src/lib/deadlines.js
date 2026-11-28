import { daysUntil } from './dates.js'

/**
 * Dashboard order (design.md): open tasks first by nearest deadline,
 * completed tasks below, also by deadline. Ties keep creation order.
 */
export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1
    if (a.deadline !== b.deadline) return a.deadline < b.deadline ? -1 : 1
    return a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : 0
  })
}

/**
 * Deadline status for a task.
 * kind: 'overdue' | 'today' | 'week' | 'later'   (days <= 7 counts as this week)
 */
export function getDeadlineStatus(deadline, now = new Date()) {
  const days = daysUntil(deadline, now)
  if (days === null) return { kind: 'later', days: null }
  if (days < 0) return { kind: 'overdue', days }
  if (days === 0) return { kind: 'today', days }
  if (days <= 7) return { kind: 'week', days }
  return { kind: 'later', days }
}

export const STATUS_LABELS = {
  overdue: 'Overdue',
  today: 'Due today',
  week: 'Due this week',
  later: '',
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`
}

/** Countdown text, e.g. "3 days left". Overdue copy is playful. */
export function countdownText(days) {
  if (days === null) return ''
  if (days < 0) return `${plural(-days, 'day')} overdue. It is haunting you`
  if (days === 0) return 'Due today. Run!'
  if (days === 1) return '1 day left'
  return `${days} days left`
}

export function isOverdue(task, now = new Date()) {
  return !task.done && getDeadlineStatus(task.deadline, now).kind === 'overdue'
}
