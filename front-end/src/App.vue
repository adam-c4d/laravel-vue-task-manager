<script setup lang="ts">
import { appName } from '@/config'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

// After a page refresh, load the user again
onMounted(() => {
  if (auth.isLoggedIn) auth.fetchUser().catch(() => {})
})

async function logout() {
  await auth.logout()
  router.push('/login')
}
</script>

<template>
  
  <header v-if="auth.isLoggedIn" class="topbar">
    <div class="topbar-inner">
      <span class="brand">{{ appName }}</span>
      <span class="hello muted">{{ auth.user?.name }}</span>
      <button class="plain" @click="logout">Logout</button>
    </div>
  </header>
  <main><RouterView /></main>
</template>