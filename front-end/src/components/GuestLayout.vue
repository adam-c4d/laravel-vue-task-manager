<script setup lang="ts">
import TaskPreview from '@/components/TaskPreview.vue'
import { appName } from '@/config'

defineProps<{ title: string; subtitle: string }>()
</script>

<template>
  <div class="guest">
    <aside class="panel">
      <RouterLink to="/" class="brand">{{ appName }}</RouterLink>
      <p class="headline">See what's pending.<br />Finish what matters.</p>
      <TaskPreview />
    </aside>

    <section class="content">
      <div class="inner">
        <RouterLink to="/" class="brand small-brand">{{ appName }}</RouterLink>
        <h1>{{ title }}</h1>
        <p class="muted subtitle">{{ subtitle }}</p>
        <slot />
        <p class="muted footer"><slot name="footer" /></p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.guest { display: grid; min-height: 100vh; background: var(--card); }
.panel { display: none; }
.content { display: grid; align-content: center; justify-items: center; padding: 32px 20px; }
.inner { width: 100%; max-width: 380px; }
.small-brand { display: block; width: fit-content; margin-bottom: 32px; }
.subtitle { margin: 6px 0 28px; }
.footer { margin-top: 24px; }

@media (min-width: 900px) {
  .guest { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .small-brand { display: none; }
  .panel {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 40px;
    padding: 48px;
    background: var(--brand-bg);
    color: var(--brand-text);
  }
  .panel .brand { align-self: start; color: inherit; }
  .headline {
    font-size: clamp(1.9rem, 3.4vw, 3.25rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.03em;
  }
}
</style>
