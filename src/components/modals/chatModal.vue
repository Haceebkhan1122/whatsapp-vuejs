<template>
  <a-modal
    :visible="chatModal"
    :width="657"
    :footer="null"
    @ok="handleOk"
    @cancel="handleCancel"
    ok-text="Save"
    cancel-text="Cancel"
    class="chatModal"
    style="border-radius: 20px; overflow: hidden; padding-bottom: 0; width: 470pxn"
  >
    <div class="modalBox">
      <div v-if="loading">Loading messages...</div>
      <div v-else>
        <div class="headerChat">
          <span class="msgIcoo"></span>
          <h4 class="titleHeader">{{ historyChats?.messages?.[0]?.whatsapp_user?.name || 'unknown' }}</h4>
        </div>

        <div class="msgWraper">
          <div
            v-for="msg in historyChats?.messages"
            :key="msg.id"
            :class="msg.sender_type === 'user' ? 'singleMsg' : 'sentMsg'"
          >
            <!-- TEXT -->
                <div class="msgBox">
            <template v-if="msg.message_type === 'text'">
              <span class="texttMsg">
                {{ msg.message }}
              </span>
            </template>

            <!-- IMAGE -->
            <template v-else-if="msg.message_type === 'image'">
              <div class="image-gallery">
                <img
                  v-for="(url, idx) in getImageUrls(msg)"
                  :key="idx"
                  :src="url"
                  @click="openImageModal(msg, idx)"
                  alt="chat image"
                />
              </div>
            </template>

            <!-- DOCUMENT -->
            <template v-else-if="msg.message_type === 'document'">
              <div class="text-message pdfFile">
                <DocMessage :msg="msg" />
                <div class="wraperTimeTick">
                  <time class="time-container">{{ msg.time }}</time>
                  <span
                    v-if="msg.sender_type !== 'user'"
                    :class="msg.delivery_status === 'read' ? 'done-all-icon' : 'double-tick-icon'"
                  />
                </div>
              </div>
            </template>

            <!-- AUDIO -->
            <template v-else-if="msg.message_type === 'audio'">
              <div>
                <div v-for="(url, idx) in getAudioUrls(msg)" :key="idx" class="audio-container">
                  <Recording :src="url" />
                </div>
              </div>
            </template>

            <!-- VIDEO -->
            <template v-else-if="msg.message_type === 'video'">
              <div class="video-gallery">
                <video
                  v-for="(url, idx) in getVideoUrls(msg)"
                  :key="idx"
                  :src="url"
                  class="video-thumb"
                  controls
                  @click="openVideoModal(msg, idx)"
                  muted
                  preload="metadata"
                ></video>
              </div>
            </template>

            <!-- Time -->
            <span class="timee">{{ formatTime(msg.date_time) }}</span>
            </div>
            <span v-if="msg.sender_type === 'user'" class="arrowLeftt"></span>
          </div>
        </div>
      </div>
    </div>
  </a-modal>
</template>

<script setup>
import ENDPOINTS from '@/services/endpoints'
import API from '@/services/httpService'
import { useChatStore } from '@/stores/chatStore'
import { ref, onMounted } from 'vue'
import { watch } from 'vue'
import DocMessage from '@/components/layouts/rightSidebar/DocMessage.vue'
import Recording from '@/components/recording/recording.vue'

const getHistoryChat = async (msg) => {
  try {
    const response = await API.post(ENDPOINTS.ENDPOINTS, {
      whatsapp_user_id: msg?.id,
    })

    if (response.status == 200) {
      console.log('response chat history', response)
    }
  } catch (error) {
    console.error('[Fetch Selected Chat Error]', error)
  }
}

function getAudioUrls(msg) {
  const urls = []
  if (msg.audio) urls.push(msg.audio)
  if (Array.isArray(msg.files)) {
    msg.files.forEach((f) => {
      if (/^audio\//i.test(f.mime_type) || /\.(mp3|wav|ogg|m4a|aac)$/i.test(f.url)) {
        urls.push(f.url)
      }
    })
  }
  return urls
}

function getVideoUrls(msg) {
  if (Array.isArray(msg.files) && msg.files.length) {
    return msg.files.filter((f) => /(mp4|webm|ogg)$/i.test(f.mime_type || f.url)).map((f) => f.url)
  }
  return msg.video ? [msg.video] : []
}

function getDocumentUrls(msg) {
  if (Array.isArray(msg.media_files) && msg.media_files.length > 0) {
    return msg.media_files.map((f) => f.url).filter(Boolean)
  }
  return msg.document ? [msg.document] : []
}

async function downloadDoc(url) {
  try {
    if (!url) {
      console.error('❌ URL is undefined')
      return
    }

    const response = await fetch(url)
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
    const blob = await response.blob()

    const blobUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = blobUrl

    const parts = url?.split('/')
    link.download = parts[parts.length - 1] || 'download'

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(blobUrl)
  } catch (error) {
    console.error('Download failed:', error)
  }
}

function formatTime(timestamp) {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

function getImageUrls(msg) {
  if (Array.isArray(msg.files) && msg.files.length > 0) {
    return msg.files.map((f) => f.url)
  }
}

const { chatModal, handleOk, handleCancel, historyChats, loading } = defineProps([
  'chatModal',
  'handleOk',
  'handleCancel',
  'historyChats',
  'loading',
])

const messages = ref([])

watch(
  () => historyChats,
  (newVal) => {
    if (newVal?.messages) {
      messages.value = newVal.messages
    }
  },
  { immediate: true },
)

function openVideoModal(msg, index) {
  const videoUrls = getVideoUrls(msg)
  const videoUrl = videoUrls[index]
  this.$modal.show('video-modal', { videoUrl })
}

watch(
  () => historyChats,
  (newVal) => {
    console.log('Updated historyChatss in modal: ', newVal)
  },
)
</script>

<style scoped>


.video-gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
  margin-bottom: 21px;
  width: 100%;
  height: 100%;
}

.audio-container {
  max-width: 200px;
}

.video-gallery .video-thumb {
  width: 100%;
  height: 100%;
}


.video-thumb {
  max-width: 200px;
  max-height: 200px;
  border-radius: 8px;
  cursor: pointer;
  background-color: #000;
}

.image-gallery {
  width: 100%;
  height: 100%;
  margin-bottom: 20px;
}

.image-gallery img {
  max-width: 200px;
}

.pdfFile {
  width: 100%;
  height: 100%;
  margin-bottom: 20px;
}

.timee {
  padding-top: 12px;
}

.player {
  max-width: 131px !important;
}

.audio-container {
  overflow: hidden !important;
}





</style>

