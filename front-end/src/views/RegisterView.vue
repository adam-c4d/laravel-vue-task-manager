<script setup lang="ts">
import { appName } from '@/config'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { parseError } from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import type { FieldErrors } from '@/types'

const auth = useAuthStore()
const router = useRouter()
const form = reactive({ name: '', email: '', password: '', password_confirmation: '' })
const error = ref('')
const fields = ref<FieldErrors>({})
const loading = ref(false)

async function submit() {
  error.value = ''
  fields.value = {}
  loading.value = true
  try {
    await auth.register(form)
    router.push('/tasks')
  } catch (e) {
    const parsed = parseError(e)
    error.value = parsed.message
    fields.value = parsed.fields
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
        <h1>Create your account</h1>
        <p class="muted">Your tasks stay private to you.</p>
      </div>
      <p v-if="error" class="alert" role="alert">{{ error }}</p>

      <label>Name <input v-model="form.name" autocomplete="name" required /></label>
      <small v-if="fields.name" class="field-error">{{ fields.name[0] }}</small>

      <label>Email <input v-model="form.email" type="email" autocomplete="email" required /></label>
      <small v-if="fields.email" class="field-error">{{ fields.email[0] }}</small>

      <label>
        Password (at least 8 characters)
        <input v-model="form.password" type="password" autocomplete="new-password" required />
      </label>
      <small v-if="fields.password" class="field-error">{{ fields.password[0] }}</small>

      <label>
        Confirm password
        <input
          v-model="form.password_confirmation"
          type="password"
          autocomplete="new-password"
          required
        />
      </label>

      <button :disabled="loading">{{ loading ? 'Creating account...' : 'Register' }}</button>
      <p class="muted">Have an account? <RouterLink to="/login">Login</RouterLink></p>
    </form>
  </div>
</template>