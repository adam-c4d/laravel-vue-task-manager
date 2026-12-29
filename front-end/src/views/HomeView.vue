<script setup lang="ts">
import TaskPreview from '@/components/TaskPreview.vue'

const features = [
  {
    title: 'Pending or done',
    text: 'Every task has one of two states, so a glance at the list tells you what is left.',
  },
  {
    title: 'Private to you',
    text: 'Your list belongs to your account. Nobody else who signs up can open it.',
  },
  {
    title: 'Works on any screen',
    text: 'Use it on your phone or your computer. It follows your light or dark setting.',
  },
]
</script>

<template>
  <section class="hero">
    <div class="wrap hero-inner">
      <div>
        <h1>See what's pending.<br />Finish what matters.</h1>
        <p class="lead">
          A simple task list for your day. Write down what needs doing, tick it off, and move on.
        </p>
        <div class="actions">
          <RouterLink to="/register" class="button light">Create an account</RouterLink>
          <RouterLink to="/login" class="button outline">Log in</RouterLink>
        </div>
      </div>
      <TaskPreview />
    </div>
  </section>

  <section class="wrap features">
    <h2>Only what a task list needs</h2>
    <dl>
      <div v-for="feature in features" :key="feature.title">
        <dt>{{ feature.title }}</dt>
        <dd class="muted">{{ feature.text }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.wrap { max-width: 1040px; margin: 0 auto; padding-inline: 16px; }
.hero { background: var(--brand-bg); color: var(--brand-text); }
.hero-inner { display: grid; gap: 40px; padding-block: 56px; }
.hero h1 { font-size: clamp(2rem, 5vw, 3.25rem); line-height: 1.1; letter-spacing: -0.03em; }
.lead { max-width: 42ch; margin: 20px 0 28px; font-size: 1.1rem; }
.light, .light:hover { background: #ffffff; color: var(--brand-bg); }
.outline, .outline:hover { background: transparent; color: inherit; border-color: currentColor; }
.hero :focus-visible { outline-color: #ffffff; }

.features { display: grid; gap: 24px; padding-block: 56px; }
.features h2 { font-size: 1.5rem; line-height: 1.25; letter-spacing: -0.02em; }
dl { margin: 0; }
dl > div { padding: 20px 0; border-top: 1px solid var(--line); }
dt { font-weight: 700; }
dd { max-width: 60ch; margin: 4px 0 0; }

@media (min-width: 800px) {
  .hero-inner { grid-template-columns: 1.2fr 1fr; align-items: center; padding-block: 96px; }
  .features { grid-template-columns: 1fr 2fr; gap: 48px; padding-block: 80px; }
}
</style>
