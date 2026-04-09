import { useState } from 'react'
import type { TaskStatus } from '../types'

type Props = {
  loading?: boolean
  onCreate: (title: string, status: TaskStatus) => Promise<void> | void
}

export function CreateTaskForm({ loading, onCreate }: Props) {
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState<TaskStatus>('todo')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    await onCreate(trimmed, status)
    setTitle('')
  }

  return (
    <form className="createForm" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task title..."
        required
      />
      <select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}>
        <option value="todo">To Do</option>
        <option value="inprogress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <button type="submit" disabled={!!loading}>
        + Add Task
      </button>
    </form>
  )
}

