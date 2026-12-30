import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

export async function getTasks() {
  const response = await api.get('/tasks')
  return response.data
}

export async function getTask(id) {
  const response = await api.get(`/tasks/${id}`)
  return response.data
}

export async function createTask(data) {
  const response = await api.post('/tasks', data)
  return response.data
}

export async function updateTask(id, data) {
  const response = await api.put(`/tasks/${id}`, data)
  return response.data
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`)
}