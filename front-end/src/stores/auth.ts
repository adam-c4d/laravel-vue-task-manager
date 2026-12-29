import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import api, { parseError } from '@/services/api'
import type {
  AuthResponse,
  LoginForm,
  PasswordForm,
  ProfileForm,
  RegisterForm,
  User,
} from '@/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const userError = ref('') // why the user could not be loaded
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
    userError.value = ''
    try {
      const { data } = await api.get<User>('/me')
      user.value = data
    } catch (e) {
      userError.value = parseError(e).message
    }
  }

  async function updateProfile(form: ProfileForm) {
    const { data } = await api.put<User>('/profile', form)
    user.value = data
  }

  async function updatePassword(form: PasswordForm) {
    await api.put('/profile/password', form)
  }

  async function deleteAccount(password: string) {
    // With delete, axios wants the body inside "data"
    await api.delete('/profile', { data: { password } })
    clear()
  }

  async function logout() {
    try {
      await api.post('/logout')
    } catch {
      // Log out here even if the server can't be reached
    }
    clear()
  }

  return {
    user,
    userError,
    isLoggedIn,
    login,
    register,
    fetchUser,
    updateProfile,
    updatePassword,
    deleteAccount,
    logout,
  }
})
