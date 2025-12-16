<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const email = ref('')
const password = ref('')
const userStore = useUserStore()
const router = useRouter()

const successMsg = ref('')

async function handleRegister() {
  const { data, error } = await userStore.signUp(email.value, password.value)
  if (error) {
    alert(error)
  } else {
    // If email confirmation is enabled, session might be null.
    // We show a message instead of redirecting immediately.
    successMsg.value = `Registration successful! We've sent a confirmation email to ${email.value}. Please click the link in your inbox to verify your account.`
    email.value = ''
    password.value = ''
  }
}
</script>

<template>
  <div class="auth-container">
    <h1>Register</h1>

    <div v-if="successMsg" class="success-alert">
      {{ successMsg }}
      <p><RouterLink to="/auth/login">Go to Login</RouterLink></p>
    </div>

    <form v-else @submit.prevent="handleRegister">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button :disabled="userStore.isLoading" type="submit">
        {{ userStore.isLoading ? 'Loading...' : 'Sign Up' }}
      </button>
    </form>

    <p v-if="!successMsg">
      Already have an account? <RouterLink to="/auth/login">Login</RouterLink>
    </p>
  </div>
</template>

<style scoped>
.success-alert {
  background: #f6ffed;
  border: 1px solid #b7eb8f;
  padding: 1rem;
  border-radius: 4px;
  color: #389e0d;
  text-align: center;
}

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
