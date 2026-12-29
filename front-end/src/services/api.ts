import axios from 'axios'
import type { FieldErrors } from '@/types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { Accept: 'application/json' },
})

// Add the token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Token no longer valid: go back to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem('token')) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

// Turn any error into a message plus Laravel's 422 field errors
export function parseError(error: unknown): { message: string; fields: FieldErrors } {
  if (axios.isAxiosError(error) && error.response) {
    return {
      message: error.response.data?.message ?? 'Something went wrong',
      fields: error.response.data?.errors ?? {},
    }
  }
  return { message: 'Cannot reach the server', fields: {} }
}

export default api