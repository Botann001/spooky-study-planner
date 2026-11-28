import { GhostSvg } from './SpookyDecor.jsx'
import { taskStats } from '../lib/progress.js'

/** Pick a guiding message from the current state of the task list. */
export function mascotMessage(tasks, formMode) {
  if (formMode === 'new') return "Boo-tiful! Fill in the details and I'll haunt that deadline for you."
  if (formMode) return 'Changing your fate? Tweak away. I will not tell the other ghosts.'

  if (tasks.length === 0) return "Wooo... it's so empty in here. Add a task and I'll keep you company."

  const { total, done, overdue } = taskStats(tasks)
  if (overdue > 0) {
    return overdue === 1
      ? 'One task is overdue and it is rattling its chains. Maybe check on it?'
      : `${overdue} tasks are overdue and they are rattling their chains. Maybe check on them?`
  }
  if (done === total) return 'Everything is done! You are officially un-haunted. Go rest, mortal.'
  if (done === 0) return 'Nothing finished yet. No pressure. Only ghostly, gentle, eternal pressure.'
  return `${done} down, ${total - done} to go. The spirits are impressed.`
}

export default function Mascot({ reaction, tasks, formMode }) {
  const message = reaction ?? mascotMessage(tasks, formMode)
  const { overdue } = taskStats(tasks)
  const worried = !reaction && overdue > 0

  return (
    <aside className={`mascot${worried ? ' is-worried' : ''}`} aria-label="Ghost guide">
      <GhostSvg className="mascot-ghost" />
      <p className="mascot-bubble" role="status" aria-live="polite" key={message}>
        {message}
      </p>
    </aside>
  )
}
