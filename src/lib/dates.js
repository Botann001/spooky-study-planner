const MS_PER_DAY = 24 * 60 * 60 * 1000

function pad(n) {
  return String(n).padStart(2, '0')
}

/** Format a Date as local YYYY-MM-DD. */
export function toDateString(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/** Parse YYYY-MM-DD into a local-midnight Date. Returns null if invalid. */
export function parseDateString(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? '')
  if (!match) return null
  const [, y, m, d] = match.map(Number)
  const date = new Date(y, m - 1, d)
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null
  return date
}

/** Today's date as YYYY-MM-DD in local time. */
export function todayString(now = new Date()) {
  return toDateString(now)
}

/** Date string `offset` days from `now`. */
export function addDays(offset, now = new Date()) {
  const base = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset)
  return toDateString(base)
}

/**
 * Whole calendar days from `now` until `deadline` (YYYY-MM-DD).
 * Negative when the deadline has passed. Returns null for invalid input.
 */
export function daysUntil(deadline, now = new Date()) {
  const target = parseDateString(deadline)
  if (!target) return null
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.round((target.getTime() - today.getTime()) / MS_PER_DAY)
}

/** Friendly date, e.g. "Thu, Dec 3". */
export function formatDate(deadline) {
  const date = parseDateString(deadline)
  if (!date) return deadline
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}
