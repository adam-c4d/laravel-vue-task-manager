import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import api from '@/services/api'
import type { AuthResponse, LoginForm, RegisterForm, User } from '@/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref(localStorage.getItem('token'))
  const isLoggedIn = computed(() => !!token.value)

  function save(data: AuthResponse) {
    user.value = data.user
    token.value = data.token
    localStorage.setItem('token', data.token)
  }

  function clear() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  async function login(form: LoginForm) {
    const { data } = await api.post<AuthResponse>('/login', form)
    save(data)
  }

  async function register(form: RegisterForm) {
    const { data } = await api.post<AuthResponse>('/register', form)
    save(data)
  }

  async function fetchUser() {
    const { data } = await api.get<User>('/me')
    user.value = data
  }

  async function logout() {
    try {
      await api.post('/logout')
    } catch {
      // Log out here even if the server can't be reached
    }
    clear()
  }

  return { user, isLoggedIn, login, register, fetchUser, logout }
})