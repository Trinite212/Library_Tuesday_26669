import apiClient from './apiClient.js'

export async function fetchBooks() {
  const response = await apiClient.get('/books/all')
  const books = Array.isArray(response.data) ? response.data : response.data?.data

  if (!Array.isArray(books)) {
    throw new Error('The books response was not in the expected list format.')
  }

  return books
}
