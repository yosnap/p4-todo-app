<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from './stores/user'

const userStore = useUserStore()
const router = useRouter()

onMounted(async () => {
  await userStore.fetchUser()
  // If user is retrieved and we are on auth pages, redirect to home?
  // For now let's keep it simple.
})

async function handleLogout() {
  await userStore.signOut()
  router.push('/auth/login')
}
</script>

<template>
  <header v-if="userStore.user">
    <nav class="navbar">
      <span class="logo">To-Do P4</span>
      <div class="user-info">
        <span>{{ userStore.user.email }}</span>
        <button @click="handleLogout">Logout</button>
      </div>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #ddd;
}
.logo {
  font-weight: bold;
}
.user-info {
  display: flex;
  gap: 1rem;
  align-items: center;
}
</style>
