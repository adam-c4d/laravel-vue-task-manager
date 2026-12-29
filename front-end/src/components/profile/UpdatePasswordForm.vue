<script setup lang="ts">
import { reactive, ref } from 'vue'
import FormField from '@/components/FormField.vue'
import { parseError } from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import type { FieldErrors, User } from '@/types'

defineProps<{ user: User }>()

const auth = useAuthStore()
const form = reactive({ current_password: '', password: '', password_confirmation: '' })
const error = ref('')
const fields = ref<FieldErrors>({})
const saving = ref(false)
const saved = ref(false)

async function submit() {
  error.value = ''
  fields.value = {}
  saved.value = false
  saving.value = true
  try {
    await auth.updatePassword(form)
    saved.value = true
    form.current_password = ''
    form.password = ''
    form.password_confirmation = ''
  } catch (e) {
    const parsed = parseError(e)
    fields.value = parsed.fields
    if (Object.keys(parsed.fields).length === 0) error.value = parsed.message
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form class="form" @submit.prevent="submit" @input="saved = false">
    <!-- Not shown: tells password managers which account this password belongs to -->
    <input type="email" autocomplete="username" :value="user.email" hidden />

    <p v-if="error" class="alert" role="alert">{{ error }}</p>
    <FormField
      v-model="form.current_password"
      label="Current password"
      type="password"
      autocomplete="current-password"
      :error="fields.current_password?.[0]"
    />
    <FormField
      v-model="form.password"
      label="New password"
      type="password"
      autocomplete="new-password"
      hint="At least 8 characters"
      :error="fields.password?.[0]"
    />
    <FormField
      v-model="form.password_confirmation"
      label="Confirm new password"
      type="password"
      autocomplete="new-password"
    />
    <div class="actions">
      <button :disabled="saving">{{ saving ? 'Saving...' : 'Save' }}</button>
      <span class="saved" role="status">{{ saved ? '✓ Saved' : '' }}</span>
    </div>
  </form>
</template>
