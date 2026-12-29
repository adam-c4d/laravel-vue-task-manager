<script setup lang="ts">
import { appName } from '@/config'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { parseError } from '@/services/api'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const form = reactive({ email: '', password: '' })
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(form)
    router.push('/tasks')
  } catch (e) {
    error.value = parseError(e).message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth">
    <div class="brand">{{ appName }}</div>
    <form class="card form" @submit.prevent="submit">
      <div>
        <h1>Welcome back</h1>
        <p class="muted">Log in to see your tasks.</p>
      </div>
      <p v-if="error" class="alert" role="alert">{{ error }}</p>

      <label>Email <input v-model="form.email" type="email" autocomplete="email" required /></label>
      <label>
        Password
        <input v-model="form.password" type="password" autocomplete="current-password" required />
      </label>

      <button :disabled="loading">{{ loading ? 'Logging in...' : 'Login' }}</button>
      <p class="muted">No account? <RouterLink to="/register">Register</RouterLink></p>
    </form>
  </div>
</template>