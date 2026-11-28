import { useState } from 'react'
import Countdown from './Countdown.jsx'
import { formatDate } from '../lib/dates.js'
import { getDeadlineStatus, sortTasks } from '../lib/deadlines.js'

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  const overdue = !task.done && getDeadlineStatus(task.deadline).kind === 'overdue'

  return (
    <li className={`task-item${task.done ? ' is-done' : ''}${overdue ? ' is-overdue' : ''}`}>
      <button
        type="button"
        className="check"
        role="checkbox"
        aria-checked={task.done}
        aria-label={task.done ? `Mark "${task.title}" as not done` : `Mark "${task.title}" as done`}
        onClick={() => onToggle(task.id)}
      >
        <span aria-hidden="true">{task.done ? '✓' : ''}</span>
      </button>

      <div className="task-main">
        <p className="task-title">{task.title}</p>
        <p className="task-meta">
          <span className="task-course">{task.course}</span>
          <span className="dot" aria-hidden="true">·</span>
          <span>{formatDate(task.deadline)}</span>
          {task.weight != null && (
            <>
              <span className="dot" aria-hidden="true">·</span>
              <span>Weight {task.weight}</span>
            </>
          )}
        </p>
        <Countdown deadline={task.deadline} done={task.done} />
      </div>

      <div className="task-actions">
        {confirming ? (
          <>
            <span className="confirm-text">Banish it?</span>
            <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(task.id)}>
              Yes
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirming(false)}>
              No
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onEdit(task.id)}
              aria-label={`Edit ${task.title}`}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setConfirming(true)}
              aria-label={`Delete ${task.title}`}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  return (
    <ul className="task-list">
      {sortTasks(tasks).map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  )
}
