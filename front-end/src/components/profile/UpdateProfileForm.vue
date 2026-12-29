<script setup lang="ts">
import { reactive, ref } from 'vue'
import FormField from '@/components/FormField.vue'
import { parseError } from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import type { FieldErrors, User } from '@/types'

const props = defineProps<{ user: User }>()

const auth = useAuthStore()
const form = reactive({ name: props.user.name, email: props.user.email })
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
    await auth.updateProfile(form)
    saved.value = true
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
  <!-- Typing again hides the "Saved" message -->
  <form class="form" @submit.prevent="submit" @input="saved = false">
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
    <div class="actions">
      <button :disabled="saving">{{ saving ? 'Saving...' : 'Save' }}</button>
      <span class="saved" role="status">{{ saved ? '✓ Saved' : '' }}</span>
    </div>
  </form>
</template>
