<script setup lang="ts">
// A picture of the app for the welcome, login and register pages. Not real data.
const items = [
  { title: 'Send the May invoice', done: true },
  { title: 'Reply to the client about hosting', done: true },
  { title: 'Fix the checkout form on mobile', done: false },
  { title: 'Book the Friday review', done: false },
]
</script>

<template>
  <ul class="preview" aria-hidden="true">
    <li v-for="item in items" :key="item.title" :class="{ done: item.done }">
      <span class="tick">{{ item.done ? '✓' : '' }}</span>
      {{ item.title }}
    </li>
  </ul>
</template>

<style scoped>
.preview {
  width: 100%;
  max-width: 440px;
  margin: 0;
  padding: 8px 24px;
  background: #ffffff;
  color: #17211f;
  border-radius: 14px;
  list-style: none;
}
li { display: flex; align-items: center; gap: 12px; padding: 14px 0; }
li + li { border-top: 1px solid #e3e9e7; }
.done { color: #5b6865; text-decoration: line-through; }
.tick {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 2px solid #b8c5c1;
  border-radius: 50%;
  color: #ffffff;
  font-size: 0.75rem;
}
.done .tick { background: #0f766e; border-color: #0f766e; }
</style>
