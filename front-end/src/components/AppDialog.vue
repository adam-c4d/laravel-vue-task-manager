<script setup lang="ts">
import { onBeforeUnmount, onMounted, useId, useTemplateRef } from 'vue'

// busy: something is being saved, so the Esc key must not close the dialog
defineProps<{ title: string; busy?: boolean }>()
const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef('dialog')
const id = useId()

onMounted(() => dialog.value?.showModal())
// close() puts the keyboard focus back on the button that opened the dialog
onBeforeUnmount(() => dialog.value?.close())
</script>

<template>
  <dialog
    ref="dialog"
    :aria-labelledby="id"
    @cancel="busy && $event.preventDefault()"
    @close="emit('close')"
  >
    <h2 :id="id">{{ title }}</h2>
    <slot />
  </dialog>
</template>

<style scoped>
/* Phone: a sheet at the bottom of the screen */
dialog {
  width: 100%;
  max-width: 100%;
  margin: auto 0 0;
  padding: 24px 16px;
  background: var(--card);
  color: var(--text);
  border: 0;
  border-radius: 14px 14px 0 0;
}
dialog::backdrop { background: rgb(4 26 23 / 0.6); }
h2 { margin-bottom: 16px; font-size: 1.35rem; line-height: 1.2; letter-spacing: -0.02em; }

/* Larger screens: a box in the middle */
@media (min-width: 720px) {
  dialog { max-width: 480px; margin: auto; padding: 24px; border-radius: 14px; }
}
</style>
