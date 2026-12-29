<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import { appName } from '@/config'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

// "Asha Rani" becomes "AR"
const initials = computed(() => {
  const words = auth.user?.name.split(/\s+/) ?? []
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
})

// After a page refresh the user is no longer in memory, so load them again
onMounted(() => {
  if (!auth.user) auth.fetchUser()
})

async function logout() {
  await auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="shell">
    <header class="side">
      <RouterLink to="/tasks" class="brand">{{ appName }}</RouterLink>
      <nav aria-label="Main">
        <RouterLink to="/tasks"><AppIcon name="tasks" /> Tasks</RouterLink>
        <RouterLink to="/profile"><AppIcon name="profile" /> Profile</RouterLink>
      </nav>
      <div class="user">
        <span class="avatar" aria-hidden="true">{{ initials }}</span>
        <p class="who">
          <strong :title="auth.user?.name">{{ auth.user?.name }}</strong>
          <span :title="auth.user?.email">{{ auth.user?.email }}</span>
        </p>
        <button type="button" @click="logout">Logout</button>
      </div>
    </header>

    <main><slot /></main>
  </div>
</template>

<style scoped>
/* Phone first: a green bar on top, and the two links fixed at the bottom */
.side {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: var(--brand-bg);
  color: var(--brand-text);
}
.brand { color: inherit; }
.side :focus-visible { outline-color: #ffffff; }
nav {
  position: fixed;
  inset: auto 0 0;
  z-index: 1;
  display: flex;
  gap: 8px;
  padding: 6px 16px;
  background: var(--brand-bg);
}
nav a {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 12px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
}
nav a:hover, nav .router-link-active { background: var(--brand-hover); }
main { padding-bottom: 80px; }

/* Who is logged in */
.user { display: flex; align-items: center; gap: 10px; }
.avatar {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 36px;
  height: 36px;
  background: var(--brand-text);
  color: var(--brand-bg);
  border-radius: 50%;
  font-size: 0.85rem;
  font-weight: 700;
}
/* No room for the name on a phone, but screen readers still read it */
.who { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.who > * { display: block; overflow: hidden; line-height: 1.4; text-overflow: ellipsis; white-space: nowrap; }
.who span { color: #a9c9c2; font-size: 0.85rem; }
button { padding: 0; background: transparent; color: inherit; }
button:hover { background: var(--brand-hover); }

/* Tablet and desktop: the bar stands up as a sidebar */
@media (min-width: 720px) {
  .shell { display: grid; grid-template-columns: clamp(200px, 19vw, 240px) minmax(0, 1fr); }
  .side {
    position: sticky;
    top: 0;
    flex-direction: column;
    align-items: stretch;
    height: 100vh;
    padding: 40px 12px 24px;
    overflow-y: auto;
  }
  .brand { padding: 0 12px; }
  nav { position: static; flex-direction: column; margin: 28px 0 auto; padding: 0; }
  nav a { flex: none; justify-content: start; }
  .user { flex-wrap: wrap; padding: 0 12px; }
  .who { position: static; flex: 1; width: auto; min-width: 0; height: auto; clip-path: none; }
  button { flex: 1 0 100%; border-color: rgb(255 255 255 / 0.25); }
  main { width: 100%; max-width: 928px; margin: 0 auto; padding: 32px 24px; }
}
</style>
