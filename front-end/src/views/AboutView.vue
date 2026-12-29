<script setup lang="ts">
import { appName } from '@/config'
</script>

<template>
  <article class="about">
    <h1>About us</h1>
    <p class="lead">
      {{ appName }} is a small task manager, built on the idea that a to-do list should take less
      time than the things on it.
    </p>

    <section>
      <h2>Why we keep it small</h2>
      <p>
        There is one list, and a task is either pending or done. You can add, edit and delete tasks,
        and the newest ones come first.
      </p>
    </section>

    <section>
      <h2>How we treat your data</h2>
      <p>
        You can only open tasks that belong to your own account. Your password is stored as a hash,
        never as plain text, and logging out cancels your access on that device.
      </p>
    </section>

    <section>
      <h2>How it's built</h2>
      <p>
        The website uses Vue and TypeScript. It talks to a separate Laravel API, so a mobile app
        could use the same accounts and tasks later.
      </p>
    </section>
  </article>
</template>

<style scoped>
.about { max-width: 720px; margin: 0 auto; padding: 48px 16px 64px; }
h1 { font-size: clamp(2rem, 5vw, 2.75rem); }
.lead { margin: 16px 0 40px; font-size: 1.25rem; }
section { padding: 24px 0; border-top: 1px solid var(--line); }
section p { margin-top: 8px; }
</style>
