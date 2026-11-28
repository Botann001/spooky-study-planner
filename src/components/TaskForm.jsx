import { useEffect, useRef, useState } from 'react'
import { parseDateString, todayString } from '../lib/dates.js'

const EMPTY = { course: '', title: '', deadline: '', weight: '' }

function toFormState(task) {
  if (!task) return { ...EMPTY, deadline: todayString() }
  return {
    course: task.course,
    title: task.title,
    deadline: task.deadline,
    weight: task.weight ?? '',
  }
}

/** Add + edit form. Pass `task` to edit, omit it to add. */
export default function TaskForm({ task, courses, onSubmit, onCancel }) {
  const isEditing = Boolean(task)
  const [values, setValues] = useState(() => toFormState(task))
  const [errors, setErrors] = useState({})
  const firstField = useRef(null)

  useEffect(() => {
    firstField.current?.focus()
  }, [])

  function update(field) {
    return (event) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function validate() {
    const next = {}
    if (!values.course.trim()) next.course = 'Every haunting needs a course.'
    if (!values.title.trim()) next.title = 'Give your doom a name.'
    if (!parseDateString(values.deadline)) next.deadline = 'Pick the fateful date.'
    if (values.weight !== '' && !(Number(values.weight) > 0)) {
      next.weight = 'Weight must be a positive number.'
    }
    return next
  }

  function handleSubmit(event) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    onSubmit(values)
  }

  return (
    <form className="task-form card" onSubmit={handleSubmit} noValidate>
      <h2 className="card-title">{isEditing ? 'Rework this curse' : 'Summon a new task'}</h2>

      <div className="field">
        <label htmlFor="tf-course">Course</label>
        <input
          id="tf-course"
          ref={firstField}
          type="text"
          list="tf-courses"
          value={values.course}
          onChange={update('course')}
          placeholder="e.g. Database Systems"
          maxLength={60}
          autoComplete="off"
          aria-invalid={Boolean(errors.course)}
          aria-describedby={errors.course ? 'tf-course-err' : undefined}
        />
        <datalist id="tf-courses">
          {courses.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        {errors.course && (
          <p className="field-error" id="tf-course-err">
            {errors.course}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="tf-title">Title</label>
        <input
          id="tf-title"
          type="text"
          value={values.title}
          onChange={update('title')}
          placeholder="e.g. Midterm report"
          maxLength={120}
          autoComplete="off"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'tf-title-err' : undefined}
        />
        {errors.title && (
          <p className="field-error" id="tf-title-err">
            {errors.title}
          </p>
        )}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="tf-deadline">Deadline</label>
          <input
            id="tf-deadline"
            type="date"
            value={values.deadline}
            onChange={update('deadline')}
            aria-invalid={Boolean(errors.deadline)}
            aria-describedby={errors.deadline ? 'tf-deadline-err' : undefined}
          />
          {errors.deadline && (
            <p className="field-error" id="tf-deadline-err">
              {errors.deadline}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="tf-weight">
            Weight / credits <span className="optional">(optional)</span>
          </label>
          <input
            id="tf-weight"
            type="number"
            inputMode="decimal"
            min="0.5"
            step="0.5"
            value={values.weight}
            onChange={update('weight')}
            placeholder="3"
            aria-invalid={Boolean(errors.weight)}
            aria-describedby={errors.weight ? 'tf-weight-err' : undefined}
          />
          {errors.weight && (
            <p className="field-error" id="tf-weight-err">
              {errors.weight}
            </p>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Save changes' : 'Add task'}
        </button>
      </div>
    </form>
  )
}
