<template>
  <div class="column">
    <h2>{{ title }} ({{ tasksInColumn.length }})</h2>
    <div class="tasks-list">
      <TaskCard
        v-for="task in tasksInColumn"
        :key="task.id"
        :task="task"
        @update="handleUpdate"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue'
import { useTasksStore } from '@/stores/tasks'
import TaskCard from './TaskCard.vue'
import type { Task } from '@/stores/tasks'

interface Props {
  status: Task['status']
}

const props = withDefaults(defineProps<Props>(), {})

const store = useTasksStore()
const title = computed(() => {
  const map: Record<Task['status'], string> = {
    todo: 'To Do',
    inprogress: 'In Progress',
    done: 'Done'
  }
  return map[props.status]
})

const tasksInColumn = computed(() => store.tasks.filter(t => t.status === props.status))

const handleUpdate = (task: Task) => store.updateTask(task.id, { 
  status: task.status, 
  title: task.title 
})
const handleDelete = (id: number) => store.deleteTask(id)
</script>

<style scoped>
/* same as before */
.column { @apply bg-gray-50 p-6 rounded-lg shadow-md w-80 min-h-[500px] mr-6; }
.column h2 { @apply text-xl font-bold mb-4 text-gray-800; }
.tasks-list { @apply space-y-3; }
</style>