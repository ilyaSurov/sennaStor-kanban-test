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
.task-card {
  position: relative;
  padding: 16px 16px 14px;
  border-radius: var(--radius-xl);
  border: 1px solid rgba(148, 163, 184, 0.34);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(248, 250, 252, 0.78));
  box-shadow: var(--shadow-soft);
  transform: translateZ(0);
  transform-style: preserve-3d;
  transition:
    transform 220ms var(--ease-spring),
    box-shadow 220ms var(--ease-out),
    border-color 220ms var(--ease-out),
    background 220ms var(--ease-out);
  scroll-snap-align: start;
}
.task-card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(520px 160px at 18% 0%, rgba(59, 130, 246, 0.12), transparent 60%),
    radial-gradient(480px 140px at 92% 20%, rgba(124, 58, 237, 0.10), transparent 60%);
  opacity: 0.8;
}
.task-card:hover {
  transform: translateY(-6px) rotateX(2.2deg) rotateY(-2.2deg);
  box-shadow: var(--shadow-medium);
  border-color: rgba(59, 130, 246, 0.34);
}
.task-card:active {
  transform: translateY(-2px) rotateX(0deg) rotateY(0deg) scale(0.995);
  box-shadow: var(--shadow-soft);
}
.title-input {
  position: relative;
  z-index: 1;
  width: 100%;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 14px;
  outline: none;
  padding: 10px 10px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  transition: box-shadow 180ms var(--ease-out), border-color 180ms var(--ease-out), background 180ms var(--ease-out);
}
.title-input:focus {
  box-shadow: var(--ring);
  border-color: rgba(59, 130, 246, 0.28);
  background: rgba(255, 255, 255, 0.55);
}
.status-select {
  position: relative;
  z-index: 1;
  width: 100%;
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid rgba(148, 163, 184, 0.34);
  background: linear-gradient(135deg, rgba(236, 254, 255, 0.75), rgba(239, 246, 255, 0.75));
  color: rgba(15, 23, 42, 0.86);
  font-size: 13px;
  font-weight: 650;
  box-shadow: 0 8px 24px rgba(2, 6, 23, 0.06);
  transition: box-shadow 180ms var(--ease-out), transform 180ms var(--ease-out), border-color 180ms var(--ease-out);
}
.status-select option {
  background: #ffffff;
}
.delete-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  width: 36px;
  height: 36px;
  border-radius: 14px;
  border: 1px solid rgba(239, 68, 68, 0.22);
  background: rgba(255, 255, 255, 0.65);
  color: rgba(239, 68, 68, 0.92);
  box-shadow: 0 10px 28px rgba(2, 6, 23, 0.10);
  cursor: pointer;
  opacity: 0;
  transform: translateY(-2px) scale(0.96);
  transition:
    opacity 160ms var(--ease-out),
    transform 160ms var(--ease-spring),
    box-shadow 160ms var(--ease-out),
    background 160ms var(--ease-out);
}
.task-card:hover .delete-btn {
  opacity: 1;
  transform: translateY(0) scale(1);
}
.delete-btn:hover {
  background: rgba(254, 242, 242, 0.92);
  box-shadow: 0 14px 36px rgba(239, 68, 68, 0.18);
}
</style>