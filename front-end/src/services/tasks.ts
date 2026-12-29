import api from '@/services/api'
import type { Paginated, Task, TaskForm } from '@/types'

export async function getTasks(page: number) {
  const { data } = await api.get<Paginated<Task>>('/tasks', { params: { page } })
  return data
}

export async function createTask(form: TaskForm) {
  await api.post('/tasks', form)
}

export async function updateTask(id: number, form: TaskForm) {
  await api.put(`/tasks/${id}`, form)
}

export async function deleteTask(id: number) {
  await api.delete(`/tasks/${id}`)
}