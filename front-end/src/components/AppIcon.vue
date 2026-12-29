<script setup lang="ts">
type IconName = 'tasks' | 'profile' | 'edit' | 'delete'

defineProps<{ name: IconName }>()

// Each icon is one line drawn on a 24 x 24 grid
const paths: Record<IconName, string> = {
  tasks: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 12.3l2.7 2.7L16 9.5',
  profile: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  edit: 'M4 20l1-4.2L16.4 4.4a1.5 1.5 0 0 1 2.1 0l1.1 1.1a1.5 1.5 0 0 1 0 2.1L8.2 19zM14.2 6.6l3.2 3.2',
  delete: 'M4.5 7h15M9 7V4.5h6V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5',
}
</script>

<template>
  <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="paths[name]" /></svg>
</template>

<style scoped>
svg {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
