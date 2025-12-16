<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const email = ref('')
const password = ref('')
const userStore = useUserStore()
const router = useRouter()

async function handleLogin() {
  const { error } = await userStore.signIn(email.value, password.value)
  if (!error) {
    router.push('/')
  } else {
    alert(error)
  }
}
</script>

<template>
  <div class="auth-container">
    <h1>Login</h1>
    <form @submit.prevent="handleLogin">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button :disabled="userStore.isLoading" type="submit">
        {{ userStore.isLoading ? 'Loading...' : 'Sign In' }}
      </button>
    </form>
    <p>
      Don't have an account? <RouterLink to="/auth/register">Register</RouterLink>
    </p>
  </div>
</template>

<style scoped>
.auth-container {
  display: flex;
  flex-direction: column;
  max-width: 300px;
  margin: 2rem auto;
  gap: 1rem;
}
input, button {
  padding: 0.5rem;
  margin-bottom: 0.5rem;
}
</style>
