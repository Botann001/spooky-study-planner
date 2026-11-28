import { createSampleTasks, sanitizeTask } from './tasks.js'

export const STORAGE_KEY = 'spooky-study-planner:v1'

/**
 * Load tasks from localStorage.
 * - Key missing (first visit): returns sample tasks.
 * - Key present but unreadable/corrupt: returns an empty list instead of throwing.
 */
export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null) return createSampleTasks()
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.map(sanitizeTask).filter(Boolean)
  } catch {
    return []
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Storage full or blocked (private mode). The app keeps working in memory.
  }
}
