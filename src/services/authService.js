import apiClient from './apiClient.js'

export async function signIn(credentials) {
  const response = await apiClient.post('/auth/login', credentials)
  return response.data
}

export async function registerStudent(studentDetails) {
  const response = await apiClient.post('/students/register', studentDetails)
  return response.data
}
