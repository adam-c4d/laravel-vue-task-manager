<script setup lang="ts">
import { appName } from '@/config'
import { onMounted, reactive, ref } from 'vue'
import { parseError } from '@/services/api'
import { createTask, deleteTask, getTasks, updateTask } from '@/services/tasks'
import type { FieldErrors, Task, TaskForm } from '@/types'

// The list
const tasks = ref<Task[]>([])
const page = ref(1)
const lastPage = ref(1)
const loading = ref(true)
const listError = ref('')

// The form (used for both add and edit)
const form = reactive<TaskForm>({ title: '', description: '', status: 'pending' })
const editingId = ref<number | null>(null) // null = adding a new task
const saving = ref(false)
const formError = ref('')
const fields = ref<FieldErrors>({})

async function load(newPage = page.value) {
  loading.value = true
  listError.value = ''
  try {
    const result = await getTasks(newPage)
    tasks.value = result.data
    page.value = result.meta.current_page
    lastPage.value = result.meta.last_page
  } catch (e) {
    listError.value = parseError(e).message
  } finally {
    loading.value = false
  }
}

function resetForm() {
  editingId.value = null
  form.title = ''
  form.description = ''
  form.status = 'pending'
  formError.value = ''
  fields.value = {}
}

function startEdit(task: Task) {
  window.scrollTo({ top: 0 })
  resetForm()
  editingId.value = task.id
  form.title = task.title
  form.description = task.description ?? ''
  form.status = task.status
}

async function save() {
  saving.value = true
  formError.value = ''
  fields.value = {}
  try {
    if (editingId.value === null) {
      await createTask(form)
      page.value = 1 // new tasks appear first
    } else {
      await updateTask(editingId.value, form)
    }
    resetForm()
    await load()
  } catch (e) {
    const parsed = parseError(e)
    formError.value = parsed.message
    fields.value = parsed.fields
  } finally {
    saving.value = false
  }
}

async function remove(task: Task) {
  if (!confirm(`Delete "${task.title}"?`)) return
  try {
    await deleteTask(task.id)
    if (editingId.value === task.id) resetForm()
    // Deleted the last task on this page: go back one page
    const goBack = tasks.value.length === 1 && page.value > 1
    await load(goBack ? page.value - 1 : page.value)
  } catch (e) {
    listError.value = parseError(e).message
  }
}

onMounted(() => load())
</script>

<template>
  <div class="tasks-page">
    <form class="card form task-form" @submit.prevent="save">
      <h2>{{ editingId === null ? 'Add task' : 'Edit task' }}</h2>
      <p v-if="formError" class="alert" role="alert">{{ formError }}</p>

      <label>Title <input v-model="form.title" placeholder="What needs doing?" /></label>
      <small v-if="fields.title" class="field-error">{{ fields.title[0] }}</small>

      <label>
        Description (optional)
        <textarea v-model="form.description" rows="3"></textarea>
      </label>
      <small v-if="fields.description" class="field-error">{{ fields.description[0] }}</small>

      <label>
        Status
        <select v-model="form.status">
          <option value="pending">Pending</option>
          <option value="done">Done</option>
        </select>
      </label>

      <div class="actions">
        <button :disabled="saving">
          {{ saving ? 'Saving...' : editingId === null ? 'Add task' : 'Save changes' }}
        </button>
        <button v-if="editingId !== null" type="button" class="plain" @click="resetForm">
          Cancel
        </button>
      </div>
    </form>

    <section>
      <h1>My tasks</h1>
      <p v-if="listError" class="alert" role="alert">{{ listError }}</p>
      <p v-if="loading && tasks.length === 0" class="muted">Loading...</p>
      <div v-else-if="tasks.length === 0 && !listError" class="card empty">
        <h2>No tasks yet</h2>
        <p class="muted">Use the form to add your first one.</p>
      </div>

      <ul class="task-list" :class="{ loading }">
        <li
          v-for="task in tasks"
          :key="task.id"
          class="card task"
          :class="{ done: task.status === 'done', editing: task.id === editingId }"
        >
          <div class="task-head">
            <h3>{{ task.title }}</h3>
            <span class="badge" :class="{ done: task.status === 'done' }">
              {{ task.status === 'done' ? 'Done' : 'Pending' }}
            </span>
          </div>
          <p v-if="task.description" class="muted">{{ task.description }}</p>
          <div class="actions">
            <button type="button" class="plain" @click="startEdit(task)">Edit</button>
            <button type="button" class="delete" @click="remove(task)">Delete</button>
          </div>
        </li>
      </ul>

      <div v-if="lastPage > 1" class="actions pager">
        <button class="plain" :disabled="loading || page === 1" @click="load(page - 1)">
          Previous
        </button>
        <span class="muted">Page {{ page }} of {{ lastPage }}</span>
        <button class="plain" :disabled="loading || page === lastPage" @click="load(page + 1)">
          Next
        </button>
      </div>
    </section>
  </div>
</template>