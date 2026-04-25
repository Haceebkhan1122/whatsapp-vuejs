// src/services/locationApi.js
import API from '@/services/httpService'

export async function getStates() {
  try {
    const { data } = await API.get('/states')
    return data
  } catch (error) {
    console.error('[getStates Error]', error)
    throw error?.response?.data || error
  }
}

export async function getCities() {
  try {
    const { data } = await API.get(`/cities`)
    return data
  } catch (error) {
    console.error('[getCities Error]', error)
    throw error?.response?.data || error
  }
}

export async function getCountries() {
  try {
    const { data } = await API.get('/countries')
    return data
  } catch (error) {
    console.error('[getCountries Error]', error)
    throw error?.response?.data || error
  }
}
