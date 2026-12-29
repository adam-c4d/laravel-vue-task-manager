<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppDialog from '@/components/AppDialog.vue'
import FormField from '@/components/FormField.vue'
import { parseError } from '@/services/api'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const open = ref(false)
const password = ref('')
const error = ref('')
const deleting = ref(false)

function ask() {
  password.value = ''
  error.value = ''
  open.value = true
}

async function submit() {
  error.value = ''
  deleting.value = true
  try {
    await auth.deleteAccount(password.value)
    router.push('/')
  } catch (e) {
    const parsed = parseError(e)
    error.value = parsed.fields.password?.[0] ?? parsed.message
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div>
    <button type="button" class="danger" @click="ask">Delete account</button>

    <AppDialog v-if="open" title="Delete your account?" :busy="deleting" @close="open = false">
      <form class="form" @submit.prevent="submit">
        <p>
          Your account and all of your tasks will be deleted for good. Enter your password to
          confirm.
        </p>
        <FormField
          v-model="password"
          label="Password"
          type="password"
          autocomplete="current-password"
          :error="error"
        />
        <div class="actions">
          <button class="danger" :disabled="deleting">
            {{ deleting ? 'Deleting...' : 'Delete account' }}
          </button>
          <button type="button" class="plain" :disabled="deleting" @click="open = false">
            Cancel
          </button>
        </div>
      </form>
    </AppDialog>
  </div>
</template>
