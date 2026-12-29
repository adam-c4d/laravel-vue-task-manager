<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import FormField from '@/components/FormField.vue'
import GuestLayout from '@/components/GuestLayout.vue'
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
    form.password = ''
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <GuestLayout title="Welcome back" subtitle="Log in to pick up where you left off.">
    <form class="form" @submit.prevent="submit">
      <p v-if="error" class="alert" role="alert">{{ error }}</p>
      <FormField v-model="form.email" label="Email" type="email" autocomplete="email" />
      <FormField
        v-model="form.password"
        label="Password"
        type="password"
        autocomplete="current-password"
      />
      <button :disabled="loading">{{ loading ? 'Logging in...' : 'Log in' }}</button>
    </form>
    <template #footer>
      New here? <RouterLink to="/register">Create an account</RouterLink>
    </template>
  </GuestLayout>
</template>
