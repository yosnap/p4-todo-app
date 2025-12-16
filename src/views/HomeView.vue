<script setup>
import { onMounted } from 'vue'
import { useTaskStore } from '../stores/tasks'
import { useUserStore } from '../stores/user'
import AddTaskInput from '../components/AddTaskInput.vue'
import TaskList from '../components/TaskList.vue'

const taskStore = useTaskStore()
const userStore = useUserStore()

onMounted(() => {
  taskStore.fetchTasks()
})

function handleAdd(title) {
  taskStore.addTask(title, userStore.user?.id)
}

function handleToggle(task) {
  taskStore.updateTask(task.id, { is_complete: !task.is_complete })
}

function handleDelete(id) {
  if (confirm('Are you sure you want to delete this task?')) {
    taskStore.deleteTask(id)
  }
}
</script>

<template>
  <div class="container">
    <h1>My Tasks</h1>
    <div v-if="taskStore.error" class="error">{{ taskStore.error }}</div>

    <AddTaskInput @add-task="handleAdd" />

    <div v-if="taskStore.isLoading" class="loading">Loading tasks...</div>
    <TaskList
      v-else
      :tasks="taskStore.tasks"
      @toggle-complete="handleToggle"
      @delete-task="handleDelete"
    />
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 0 1rem;
}
.error {
  background: #ffccc7;
  color: #cf1322;
  padding: 1rem;
  margin-bottom: 1rem;
  border-radius: 4px;
}
.loading {
  text-align: center;
  color: #666;
}
h1 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #2c3e50;
}
</style>
