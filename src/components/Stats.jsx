import { taskStats } from '../lib/progress.js'

export default function Stats({ tasks }) {
  const { total, done, overdue } = taskStats(tasks)
  const items = [
    { label: 'Total tasks', value: total, tone: 'purple' },
    { label: 'Completed', value: done, tone: 'green' },
    { label: 'Overdue', value: overdue, tone: overdue > 0 ? 'red' : 'dim' },
  ]

  return (
    <section className="stats" aria-label="Summary">
      {items.map((item) => (
        <div key={item.label} className={`stat stat-${item.tone}`}>
          <span className="stat-value">{item.value}</span>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
    </section>
  )
}
