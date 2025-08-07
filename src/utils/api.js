import axios from 'axios'

const API_BASE_URL = 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getAllForms = async () => {
  try {
    const response = await api.get('/forms')
    return response.data
  } catch (error) {
    console.error('Error fetching forms:', error)
    throw error
  }
}

export const getForm = async (id) => {
  try {
    const response = await api.get(`/forms/${id}`)
    return response.data
  } catch (error) {
    console.error('Error fetching form:', error)
    throw error
  }
}

export const saveForm = async (formData) => {
  try {
    const response = formData.id 
      ? await api.put(`/forms/${formData.id}`, formData)
      : await api.post('/forms', formData)
    return response.data
  } catch (error) {
    console.error('Error saving form:', error)
    throw error
  }
}

export const deleteForm = async (id) => {
  try {
    await api.delete(`/forms/${id}`)
  } catch (error) {
    console.error('Error deleting form:', error)
    throw error
  }
}

export const submitFormData = async (formId, formData) => {
  try {
    const response = await api.post(`/forms/${formId}/submit`, formData)
    return response.data
  } catch (error) {
    console.error('Error submitting form data:', error)
    throw error
  }
}

export const getFormSubmissions = async (formId) => {
  try {
    const response = await api.get(`/forms/${formId}/submissions`)
    return response.data
  } catch (error) {
    console.error('Error fetching form submissions:', error)
    throw error
  }
}
