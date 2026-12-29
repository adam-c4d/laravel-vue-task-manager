<script setup lang="ts">
import { appName } from '@/config'
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <RouterLink to="/" class="brand">{{ appName }}</RouterLink>
      <nav aria-label="Main"><RouterLink to="/about">About us</RouterLink></nav>
      <RouterLink to="/login" class="login">Log in</RouterLink>
      <RouterLink to="/register" class="button">Sign up</RouterLink>
    </div>
  </header>
</template>

<style scoped>
nav { margin-right: auto; }
nav a, .login { color: var(--text); text-decoration: none; white-space: nowrap; }
nav a:hover, .login:hover, nav .router-link-active { color: var(--accent); }

@media (max-width: 640px) {
  .topbar-inner { gap: 14px; }
  .button { padding: 8px 14px; }
}
</style>
