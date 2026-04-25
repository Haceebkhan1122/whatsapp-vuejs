// stores/chat.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import API from '@/services/httpService'
import ENDPOINTS from '@/services/endpoints'
import { markAsRead } from '@/services/socketsApi'

export const useChatStore = defineStore('chat', () => {
  const chatMessages = ref([]) // All messages
  const allChatMessages = ref([]) // All messages
  const selectedChatMessages = ref([]) // Specific chat messages
  const currentPage = ref(1);
  const lastPage = ref(null);
  const isLoadingMore = ref(false);

  const fetchMessages = async () => {
    try {
      const { useProfileStore } = await import('@/stores/userStore') // or wherever your profile store is
      const profileStore = useProfileStore()
      const agentId = profileStore?.userProfileData?.id || 1 // fallback to 1 if not loaded
      const response = await API.get(`${ENDPOINTS.FETCH_CHAT}?agent_id=${agentId}`)
      if (response.status === 200) {
        chatMessages.value = response.data.data // set to state
        return response.data.data
      }
    } catch (err) {
      console.error('[Chat Fetch Error]', err)
    }
  }

  const fetchAllMessages = async () => {
    try {
      const response = await API.get(`${ENDPOINTS.GET_ALL_MESSAGES}`)
      if (response.status === 200) {
        allChatMessages.value = response.data
        return response.data
      }
    } catch (err) {
      console.error('[Chat Fetch Error]', err)
    }
  }

  const fetchSelectedChatMessages = async (whatsapp_user_id, page = 1, append = false) => {
    try {
      isLoadingMore.value = true
      const response = await API.get(ENDPOINTS.FETCH_CHAT, {
        params: { whatsapp_user_id, page }
      })
      if (response.status === 200) {
        const { data, meta } = response.data
        if (append) {
          selectedChatMessages.value = [...data, ...selectedChatMessages.value]
        } else {
          selectedChatMessages.value = data
        }
        currentPage.value = meta.current_page
        lastPage.value = meta.last_page

        if (selectedChatMessages.value.length > 0) {
          const lastMsg = selectedChatMessages.value[selectedChatMessages.value.length - 1]
          try {
            await markAsRead('/mark-as-read', {
              message_id: lastMsg.id
            })

          } catch (err) {
            console.error(
              `❌ Failed to mark ${lastMsg.id} as read on load`,
              err
            )
          }
        }
      }
    } catch (err) {
      console.error('[Selected Chat Fetch Error]', err)
    } finally {
      isLoadingMore.value = false
    }
  }

  return {
    chatMessages,
    allChatMessages,
    fetchMessages,
    fetchAllMessages,
    selectedChatMessages,
    fetchSelectedChatMessages,
    currentPage,
    lastPage,
    isLoadingMore
  }
})
