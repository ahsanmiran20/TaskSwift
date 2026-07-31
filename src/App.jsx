import { useState } from 'react'

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export default function App() {
  const [tasks, setTasks] = useState([])
  const [draft, setDraft] = useState('')

  const addTask = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setTasks((prev) => [
      { id: makeId(), text, completed: false },
      ...prev,
    ])
    setDraft('')
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const doneCount = tasks.filter((t) => t.completed).length

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <h1 className="wordmark">
            Task<span className="wordmark-accent">Swift</span>
            <svg className="wordmark-glyph" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M4 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </h1>
          <p className="subtitle">Capture it. Do it. Cross it off.</p>
        </header>

        <form className="add-row" onSubmit={addTask}>
          <input
            type="text"
            className="add-input"
            placeholder="What needs doing?"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="New task"
          />
          <button type="submit" className="add-btn" aria-label="Add task" disabled={!draft.trim()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>

        <div className="list-meta">
          <span className="count">
            {tasks.length === 0
              ? 'No tasks yet'
              : `${doneCount} / ${tasks.length} done`}
          </span>
        </div>

        {tasks.length === 0 ? (
          <div className="empty">
            <p>Nothing here yet.</p>
            <p className="empty-sub">Add your first task above to get moving.</p>
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className={`task-row ${task.completed ? 'is-done' : ''}`}>
                <button
                  type="button"
                  className="check"
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                  aria-pressed={task.completed}
                >
                  {task.completed && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>

                <span className="task-text">{task.text}</span>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete task: ${task.text}`}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="footnote">Tasks live in this browser tab only — refreshing clears them.</p>
    </div>
  )
}
