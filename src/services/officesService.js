import apiClient from './apiClient.js'

export async function fetchOffices() {
  const response = await apiClient.get('/offices/all')
  const offices = Array.isArray(response.data) ? response.data : response.data?.data

  if (!Array.isArray(offices)) {
    throw new Error('The offices response was not in the expected list format.')
  }

  return offices
}

export async function createOffice(officeDetails) {
  const response = await apiClient.post('/offices/save', officeDetails)
  return response.data
}

export async function updateOffice(officeNumber, officeDetails) {
  const encodedNumber = encodeURIComponent(officeNumber)
  const response = await apiClient.put(
    `/offices/update/by-number/${encodedNumber}`,
    officeDetails,
  )
  return response.data
}

export async function removeOffice(officeNumber) {
  const encodedNumber = encodeURIComponent(officeNumber)
  const response = await apiClient.delete(
    `/offices/delete/by-number/${encodedNumber}`,
  )
  return response.data
}
