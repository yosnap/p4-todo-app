<script setup>
import TaskItem from './TaskItem.vue'

defineProps({
  tasks: Array
})

defineEmits(['toggle-complete', 'delete-task'])
</script>

<template>
  <div class="task-list">
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @toggle-complete="$emit('toggle-complete', $event)"
      @delete-task="$emit('delete-task', $event)"
    />
    <p v-if="tasks.length === 0" class="empty-msg">No tasks yet. Add one above!</p>
  </div>
</template>

<style scoped>
.task-list {
  display: flex;
  flex-direction: column;
}
.empty-msg {
  text-align: center;
  color: #888;
  margin-top: 2rem;
}
</style>
