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
import { computed } from 'vue'
import { useTasksStore } from '@/stores/tasks'
import TaskCard from './TaskCard.vue'
import type { Task } from '@/stores/tasks'

const props = withDefaults(defineProps<{
  status: Task['status']
}>(), {})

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

const handleUpdate = (task: Task) => 
  store.updateTask(task.id, { status: task.status, title: task.title })
const handleDelete = (id: number) => store.deleteTask(id)
</script>

<style scoped>
.column {
  width: 384px;
  min-height: 620px;
  flex: 0 0 auto;
  padding: 18px;
  border-radius: calc(var(--radius-2xl) + 4px);
  border: 1px solid rgba(148, 163, 184, 0.28);
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.78), rgba(248, 250, 252, 0.66));
  box-shadow: var(--shadow-medium);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: transform 220ms var(--ease-spring), box-shadow 220ms var(--ease-out), border-color 220ms var(--ease-out);
}
.column:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hard);
  border-color: rgba(59, 130, 246, 0.24);
}
.column h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 6px 6px 14px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: rgba(15, 23, 42, 0.92);
}
.column h2::before {
  content: '';
  width: 8px;
  height: 26px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(59, 130, 246, 1), rgba(124, 58, 237, 1));
  box-shadow: 0 10px 22px rgba(59, 130, 246, 0.22);
}
.tasks-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 8px 6px 10px;
}

@media (max-width: 640px) {
  .column {
    width: 320px;
    min-height: 560px;
  }
}
</style>