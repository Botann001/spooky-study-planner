import { countdownText, getDeadlineStatus, STATUS_LABELS } from '../lib/deadlines.js'

/** Status badge + "X days left" text for one deadline. Completed tasks show a calm badge. */
export default function Countdown({ deadline, done }) {
  if (done) {
    return (
      <p className="countdown">
        <span className="badge badge-done">Laid to rest</span>
      </p>
    )
  }

  const { kind, days } = getDeadlineStatus(deadline)
  const label = STATUS_LABELS[kind]

  return (
    <p className={`countdown countdown-${kind}`}>
      {label && <span className={`badge badge-${kind}`}>{label}</span>}
      <span className="countdown-text">{countdownText(days)}</span>
    </p>
  )
}
