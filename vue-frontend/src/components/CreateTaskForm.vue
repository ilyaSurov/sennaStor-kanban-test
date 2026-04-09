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
.create-form {
  display: flex;
  gap: 12px;
  max-width: 920px;
  margin: 0 auto;
  padding: 16px;
  border-radius: calc(var(--radius-2xl) + 6px);
  border: 1px solid rgba(148, 163, 184, 0.26);
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.78), rgba(248, 250, 252, 0.70));
  box-shadow: var(--shadow-medium);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}
.create-form input {
  flex: 1 1 auto;
  padding: 14px 16px;
  font-size: 16px;
  font-weight: 650;
  border-radius: 18px;
  border: 1px solid rgba(148, 163, 184, 0.34);
  background: rgba(255, 255, 255, 0.72);
  box-shadow: 0 14px 34px rgba(2, 6, 23, 0.08);
  outline: none;
  transition: box-shadow 180ms var(--ease-out), border-color 180ms var(--ease-out), background 180ms var(--ease-out);
}
.create-form input::placeholder {
  color: rgba(15, 23, 42, 0.44);
}
.create-form input:focus {
  box-shadow: var(--ring);
  border-color: rgba(59, 130, 246, 0.30);
  background: rgba(255, 255, 255, 0.88);
}
.create-form select {
  padding: 14px 14px;
  font-size: 14px;
  font-weight: 750;
  border-radius: 18px;
  border: 1px solid rgba(148, 163, 184, 0.34);
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 14px 34px rgba(2, 6, 23, 0.08);
  color: rgba(15, 23, 42, 0.86);
  outline: none;
}
.create-form button {
  white-space: nowrap;
  padding: 14px 18px;
  border-radius: 18px;
  border: 1px solid rgba(59, 130, 246, 0.18);
  background: linear-gradient(135deg, rgba(59, 130, 246, 1), rgba(124, 58, 237, 1));
  color: #fff;
  font-weight: 850;
  font-size: 15px;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: 0 18px 52px rgba(59, 130, 246, 0.22);
  transform: translateY(0);
  transition: transform 200ms var(--ease-spring), box-shadow 200ms var(--ease-out), filter 200ms var(--ease-out), opacity 200ms var(--ease-out);
}
.create-form button:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 70px rgba(124, 58, 237, 0.22);
  filter: saturate(1.06);
}
.create-form button:active {
  transform: translateY(0px) scale(0.99);
}
.create-form button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
  filter: none;
}

@media (max-width: 720px) {
  .create-form {
    flex-direction: column;
  }
  .create-form button {
    width: 100%;
  }
}
</style>