// src/services/api.js
import API from '@/services/httpService' // adjust the path to your httpService.js

export async function messageSent(url, data = {}) {
  try {
    const response = await API.post(url, data)
    return response
  } catch (error) {
    console.error('[POST Error]', error)
    throw error?.response?.data || error
  }
}

export async function fetchMessages(url, config = {}) {
  try {
    const response = await API.get(url, config)
    return response
  } catch (error) {
    console.error('[GET Error]', error)
    throw error?.response?.data || error
  }
}


export async function askToAI(url, data = {}) {
  try {
    const response = await API.post(url, data)
    return response
  } catch (error) {
    console.error('[POST Error]', error)
    throw error?.response?.data || error
  }
}

export async function markAsClosed(url, data = {}) {
  try {
    const response = await API.post(url, data)
    return response
  } catch (error) {
    console.error('[POST Error]', error)
    throw error?.response?.data || error
  }
}
export async function markAsRead(url, data = {}) {
  try {
    const response = await API.post(url, data)
    return response
  } catch (error) {
    console.error('[POST Error]', error)
    throw error?.response?.data || error
  }
}

