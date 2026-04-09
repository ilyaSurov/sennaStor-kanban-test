import { useEffect, useMemo, useState } from 'react'
import { CreateTaskForm } from './components/CreateTaskForm'
import { TaskColumn } from './components/TaskColumn'
import * as api from './api'
import type { Task, TaskStatus } from './types'
import './app.css'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const total = tasks.length

  async function refresh() {
    setLoading(true)
    setError(null)
    try {
      const data = await api.fetchTasks()
      setTasks(data)
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleCreate(title: string, status: TaskStatus) {
    setError(null)
    try {
      const created = await api.createTask(title, status)
      setTasks((prev) => [...prev, created])
    } catch (e: any) {
      setError(e?.message ?? 'Failed to create task')
    }
  }

  async function handleUpdate(task: Task) {
    setError(null)
    try {
      const updated = await api.updateTask(task.id, { title: task.title, status: task.status })
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)))
    } catch (e: any) {
      setError(e?.message ?? 'Failed to update task')
    }
  }

  async function handleDelete(id: number) {
    setError(null)
    try {
      await api.deleteTask(id)
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (e: any) {
      setError(e?.message ?? 'Failed to delete task')
    }
  }

  const headerSubtitle = useMemo(() => 'React + TypeScript', [])

  return (
    <div className="appShell">
      <header className="topHeader">
        <div className="topHeaderInner">
          <div className="brand">
            <div className="brandIcon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="brandText">
              <div className="brandTitle">Kanban Board</div>
              <div className="brandSubtitle">{headerSubtitle}</div>
            </div>
          </div>

          <div className="headerActions">
            <button className="refreshBtn" onClick={() => void refresh()} disabled={loading}>
              <span className={loading ? 'spin' : ''}>{loading ? '⏳' : '🔄'}</span>
              <span>{loading ? 'Updating...' : 'Refresh'}</span>
            </button>
            <span className="taskCounter">{total} tasks</span>
          </div>
        </div>
      </header>

      <main className="page">
        {error ? (
          <div className="errorBox" role="alert">
            <div className="errorBoxRow">
              <span className="errorDot" aria-hidden="true" />
              <span className="errorText">{error}</span>
            </div>
          </div>
        ) : null}

        <CreateTaskForm onCreate={handleCreate} loading={false} />

        {!loading ? (
          <div className="board">
            <TaskColumn status="todo" tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
            <TaskColumn
              status="inprogress"
              tasks={tasks}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
            <TaskColumn status="done" tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
          </div>
        ) : (
          <div className="loadingContainer">
            <div className="loadingSpinner" aria-label="Loading" />
            <p className="loadingText">Loading your tasks...</p>
          </div>
        )}
      </main>
    </div>
  )
}
