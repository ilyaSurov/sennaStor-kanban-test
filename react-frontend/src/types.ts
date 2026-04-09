export type TaskStatus = 'todo' | 'inprogress' | 'done'

export type Task = {
  id: number
  title: string
  status: TaskStatus
}

