<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
    <!-- Header -->
    <header class="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-6 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <div class="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            </div>
            <div>
              <h1 class="text-2xl font-bold bg-gradient-to-r from-gray-900 to-slate-700 bg-clip-text text-transparent">
                Kanban Board
              </h1>
              <p class="text-sm text-slate-500 font-medium">Vue 3 + TypeScript</p>
            </div>
          </div>
          
          <div class="flex items-center space-x-3">
            <button 
              @click="store.fetchTasks" 
              :disabled="store.loading"
              class="group flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50"
            >
              <span v-if="store.loading" class="animate-spin">⏳</span>
              <span v-else>🔄</span>
              <span>{{ store.loading ? 'Updating...' : 'Refresh' }}</span>
            </button>
            <span class="text-sm text-slate-500 font-medium">{{ store.tasks.length }} tasks</span>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-6 py-12">
      <!-- Error -->
      <div v-if="store.error" class="mb-8 p-4 bg-red-50 border border-red-200 rounded-2xl shadow-sm">
        <div class="flex items-center space-x-3">
          <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
          <span class="font-medium text-red-800">{{ store.error }}</span>
        </div>
      </div>

      <!-- Create Form -->
      <CreateTaskForm class="mb-12" />

      <!-- Board -->
      <div v-if="!store.loading" class="board">
        <TaskColumn status="todo" />
        <TaskColumn status="inprogress" />
        <TaskColumn status="done" />
      </div>
      
      <div v-else class="loading-container">
        <div class="loading-spinner"></div>
        <p class="text-lg text-slate-600 mt-4">Loading your tasks...</p>
      </div>
    </main>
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

<style scoped>
.board {
  display: flex;
  gap: 28px;
  overflow-x: auto;
  padding-bottom: 32px;
  margin-left: -24px;
  margin-right: -24px;
  padding-left: 24px;
  padding-right: 24px;
  scroll-snap-type: x mandatory;
  perspective: 1200px;
}
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 96px 0;
}
.loading-spinner {
  width: 52px;
  height: 52px;
  border-radius: 999px;
  border: 4px solid rgba(148, 163, 184, 0.22);
  border-top-color: rgba(59, 130, 246, 0.95);
  border-right-color: rgba(124, 58, 237, 0.55);
  box-shadow: var(--shadow-soft);
  animation: spin 0.95s linear infinite;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@media (max-width: 640px) {
  .board {
    gap: 18px;
    margin-left: -16px;
    margin-right: -16px;
    padding-left: 16px;
    padding-right: 16px;
  }
}
</style>