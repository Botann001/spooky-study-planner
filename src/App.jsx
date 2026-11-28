import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import Stats from './components/Stats.jsx'
import CourseProgress from './components/CourseProgress.jsx'
import EmptyState from './components/EmptyState.jsx'
import Mascot from './components/Mascot.jsx'
import SpookyDecor from './components/SpookyDecor.jsx'
import { loadTasks, saveTasks } from './lib/storage.js'
import { createTask } from './lib/tasks.js'
import './styles/app.css'
import './styles/theme.css'

const REACTION_MS = 4500

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  // null = form closed, 'new' = adding, otherwise the id of the task being edited
  const [formMode, setFormMode] = useState(null)
  const [reaction, setReaction] = useState(null)
  const reactionTimer = useRef(null)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  useEffect(() => () => clearTimeout(reactionTimer.current), [])

  const react = useCallback((message) => {
    clearTimeout(reactionTimer.current)
    setReaction(message)
    reactionTimer.current = setTimeout(() => setReaction(null), REACTION_MS)
  }, [])

  const courses = useMemo(() => [...new Set(tasks.map((t) => t.course))].sort(), [tasks])
  const editingTask = formMode && formMode !== 'new' ? tasks.find((t) => t.id === formMode) : null

  function handleSubmit(values) {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id
            ? { ...t, ...createTask(values), id: t.id, done: t.done, createdAt: t.createdAt }
            : t,
        ),
      )
      react('Rewritten! The prophecy has been updated.')
    } else {
      setTasks((prev) => [...prev, createTask(values)])
      react('A new task rises from the grave! I will keep an eye on it.')
    }
    setFormMode(null)
  }

  function handleToggle(id) {
    const task = tasks.find((t) => t.id === id)
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
    if (task) {
      react(task.done ? 'Back from the dead! That one is open again.' : 'Another one bites the dust! Well done.')
    }
  }

  function handleDelete(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
    react('Poof! Banished to the void.')
  }

  return (
    <>
      <SpookyDecor />
      <main className="app">
        <header className="app-header">
          <h1 className="app-title">
            <span className="app-title-pumpkin" aria-hidden="true">
              🎃
            </span>
            Spooky Study Planner
          </h1>
          <p className="app-subtitle">Track your assignments before they track you.</p>
        </header>

        <Mascot reaction={reaction} tasks={tasks} formMode={formMode} />

        {formMode ? (
          <TaskForm
            key={formMode}
            task={editingTask}
            courses={courses}
            onSubmit={handleSubmit}
            onCancel={() => setFormMode(null)}
          />
        ) : (
          tasks.length > 0 && (
            <button type="button" className="btn btn-primary add-btn" onClick={() => setFormMode('new')}>
              + Add task
            </button>
          )
        )}

        {tasks.length === 0 ? (
          !formMode && <EmptyState onAdd={() => setFormMode('new')} />
        ) : (
          <>
            <Stats tasks={tasks} />
            <CourseProgress tasks={tasks} />
            <section aria-labelledby="tasks-title" className="tasks-section">
              <h2 className="section-title" id="tasks-title">
                Deadlines
              </h2>
              <TaskList tasks={tasks} onToggle={handleToggle} onEdit={setFormMode} onDelete={handleDelete} />
            </section>
          </>
        )}

        <footer className="app-footer">Made with dark magic and Kiro 👻</footer>
      </main>
    </>
  )
}
