import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'

const API_BASE = 'http://localhost:3001/api'

export interface Task {
  id: number
  title: string
  status: 'todo' | 'inprogress' | 'done'
}

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchTasks = async () => {
    loading.value = true
    try {
      const { data } = await axios.get<Task[]>(`${API_BASE}/tasks`)
      tasks.value = data
    } catch (err: any) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const createTask = async (title: string, status: Task['status'] = 'todo') => {
    try {
      const { data } = await axios.post<Task>(`${API_BASE}/tasks`, { title, status })
      tasks.value.push(data)
    } catch (err: any) {
      error.value = err.message
    }
  }

  const updateTask = async (id: number, updates: Partial<Pick<Task, 'title' | 'status'>>) => {
    try {
      const { data } = await axios.patch<Task>(`${API_BASE}/tasks/${id}`, updates)
      const index = tasks.value.findIndex(t => t.id === id)
      if (index !== -1) tasks.value[index] = data
    } catch (err: any) {
      error.value = err.message
    }
  }

  const deleteTask = async (id: number) => {
    try {
      await axios.delete(`${API_BASE}/tasks/${id}`)
      tasks.value = tasks.value.filter(t => t.id !== id)
    } catch (err: any) {
      error.value = err.message
    }
  }

  return { tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask }
})