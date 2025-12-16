<script setup>
defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle-complete', 'delete-task'])
</script>

<template>
  <div class="task-item" :class="{ completed: task.is_complete }">
    <div class="left">
      <input
        type="checkbox"
        :checked="task.is_complete"
        @change="emit('toggle-complete', task)"
      />
      <span class="title">{{ task.title }}</span>
    </div>
    <button class="delete-btn" @click="emit('delete-task', task.id)">
      &times;
    </button>
  </div>
</template>

<style scoped>
.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem;
  border-bottom: 1px solid #eee;
  background: white;
}
.task-item.completed .title {
  text-decoration: line-through;
  color: #888;
}
.left {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.delete-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  color: #ff4d4f;
  cursor: pointer;
  padding: 0 0.5rem;
}
.delete-btn:hover {
  background-color: #fff1f0;
  border-radius: 4px;
}
</style>
