<script setup lang="ts">
import { reactive, ref } from 'vue'
import AppDialog from '@/components/AppDialog.vue'
import FormField from '@/components/FormField.vue'
import { parseError } from '@/services/api'
import { createTask, updateTask } from '@/services/tasks'
import type { FieldErrors, Task, TaskForm } from '@/types'

const props = defineProps<{ task: Task | null }>() // null = adding a new task
const emit = defineEmits<{ close: []; saved: [] }>()

const form = reactive<TaskForm>({
  title: props.task?.title ?? '',
  description: props.task?.description ?? '',
  status: props.task?.status ?? 'pending',
})
const error = ref('')
const fields = ref<FieldErrors>({})
const saving = ref(false)

async function save() {
  error.value = ''
  fields.value = {}
  saving.value = true
  try {
    if (props.task) await updateTask(props.task.id, form)
    else await createTask(form)
    emit('saved')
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
  <AppDialog :title="task ? 'Edit task' : 'Add task'" :busy="saving" @close="emit('close')">
    <form class="form" @submit.prevent="save">
      <p v-if="error" class="alert" role="alert">{{ error }}</p>
      <FormField
        v-model="form.title"
        label="Title"
        type="text"
        autocomplete="off"
        :error="fields.title?.[0]"
      />

      <label>
        Description (optional)
        <textarea v-model="form.description" rows="4"></textarea>
      </label>
      <small v-if="fields.description" class="field-error">{{ fields.description[0] }}</small>

      <fieldset>
        <legend>Status</legend>
        <label><input v-model="form.status" type="radio" value="pending" /> Pending</label>
        <label><input v-model="form.status" type="radio" value="done" /> Done</label>
      </fieldset>

      <div class="actions">
        <button :disabled="saving">
          {{ saving ? 'Saving...' : task ? 'Save changes' : 'Add task' }}
        </button>
        <button type="button" class="plain" :disabled="saving" @click="emit('close')">Cancel</button>
      </div>
    </form>
  </AppDialog>
</template>

<style scoped>
fieldset { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 0; padding: 0; border: 0; }
legend { margin-bottom: 6px; padding: 0; font-size: 0.9rem; font-weight: 600; }
fieldset label {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--control);
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
}
fieldset label:has(:checked) { background: var(--soft); border-color: var(--accent); }
fieldset input { width: 18px; min-height: 18px; accent-color: var(--accent); }
</style>
