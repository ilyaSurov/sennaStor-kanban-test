import type { Task, TaskStatus } from '../types'
import { TaskCard } from './TaskCard'

type Props = {
  status: TaskStatus
  tasks: Task[]
  onUpdate: (task: Task) => Promise<void> | void
  onDelete: (id: number) => Promise<void> | void
}

const TITLE_MAP: Record<TaskStatus, string> = {
  todo: 'To Do',
  inprogress: 'In Progress',
  done: 'Done',
}

export function TaskColumn({ status, tasks, onUpdate, onDelete }: Props) {
  const title = TITLE_MAP[status]
  const inColumn = tasks.filter((t) => t.status === status)

  return (
    <section className="column" aria-label={title}>
      <h2>
        {title} <span className="columnCount">({inColumn.length})</span>
      </h2>
      <div className="tasksList">
        {inColumn.map((task) => (
          <TaskCard key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
        ))}
      </div>
    </section>
  )
}

