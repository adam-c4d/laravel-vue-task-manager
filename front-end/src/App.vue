<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/components/AppLayout.vue'
import SiteHeader from '@/components/SiteHeader.vue'

const route = useRoute()

// Login and register have their own layout. No route is matched until the first page has loaded.
const showHeader = computed(() => route.matched.length > 0 && !route.meta.hideHeader)
</script>

<template>
  <!-- Logged-in pages get the sidebar, public pages get the header -->
  <AppLayout v-if="route.meta.requiresAuth"><RouterView /></AppLayout>
  <template v-else>
    <SiteHeader v-if="showHeader" />
    <main><RouterView /></main>
  </template>
</template>
