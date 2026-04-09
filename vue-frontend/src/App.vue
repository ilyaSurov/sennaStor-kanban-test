<template>
  <div class="app">
    <header class="header">
      <h1>🗂️ Kanban Board (Vue 3 + TS)</h1>
      <button @click="store.fetchTasks" :disabled="store.loading">
        {{ store.loading ? 'Loading...' : '🔄 Refresh' }}
      </button>
    </header>
    
    <div v-if="store.error" class="error">{{ store.error }}</div>
    
    <CreateTaskForm />
    
    <div class="board" v-if="!store.loading">
      <TaskColumn status="todo" />
      <TaskColumn status="inprogress" />
      <TaskColumn status="done" />
    </div>
    
    <div v-else class="loading">Loading tasks...</div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTasksStore } from './stores/tasks'
import CreateTaskForm from './components/CreateTaskForm.vue'
import TaskColumn from './components/TaskColumn.vue'

const store = useTasksStore()
onMounted(() => store.fetchTasks())
</script>

<style>
/* same Tailwind styles as before */
</style>