import { createRouter, createWebHistory } from 'vue-router'
import { appName } from '@/config'
import { useAuthStore } from '@/stores/auth'

// Tell TypeScript what we store in each route's meta
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    guest?: boolean // only for people who are not logged in
    requiresAuth?: boolean
    hideHeader?: boolean
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // New pages open at the top; the back button returns to where you were
  scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { top: 0 },
  routes: [
    { path: '/', component: () => import('@/views/HomeView.vue'), meta: { guest: true } },
    {
      path: '/about',
      component: () => import('@/views/AboutView.vue'),
      meta: { title: 'About us', guest: true },
    },
    {
      path: '/login',
      component: () => import('@/views/LoginView.vue'),
      meta: { title: 'Login', guest: true, hideHeader: true },
    },
    {
      path: '/register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { title: 'Register', guest: true, hideHeader: true },
    },
    {
      path: '/tasks',
      component: () => import('@/views/TasksView.vue'),
      meta: { title: 'My tasks', requiresAuth: true },
    },
    {
      path: '/profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: { title: 'Profile', requiresAuth: true },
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
