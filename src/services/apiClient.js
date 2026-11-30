import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

export function getApiErrorMessage(error, fallback) {
  const responseMessage = error.response?.data?.message
  const responseError = error.response?.data?.error
  const serverMessage =
    typeof error.response?.data === 'string'
      ? error.response.data
      : responseMessage || responseError

  if (serverMessage) return serverMessage
  if (error.code === 'ECONNABORTED') {
    return 'The request took too long. Please try again.'
  }
  if (error.response) {
    return `The request failed (${error.response.status}). Please try again.`
  }
  if (error.request) {
    return 'The library service could not be reached. Check the API connection and try again.'
  }
  return fallback
}

export default apiClient
