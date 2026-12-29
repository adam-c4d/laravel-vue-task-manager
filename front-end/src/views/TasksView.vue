<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import AppDialog from '@/components/AppDialog.vue'
import AppIcon from '@/components/AppIcon.vue'
import TaskDialog from '@/components/TaskDialog.vue'
import { parseError } from '@/services/api'
import { deleteTask, getTasks, updateTask } from '@/services/tasks'
import type { Task, TaskPage, TaskStatus } from '@/types'

// The list
const list = ref<TaskPage | null>(null) // null until the first answer arrives
const loading = ref(true)
const error = ref('')

// The dialogs
const formOpen = ref(false)
const editing = ref<Task | null>(null) // null = adding a new task
const deleting = ref<Task | null>(null) // the task we are asking about

const summary = computed(() => {
  if (!list.value) return loading.value ? 'Loading...' : ''
  const { total, pending } = list.value.meta
  return total === 0 ? '' : `${pending} of ${total} pending`
})

async function load(page = list.value?.meta.current_page ?? 1) {
  loading.value = true
  error.value = ''
  try {
    let result = await getTasks(page)
    // Deleted the last task on the last page: show the page before it
    if (result.data.length === 0 && page > 1) result = await getTasks(result.meta.last_page)
    list.value = result
  } catch (e) {
    error.value = parseError(e).message
  } finally {
    loading.value = false
  }
}

async function goTo(page: number) {
  await load(page)
  window.scrollTo({ top: 0 })
}

function openForm(task: Task | null) {
  editing.value = task
  formOpen.value = true
}

async function onSaved() {
  formOpen.value = false
  if (editing.value) await load()
  else await goTo(1) // new tasks appear first
}

function setStatus(task: Task, status: TaskStatus) {
  if (!list.value || task.status === status) return
  task.status = status
  list.value.meta.pending += status === 'pending' ? 1 : -1
}

// Show the change straight away, and undo it if the server refuses
async function toggle(task: Task) {
  const before = task.status
  setStatus(task, before === 'done' ? 'pending' : 'done')
  error.value = ''
  try {
    await updateTask(task.id, {
      title: task.title,
      description: task.description ?? '',
      status: task.status,
    })
  } catch (e) {
    setStatus(task, before)
    error.value = parseError(e).message
  }
}

async function remove(task: Task) {
  deleting.value = null
  try {
    await deleteTask(task.id)
    await load()
  } catch (e) {
    error.value = parseError(e).message
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(undefined, { dateStyle: 'medium' })
}

onMounted(() => load())
</script>

<template>
  <div class="page-head">
    <div>
      <h1>My tasks</h1>
      <p class="muted" role="status">{{ summary }}</p>
    </div>
    <button v-if="list?.meta.total !== 0" type="button" @click="openForm(null)">Add task</button>
  </div>

  <div class="card page-card">
    <div v-if="error" class="alert" role="alert">
      {{ error }}
      <button type="button" class="plain" @click="load()">Reload</button>
    </div>

    <div v-if="list?.meta.total === 0" class="no-tasks">
      <h2>No tasks yet</h2>
      <p class="muted">Add your first one and it will appear here.</p>
      <button type="button" @click="openForm(null)">Add task</button>
    </div>

    <ul v-if="list?.data.length" :class="{ loading }">
      <li v-for="task in list.data" :key="task.id" class="task" :class="{ done: task.status === 'done' }">
        <button
          type="button"
          role="checkbox"
          class="tick"
          :aria-checked="task.status === 'done'"
          :aria-label="`Done: ${task.title}`"
          @click="toggle(task)"
        ></button>
        <div class="text">
          <p class="title">{{ task.title }}</p>
          <p v-if="task.description" class="muted description">{{ task.description }}</p>
        </div>
        <time class="muted" :datetime="task.created_at">Added {{ formatDate(task.created_at) }}</time>
        <div class="tools">
          <button type="button" title="Edit" :aria-label="`Edit: ${task.title}`" @click="openForm(task)">
            <AppIcon name="edit" />
          </button>
          <button type="button" title="Delete" :aria-label="`Delete: ${task.title}`" @click="deleting = task">
            <AppIcon name="delete" />
          </button>
        </div>
      </li>
    </ul>
    <!-- Blank lines, while the list loads or when there is nothing in it -->
    <ul v-else class="blank" aria-hidden="true">
      <li v-for="n in 5" :key="n"></li>
    </ul>

    <nav v-if="list && list.meta.last_page > 1" class="actions pager" aria-label="Pages">
      <button
        type="button"
        class="plain"
        :disabled="list.meta.current_page === 1"
        @click="goTo(list.meta.current_page - 1)"
      >
        Previous
      </button>
      <span class="muted">Page {{ list.meta.current_page }} of {{ list.meta.last_page }}</span>
      <button
        type="button"
        class="plain"
        :disabled="list.meta.current_page === list.meta.last_page"
        @click="goTo(list.meta.current_page + 1)"
      >
        Next
      </button>
    </nav>
  </div>

  <TaskDialog v-if="formOpen" :task="editing" @saved="onSaved" @close="formOpen = false" />

  <AppDialog v-if="deleting" title="Delete this task?" @close="deleting = null">
    <p class="question">"{{ deleting.title }}" will be deleted for good.</p>
    <div class="actions">
      <button type="button" class="danger" @click="remove(deleting)">Delete task</button>
      <button type="button" class="plain" autofocus @click="deleting = null">Cancel</button>
    </div>
  </AppDialog>
</template>

<style scoped>
ul { margin: 0; padding: 0; list-style: none; transition: opacity 0.2s 0.2s; }
ul.loading { opacity: 0.5; }
li + li { border-top: 1px solid var(--line); }

/* A task: the tick and the text, then the date and buttons on a second line */
.task { display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; padding: 4px 0; }
.text { grid-column: 2 / -1; padding-top: 10px; overflow-wrap: anywhere; }
.description { font-size: 0.95rem; white-space: pre-line; }
time { grid-column: 2; font-size: 0.875rem; line-height: 44px; }
.done .text { color: var(--muted); }
.done .title { text-decoration: line-through; }

/* 44px to touch, but only a 22px circle to see */
.tick {
  grid-row: span 2;
  width: 44px;
  height: 44px;
  margin-left: -11px;
  padding: 0;
  background: none;
  border-radius: 50%;
}
.tick:hover { background: none; }
.tick::before, .blank li::before {
  content: '';
  display: grid;
  place-content: center;
  width: 22px;
  height: 22px;
  border: 2px solid var(--control);
  border-radius: 50%;
  color: var(--on-accent);
  font-size: 0.75rem;
}
.tick::before { margin: auto; }
.tick:hover::before { border-color: var(--accent); }
.done .tick::before { content: '✓'; background: var(--accent); border-color: var(--accent); }

.tools { display: flex; margin-right: -12px; }
.tools button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; background: none; color: var(--muted); }
.tools button:hover { background: var(--bg); color: var(--text); }

.pager { justify-content: space-between; padding: 8px 0; }
.pager button { width: 104px; }
.no-tasks { padding: 20px 0 24px; }
.no-tasks button { margin-top: 16px; }
.blank li { padding: 15px 0; }
.blank li::before { border-color: var(--line); }
.question { margin-bottom: 20px; overflow-wrap: anywhere; }

/* Tablet and desktop: a task fits on one line */
@media (min-width: 720px) {
  .task { grid-template-columns: 34px minmax(0, 1fr) auto auto; }
  .text, time { grid-column: auto; }
  .text { padding-bottom: 10px; }
  .tick { grid-row: auto; }
  time { padding: 0 12px 0 24px; }
}
</style>
