/** Shown when there are no tasks at all (Requirement 3.3). */
export default function EmptyState({ onAdd }) {
  return (
    <section className="card empty-state">
      <div className="empty-emoji" aria-hidden="true">
        🎃
      </div>
      <h2>The crypt is empty...</h2>
      <p>No tasks haunt you yet. Suspiciously peaceful. Add your first assignment before the ghosts get bored.</p>
      <button type="button" className="btn btn-primary" onClick={onAdd}>
        + Summon first task
      </button>
    </section>
  )
}
