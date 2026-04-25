// stores/chat.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import API from '@/services/httpService'
import ENDPOINTS from '@/services/endpoints'

export const useProfileStore = defineStore('profile', () => {
  const userProfileData = ref([])
  const userIntractionFiles = ref([])


  const fetchUserProfile = async () => {
    try {
      const response = await API.get(`${ENDPOINTS.GET_USER_PROFILE}`)
      if (response.status === 200) {
        userProfileData.value = response.data.data // set to state
        return response.data.data
      }
    } catch (err) {
      console.error('[Chat Fetch Error]', err)
    }
  }

  const fetchUserIntractionFiles = async (whatsappUserId,msUserId) => {
    try {
      const response = await API.get(`${ENDPOINTS.GET_INTRACTIONS_FILES}?whatsapp_user_id=${whatsappUserId}&ms_user_id=${msUserId}`)
      if (response.status === 200) {
        userIntractionFiles.value = response?.data?.data // set to state
        return response?.data?.data
      }
    } catch (err) {
      console.error('[Chat Fetch Error]', err)
    }
  }

  return {
    userProfileData,
    fetchUserProfile,
    userIntractionFiles,
    fetchUserIntractionFiles
  }
})
