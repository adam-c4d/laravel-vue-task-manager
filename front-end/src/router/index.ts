import { createRouter, createWebHistory } from 'vue-router'
import { appName } from '@/config'
import { useAuthStore } from '@/stores/auth'

// Tell TypeScript what we store in each route's meta
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    guest?: boolean
    requiresAuth?: boolean
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/tasks' },
    {
      path: '/login',
      component: () => import('@/views/LoginView.vue'),
      meta: { title: 'Login', guest: true },
    },
    {
      path: '/register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { title: 'Register', guest: true },
    },
    {
      path: '/tasks',
      component: () => import('@/views/TasksView.vue'),
      meta: { title: 'My tasks', requiresAuth: true },
    },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isLoggedIn) return '/login'
  if (to.meta.guest && auth.isLoggedIn) return '/tasks'
})

// Runs after every page change
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | ${appName}` : appName
})

export default router