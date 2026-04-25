import API from '@/services/httpService'

export async function createProfile(payload) {
  try {
    const formData = new FormData()

    for (const key in payload) {
      if (payload[key] !== undefined && payload[key] !== null) {
        formData.append(key, payload[key])
      }
    }

    const response = await API.post('/create-patient', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    return response
  } catch (error) {
    console.error('[createProfile Error]', error)
    throw error?.response?.data || error
  }
}


export async function getProfile(whatsappUserId) {
  try {
    const response = await API.get('/patient', {
      params: { whatsapp_user_id: whatsappUserId }
    })

    return response
  } catch (error) {
    console.error('[getProfile Error]', error)
    throw error?.response?.data || error
  }
}

