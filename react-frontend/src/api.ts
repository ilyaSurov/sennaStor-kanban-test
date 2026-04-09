import axios from 'axios'
import type { Task, TaskStatus } from './types'

const API_BASE = 'http://localhost:3001/api'

export async function fetchTasks(): Promise<Task[]> {
  const { data } = await axios.get<Task[]>(`${API_BASE}/tasks`)
  return data
}

export async function createTask(title: string, status: TaskStatus = 'todo'): Promise<Task> {
  const { data } = await axios.post<Task>(`${API_BASE}/tasks`, { title, status })
  return data
}

export async function updateTask(
  id: number,
  updates: Partial<Pick<Task, 'title' | 'status'>>,
): Promise<Task> {
  const { data } = await axios.patch<Task>(`${API_BASE}/tasks/${id}`, updates)
  return data
}

export async function deleteTask(id: number): Promise<void> {
  await axios.delete(`${API_BASE}/tasks/${id}`)
}

