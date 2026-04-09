<template>
  <div class="task-card">
    <input 
      v-model="localTask.title" 
      @blur="updateTask" 
      class="title-input" 
    />
    <select 
      v-model="localTask.status" 
      @change="updateTask" 
      class="status-select"
    >
      <option value="todo">To Do</option>
      <option value="inprogress">In Progress</option>
      <option value="done">Done</option>
    </select>
    <button @click="deleteTask" class="delete-btn">🗑️</button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useTasksStore } from '@/stores/tasks'
import type { Task } from '@/stores/tasks'

interface Props {
  task: Task
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'update', task: Task): void
  (e: 'delete', id: number): void
}>()

const store = useTasksStore()
const localTask = ref<Task>({ ...props.task })

watch(() => props.task, (newTask) => {
  localTask.value = { ...newTask }
}, { deep: true })

const updateTask = () => {
  emit('update', localTask.value)
}

const deleteTask = () => {
  emit('delete', localTask.value.id)
}
</script>

<style scoped>
/* same as before */
.task-card { @apply bg-white p-4 rounded-md shadow-sm border flex items-center gap-2; }
/* ... */
</style>