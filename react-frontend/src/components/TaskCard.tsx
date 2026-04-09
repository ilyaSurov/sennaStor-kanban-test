import { useEffect, useMemo, useState } from 'react'
import type { Task, TaskStatus } from '../types'

type Props = {
  task: Task
  onUpdate: (task: Task) => Promise<void> | void
  onDelete: (id: number) => Promise<void> | void
}

export function TaskCard({ task, onUpdate, onDelete }: Props) {
  const [localTitle, setLocalTitle] = useState(task.title)
  const [localStatus, setLocalStatus] = useState<TaskStatus>(task.status)

  useEffect(() => {
    setLocalTitle(task.title)
    setLocalStatus(task.status)
  }, [task.id, task.title, task.status])

  const titleId = useMemo(() => `task-title-${task.id}`, [task.id])

  function commitUpdate(next: Partial<Pick<Task, 'title' | 'status'>>) {
    void onUpdate({ ...task, ...next })
  }

  return (
    <div className="taskCard">
      <button className="deleteBtn" onClick={() => void onDelete(task.id)} aria-label="Delete task">
        🗑️
      </button>

      <label className="srOnly" htmlFor={titleId}>
        Task title
      </label>
      <input
        id={titleId}
        className="titleInput"
        value={localTitle}
        onChange={(e) => setLocalTitle(e.target.value)}
        onBlur={() => commitUpdate({ title: localTitle })}
      />

      <select
        className="statusSelect"
        value={localStatus}
        onChange={(e) => {
          const next = e.target.value as TaskStatus
          setLocalStatus(next)
          commitUpdate({ status: next })
        }}
      >
        <option value="todo">To Do</option>
        <option value="inprogress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  )
}

