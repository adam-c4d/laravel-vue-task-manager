<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import FormField from '@/components/FormField.vue'
import GuestLayout from '@/components/GuestLayout.vue'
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
    fields.value = parsed.fields
    // Field errors show beside their inputs, so the top message is for anything else
    if (Object.keys(parsed.fields).length === 0) error.value = parsed.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <GuestLayout title="Create your account" subtitle="Your tasks are visible only to you.">
    <form class="form" @submit.prevent="submit">
      <p v-if="error" class="alert" role="alert">{{ error }}</p>
      <FormField
        v-model="form.name"
        label="Name"
        type="text"
        autocomplete="name"
        :error="fields.name?.[0]"
      />
      <FormField
        v-model="form.email"
        label="Email"
        type="email"
        autocomplete="email"
        :error="fields.email?.[0]"
      />
      <FormField
        v-model="form.password"
        label="Password"
        type="password"
        autocomplete="new-password"
        hint="At least 8 characters"
        :error="fields.password?.[0]"
      />
      <FormField
        v-model="form.password_confirmation"
        label="Confirm password"
        type="password"
        autocomplete="new-password"
      />
      <button :disabled="loading">{{ loading ? 'Creating account...' : 'Create account' }}</button>
    </form>
    <template #footer>
      Already registered? <RouterLink to="/login">Log in</RouterLink>
    </template>
  </GuestLayout>
</template>
