export interface User {
  id: number
  name: string
  email: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm extends LoginForm {
  name: string
  password_confirmation: string
}

export interface ProfileForm {
  name: string
  email: string
}

export interface PasswordForm {
  current_password: string
  password: string
  password_confirmation: string
}

export type FieldErrors = Record<string, string[]>

export type TaskStatus = 'pending' | 'done'

export interface Task {
  id: number
  title: string
  description: string | null
  status: TaskStatus
  created_at: string
}

export interface TaskForm {
  title: string
  description: string
  status: TaskStatus
}

export interface Paginated<T> {
  data: T[]
  meta: { current_page: number; last_page: number; total: number }
}

// The task list also says how many tasks are still pending
export type TaskPage = Paginated<Task> & { meta: { pending: number } }
