import API from '@/services/httpService'

export async function getInteractions(whatsappUserId) {
  try {
    const response = await API.get(`/interaction-message`, {
      params: { whatsapp_user_id: whatsappUserId }
    })
    return response
  } catch (error) {
    console.error('[getInteraction Error]', error)
    throw error?.response?.data || error
  }
}

export async function login(data) {
  try {
    const response = await API.post('/login', data)
    return response
  } catch (error) {
    console.error('[getOnline Error]', error)
    throw error?.response?.data || error
  }
}
export async function assignToOtherUser(data) {
  try {
    const response = await API.post('/assign-to-other-user', data)
    if (response?.status == 200) {
      window.location.href = "/chat"
    }
    return response
  } catch (error) {
    console.error('[assign to other user  Error]', error)
    throw error?.response?.data || error
  }
}

export async function getRelations() {
  try {
    const { data } = await API.get('/relationships')
    return data
  } catch (error) {
    console.error('[getRelations Error]', error)
    throw error?.response?.data || error
  }
}

export async function getOnlineUsers(url, params = {}) {
  try {
    const { data } = await API.get(url, { params })
    return data
  } catch (error) {
    console.error('[getOnlineUsers Error]', error)
    throw error?.response?.data || error
  }
}

export async function userLogout() {
  try {
    const response = await API.post('/logout')
    return response
  } catch (error) {
    console.error('[getInteraction Error]', error)
    throw error?.response?.data || error
  }
}

