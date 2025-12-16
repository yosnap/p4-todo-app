<script setup>
import { ref } from 'vue'

const title = ref('')
const emit = defineEmits(['add-task'])

function handleSubmit() {
  const trimmed = title.value.trim()
  if (trimmed) {
    emit('add-task', trimmed)
    title.value = ''
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="add-task-form">
    <input
      v-model="title"
      type="text"
      placeholder="Add a new task..."
      class="task-input"
    />
    <button type="submit" :disabled="!title.trim()">Add</button>
  </form>
</template>

<style scoped>
.add-task-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}
.task-input {
  flex: 1;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}
button {
  padding: 0.8rem 1.2rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:disabled {
  background-color: #a8d5c2;
  cursor: not-allowed;
}
</style>
