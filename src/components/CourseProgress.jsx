import { courseProgress } from '../lib/progress.js'

export default function CourseProgress({ tasks }) {
  const courses = courseProgress(tasks)
  if (courses.length === 0) return null

  return (
    <section className="card" aria-labelledby="progress-title">
      <h2 className="card-title" id="progress-title">
        Progress per course
      </h2>
      <ul className="progress-list">
        {courses.map((c) => (
          <li key={c.course} className="progress-item">
            <div className="progress-head">
              <span className="progress-course">{c.course}</span>
              <span className="progress-percent">
                {c.percent}%
                <span className="progress-count">
                  {' '}
                  ({c.done}/{c.total})
                </span>
              </span>
            </div>
            <div
              className={`bar${c.percent === 100 ? ' is-complete' : ''}`}
              role="progressbar"
              aria-label={`${c.course} progress`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={c.percent}
            >
              <div className="bar-fill" style={{ width: `${c.percent}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
