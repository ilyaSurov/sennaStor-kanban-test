<template>
  <form @submit.prevent="createTask" class="create-form">
    <input 
      v-model="newTask.title" 
      placeholder="New task title..." 
      required 
    />
    <select v-model="newTask.status">
      <option value="todo">To Do</option>
      <option value="inprogress">In Progress</option>
      <option value="done">Done</option>
    </select>
    <button type="submit" :disabled="loading">+ Add Task</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTasksStore } from '@/stores/tasks'
import type { Task } from '@/stores/tasks'

const store = useTasksStore()
const newTask = ref({ title: '', status: 'todo' as Task['status'] })
const loading = ref(false)

const createTask = async () => {
  if (!newTask.value.title.trim()) return
  loading.value = true
  await store.createTask(newTask.value.title, newTask.value.status)
  newTask.value.title = ''
  loading.value = false
}
</script>

<style scoped>
/* same as before */
</style>