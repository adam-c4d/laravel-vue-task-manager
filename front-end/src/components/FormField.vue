<script setup lang="ts">
import { computed, ref, useId } from 'vue'

const props = defineProps<{
  label: string
  type: 'text' | 'email' | 'password'
  autocomplete: 'name' | 'email' | 'current-password' | 'new-password' | 'off'
  hint?: string
  error?: string
}>()

const value = defineModel<string>({ required: true })
const id = useId()
const visible = ref(false)
const inputType = computed(() => (visible.value ? 'text' : props.type))
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <div class="control">
      <input
        :id="id"
        v-model="value"
        :type="inputType"
        :autocomplete="autocomplete"
        :aria-invalid="!!error"
        :aria-describedby="`${id}-message`"
        :class="{ 'has-toggle': type === 'password' }"
        required
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="toggle"
        :aria-label="visible ? 'Hide password' : 'Show password'"
        @click="visible = !visible"
      >
        {{ visible ? 'Hide' : 'Show' }}
      </button>
    </div>
    <small :id="`${id}-message`" :class="error ? 'error' : 'muted'">{{ error || hint }}</small>
  </div>
</template>

<style scoped>
.field { display: grid; gap: 6px; }
.control { position: relative; }
.has-toggle { padding-right: 72px; }
input[aria-invalid='true'] { border-color: var(--danger); }
.toggle {
  position: absolute;
  top: 1px;
  right: 1px;
  padding: 0 12px;
  background: transparent;
  color: var(--muted);
  font-size: 0.85rem;
}
.toggle:hover { background: transparent; color: var(--text); }
.error { color: var(--danger); }
small:empty { display: none; }
</style>
