<template>
  <div class="main-content">
    <Sidebar />
    <main class="chat-screen">
      <!-- Header -->
      <div class="position-relative" v-if="chatStore.selectedChatMessages.length > 0">
        <header class="chat-header">
          <div class="profile">
            <span class="whatsApp-icon-group">
              <span class="whatsApp-icon"></span>
            </span>
            <div class="d-flex flex-column">
              <span class="profile-name">
                {{ chatMessages.find((msg) => msg.sender_type === 'user')?.name }}
              </span>
              <span class="typing-text">
                <!-- Typing ... -->
                <!-- <p v-if="isTyping">Agent is typing...</p> -->
              </span>
            </div>
          </div>
          <!-- <div class="status">
            <span class="dotIcon"></span>
          </div> -->
        </header>

        <section class="tabs-section">
          <div class="header-tabs">
            <button
              :class="{ active: inboxTab === 'Interaction' }"
              @click="inboxTab = 'Interaction'"
            >
              Interaction
            </button>
            <button :class="{ active: inboxTab === 'Journey' }" @click="inboxTab = 'Journey'">
              Journey
            </button>
          </div>
          <div class="status">
            <span
              class="refreshIcon"
              :class="{ rotating: isRefreshing }"
              @click="refreshChat"
            ></span>
            <span class="closeIcon" @click="handleShowEndCallModal"></span>
          </div>
        </section>

        <!-- Interaction VIEW -->
        <section class="wrapeAllChat" v-if="inboxTab === 'Interaction'">
          <!-- chat section -->
          <section
            :class="['messages', 'scrollable', replyToMessage ? 'replyingMsg' : '']"
            ref="messagesContainer"
            @scroll.passive="onScroll"
          >
            <div v-if="chatStore.isLoadingMore" class="loader-container">
              <div class="loader"></div>
            </div>
            <div
              v-for="(msg, idx) in chatMessages"
              :key="idx"
              :class="['message', msg.sender_type === 'user' ? 'user' : 'agent']"
              @mouseover="hoveredIndex = idx"
              @mouseleave="hoveredIndex = null"
              ref="el => bubbleRefs.value[idx] = el"
            >
              <div class="bubble" :class="{ 'image-message': msg?.files }">
                <div v-if="msg.reply_to_id" class="reply-preview">
                  <div class="reply-label text-start">
                    Replying to
                    {{ getOriginal(msg).sender_type === 'user' ? getOriginal(msg).name : 'You' }}
                  </div>
                  <div class="reply-text text-start">
                    {{getOriginal(msg)?.message_type !== 'text' ? getOriginal(msg)?.message_type : getOriginal(msg)?.message_type === 'text' ? getOriginal(msg).message : '' }}
                  </div>
                </div>

                <!-- image section  -->
                <template v-if="msg.message_type == 'image'">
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
                <!-- image section end -->

                <!-- video section  -->
                <template v-if="msg.message_type == 'video'">
                  <div class="image-gallery">
                    <video
                      v-for="(url, idx) in getVideoUrls(msg)"
                      :key="idx"
                      :src="url"
                      class="thumb"
                      controls
                      @click="openVideoModal(msg, idx)"
                      muted
                      preload="metadata"
                    ></video>
                  </div>
                </template>
                <!-- video section end -->

                <!-- audio section  -->
                <template v-if="msg.message_type === 'audio'">
                  <div class="">
                    <div v-for="(url, idx) in getAudioUrls(msg)" :key="idx" class="audio-container">
                      <Recording :src="url" />
                    </div>
                  </div>
                </template>
                <!-- audio section end -->

                <!-- document section  -->
                <template v-if="msg.message_type === 'document'">
                  <div class="text-message pdfFile">
                    <DocMessage :msg="msg" />

                    <div class="wraperTimeTick">
                      <time class="time-container">{{ msg.time }}</time>
                      <span
                        v-if="msg.sender_type !== 'user'"
                        :class="
                          msg.delivery_status === 'read' ? 'done-all-icon' : 'double-tick-icon'
                        "
                      />
                    </div>
                  </div>
                </template>
                <!-- document section end -->

                <template v-else-if="msg?.message_type == 'text' || msg?.files">
                  <div class="message-content">
                    <span
                      v-if="hoveredIndex === idx"
                      class="reply-icon"
                      @click.stop="toggleReplyDropdown(idx)"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <foreignObject x="-4" y="-4" width="32" height="32">
                          <div
                            xmlns="http://www.w3.org/1999/xhtml"
                            style="
                              backdrop-filter: blur(2px);
                              clip-path: url(#bgblur_0_995_54376_clip_path);
                              height: 100%;
                              width: 100%;
                            "
                          ></div>
                        </foreignObject>
                        <g data-figma-bg-blur-radius="4">
                          <rect
                            x="24"
                            width="24"
                            height="24"
                            rx="8"
                            transform="rotate(90 24 0)"
                            fill="white"
                            fill-opacity="0.4"
                          />
                          <rect
                            x="23.5"
                            y="0.5"
                            width="23"
                            height="23"
                            rx="7.5"
                            transform="rotate(90 23.5 0.5)"
                            stroke="#18A2A5"
                            stroke-opacity="0.4"
                          />
                          <path
                            d="M6.00005 9.375L7.07505 8.3L12.025 13.25L16.975 8.3L18.05 9.375L12.025 15.4L6.00005 9.375Z"
                            fill="#0F345A"
                          />
                        </g>
                        <defs>
                          <clipPath id="bgblur_0_995_54376_clip_path" transform="translate(4 4)">
                            <rect
                              x="24"
                              width="24"
                              height="24"
                              rx="8"
                              transform="rotate(90 24 0)"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                    </span>

                    <div v-if="replyDropdownIndex === idx" class="reply-dropdown">
                      <div @click="replyTo(msg)">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          viewBox="0 0 22 22"
                          fill="none"
                        >
                          <path
                            d="M17.4167 17.4167V13.75C17.4167 12.9861 17.1493 12.3368 16.6146 11.8021C16.0799 11.2674 15.4306 11 14.6667 11H6.25625L9.55625 14.3L8.25 15.5833L2.75 10.0833L8.25 4.58333L9.55625 5.86666L6.25625 9.16666H14.6667C15.9347 9.16666 17.0156 9.61354 17.9094 10.5073C18.8031 11.401 19.25 12.4819 19.25 13.75V17.4167H17.4167Z"
                            fill="white"
                          />
                        </svg>
                        Reply
                      </div>
                      <div v-if="msg?.message_type !== 'image'" @click="copyMsg(msg)">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          viewBox="0 0 22 22"
                          fill="none"
                        >
                          <path
                            d="M8.25 16.5C7.74583 16.5 7.31424 16.3205 6.95521 15.9615C6.59618 15.6024 6.41667 15.1708 6.41667 14.6667V3.66666C6.41667 3.16249 6.59618 2.7309 6.95521 2.37187C7.31424 2.01284 7.74583 1.83333 8.25 1.83333H16.5C17.0042 1.83333 17.4358 2.01284 17.7948 2.37187C18.1538 2.7309 18.3333 3.16249 18.3333 3.66666V14.6667C18.3333 15.1708 18.1538 15.6024 17.7948 15.9615C17.4358 16.3205 17.0042 16.5 16.5 16.5H8.25ZM8.25 14.6667H16.5V3.66666H8.25V14.6667ZM4.58333 20.1667C4.07917 20.1667 3.64757 19.9871 3.28854 19.6281C2.92951 19.2691 2.75 18.8375 2.75 18.3333V5.49999H4.58333V18.3333H14.6667V20.1667H4.58333Z"
                            fill="white"
                          />
                        </svg>
                        Copy
                      </div>
                    </div>
                  </div>
                  <div class="text-message">
                    <span class="text-start" style="white-space: pre-wrap">{{
                      msg.message || msg?.text
                    }} </span>
                    <div class="wraperTimeTick">
                      <time class="time-container">{{ msg.time }}</time>
                      <span
                        v-if="msg.sender_type !== 'user'"
                        :class="
                          msg.delivery_status === 'read' ? 'done-all-icon' : 'double-tick-icon'
                        "
                      />
                    </div>
                  </div>
                </template>
              </div>

              <div
                class="ai-response-container"
                v-if="
                  msg.sender_type === 'user' &&
                  msg.message_type !== 'video' &&
                  msg.message_type !== 'audio'
                "
              >
                <div class="text-reponse-container" @click="openPanel(msg, idx)">
                  <span class="ai-image-icon"></span>
                  <span v-if="!(isWaitingForAi && aiLoadingIndex === idx)" class="ai-response-text">AI Response</span>
                  <span v-else class="loader-icon"></span>
                </div>
              </div>
            </div>
          </section>
          <!-- chat section end -->

          <!-- chat screen bottom section  -->
          <div class="position-absolute w-100 boxBottom">
            <!-- Input -->
            <footer class="chat-input">
              <div class="chat-input-bar">
                <div v-if="replyToMessage" class="replying-box">
                  <div class="reply-meta-box">
                    <strong>{{
                      replyToMessage.sender_type !== 'user' ? 'You' : replyToMessage?.name
                    }}</strong>
                    <div class="reply-text single-line-ellipsis">
                       {{replyToMessage?.message_type !== 'text' ? replyToMessage?.message_type : replyToMessage?.message_type === 'text' ? replyToMessage.message : '' }}
                    </div>
                  </div>
                  <button class="close-reply" @click="replyToMessage = null">✕</button>
                </div>
                <div class="d-flex align-items-center gap-2 w-100">
                  <span class="emoji-icon" @click="toggleEmojiPicker" ref="button"></span>

                  <EmojiPicker
                    v-if="showEmojiPicker"
                    ref="emojiPicker"
                    @select="addEmoji"
                    @emoji-click="addEmoji"
                    class="emoji-picker"
                  />

                  <!-- Message Input -->
                  <div class="wrapeChat">
                    <!-- RECORDING PREVIEW -->
                    <div v-if="recordedAudio" class="record-preview d-flex align-items-center">
                      <button class="audio-trash" @click="clearRecording">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="19"
                          viewBox="0 0 16 19"
                          fill="none"
                        >
                          <path
                            d="M3 18.75C2.45 18.75 1.97917 18.5542 1.5875 18.1625C1.19583 17.7708 1 17.3 1 16.75V3.75H0V1.75H5V0.75H11V1.75H16V3.75H15V16.75C15 17.3 14.8042 17.7708 14.4125 18.1625C14.0208 17.7708 13.55 18.75 13 18.75H3ZM13 3.75H3V16.75H13V3.75ZM5 14.75H7V5.75H5V14.75ZM9 14.75H11V5.75H9V14.75Z"
                            fill="#DA4949"
                          />
                        </svg>
                      </button>

                      <!-- Recorded Time Display -->
                      <span class="audio-time">{{ formattedTime }}</span>

                      <!-- Progress Bar -->
                      <div :class="isPlaying ? 'waveformplay' : 'waveform'">
                        <div
                          :class="isPlaying ? 'progressWave' : 'progressplay'"
                          :style="{ width: (currentTime.toFixed(2) / 8) * 100 + '%' }"
                        ></div>
                      </div>

                      <!-- Play / Pause Button -->
                      <button class="audio-toggle test" @click="togglePlayPause">
                        <svg
                          v-if="!isPlaying"
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path d="M8 19V5L19 12L8 19Z" fill="#19B3B5" />
                        </svg>
                        <svg
                          v-else
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path d="M6 5H10V19H6V5Z" fill="#19B3B5" />
                          <path d="M14 5H18V19H14V5Z" fill="#19B3B5" />
                        </svg>
                      </button>

                      <!-- Audio Element with Events -->
                      <audio
                        ref="previewAudioRef"
                        :src="recordedAudioUrl"
                        @loadedmetadata="duration = $event.target.duration"
                        @timeupdate="currentTime = $event.target.currentTime"
                        @ended="onAudioEnded"
                        @pause="isPlaying = false"
                        @play="isPlaying = true"
                      ></audio>
                    </div>

                    <textarea
                      :disabled="isRecording"
                      ref="messageInput"
                      v-if="!recordedAudio"
                      v-model="newMessage"
                      class="flex-grow-1 message-textarea"
                      placeholder="Type a message"
                      @keydown="onKeydown"
                      @input="handleInput"
                    />
                  </div>

                  <!-- File Upload -->
                  <label>
                    <span v-if="!fileUploading" class="attach-icon"></span>
                     <span v-else class="loader-icon"></span>
                    <input type="file" @change="handleFile" hidden />
                  </label>

                  <!-- Mic Button -->
                  <div class="recorder">
                    <button
                      class="mic-button"
                      :disabled="!isRecording && newMessage.trim().length > 0"
                      @click="toggleRecording"
                      :aria-pressed="isRecording"
                      :aria-disabled="!isRecording && newMessage.trim().length > 0"
                      title="Start recording (disabled while typing)"
                    >
                      <span v-if="!isRecording" class="mic-icon"></span>
                      <span v-else class="stop-icon"></span>
                    </button>
                    <span v-if="isRecording" class="timer">{{ formattedTime }}</span>
                  </div>
                  <!-- Send Icon Button -->
                  <span
                    @click="sendMessage"
                    class="send-icon-wrapper ms-1"
                    :style="{ pointerEvents: (isSending || (isRecording || (!newMessage.trim() && !recordedAudio))) ? 'none' : 'auto', opacity: (isSending || (isRecording || (!newMessage.trim() && !recordedAudio))) ? 0.5 : 1 }"
                  >
                    <span v-if="!isSending" class="send-icon"></span>
                    <span v-else class="loader-icon"></span>
                  </span>
                </div>
              </div>
            </footer>

            <section>
              <div class="canned-messages-section">
                <!--  v-if="!isTransferToDoctoer" -->
                <div
                  class="canned-reponse-container"
                  v-if="!isTransferToDoctoer"
                  @click="showModalCanned"
                >
                  <span class="ai-image-icon"></span>
                  <span class="ai-response-text">Canned Messages</span>
                </div>
                <CannedMessageModal
                  :isModalVisibleCanned="isModalVisibleCanned"
                  :handleCancel="handleCancel"
                  @message-selected="handleMessageSelected"
                />
                <div
                  class="canned-reponse-container"
                  v-if="isTransferToDoctoer"
                  @click="handlePrescriptionClick"
                >
                  <span class="prescription-icon"></span>
                  <span class="ai-response-text">Prescription</span>
                </div>
                <div class="d-flex align-items-center gap-2">
                  <div class="transfer-container" @click="handleTransfer('agent')">
                    <span class="transfer-icon"></span>
                    <span class="transfer-text">Transfer to Agent</span>
                  </div>
                  <div class="transfer-container" @click="handleTransfer('doctor')">
                    <span class="doctor-icon"></span>
                    <span class="transfer-text">Transfer to Doctor</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <!-- chat screen bottom section end -->
        </section>
        <!-- Interaction VIEW End -->

        <!-- JOURNEY VIEW -->
        <section class="wrapeAllChat journey-timeline scrollable" v-if="inboxTab === 'Journey'">
          <div class="timeline">
            <div v-for="(item, index) in journeys" :key="index" class="timeline-item">
              <span class="timeline-dot"></span>
              <div class="timeline-content">
                <div class="item-section">
                  <h4 class="item-title">{{ item.title }}</h4>
                  <p class="item-date">Created on: {{ item.date }}</p>
                </div>
                <div class="button-section">
                  <button class="block-btn">Block Message</button>
                  <button class="block-btn">Block Responses</button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <!-- JOURNEY VIEW END -->
      </div>

      <!-- chat empty screen  -->
      <div class="no_intraction_found __home_chat" v-if="!chatStore.selectedChatMessages.length">
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
          >
            <path
              d="M52.1127 54.872L35.364 38.1227C34.0307 39.2236 32.4973 40.0851 30.764 40.7073C29.0307 41.3296 27.2376 41.6407 25.3847 41.6407C20.8269 41.6407 16.9696 40.0627 13.8127 36.9067C10.6558 33.7507 9.07733 29.8942 9.07733 25.3373C9.07733 20.7809 10.6553 16.9231 13.8113 13.764C16.9673 10.6053 20.8238 9.026 25.3807 9.026C29.9371 9.026 33.7949 10.6044 36.954 13.7613C40.1127 16.9182 41.692 20.7756 41.692 25.3333C41.692 27.2378 41.3724 29.0567 40.7333 30.79C40.0938 32.5233 39.2407 34.0309 38.174 35.3127L54.9227 52.0613L52.1127 54.872ZM25.3847 37.6413C28.8207 37.6413 31.7309 36.4489 34.1153 34.064C36.5002 31.6796 37.6927 28.7693 37.6927 25.3333C37.6927 21.8973 36.5002 18.9871 34.1153 16.6027C31.7309 14.2178 28.8207 13.0253 25.3847 13.0253C21.9487 13.0253 19.0384 14.2178 16.654 16.6027C14.2691 18.9871 13.0767 21.8973 13.0767 25.3333C13.0767 28.7693 14.2691 31.6796 16.654 34.064C19.0384 36.4489 21.9487 37.6413 25.3847 37.6413Z"
              fill="#0F345A"
              fill-opacity="0.2"
            />
          </svg>
        </span>
        <p>No Interactions to show at the moment</p>
      </div>
      <!-- chat empty screen end -->

      <!-- Image Preview Modal -->
      <div v-if="showModal" class="image-modal" @click.self="closeImageModal">
        <div class="modal-content">
          <img :src="modalImage" :alt="modalCaption || 'Image'" />
          <button class="download-btn" @click="downloadImage(modalImage)">
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
              <path
                d="M12 16v-8m0 8l-4-4m4 4l4-4M4 20h16"
                stroke="#fff"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Download
          </button>
          <button class="close-btn" @click="closeImageModal">&times;</button>
        </div>
      </div>
      <!-- Image Preview Modal End-->
    </main>

    <!-- components  -->
    <EndCallModal
      :isModalVisible="isEndCallModalVisible"
      :handleOk="handleCancelEndCallModal"
      :handleCancel="handleCancelEndCallModal"
      :markAsClosedFunc="markAsClosed"
      :whatsappUserId="whatsapp_user_id"
      :chatMessages="chatStore.selectedChatMessages"
      @clearChatMessages="chatStore.selectedChatMessages = []"
      :userName="chatMessages.find((msg) => msg.sender_type == 'user')?.name"
    />
    <RightSidebar
      :messages="aiResponseMessages"
      :askToAiMessage="messageToAskAI"
      :loading="isWaitingForAi"
      :whatsAppNumber="whatsappId"
      :whatsapp_user_id="whatsapp_user_id"
    />
  </div>
</template>

<script setup>
import { ref, nextTick, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import EmojiPicker from 'vue3-emoji-picker'
import 'vue3-emoji-picker/css'
import echo from '@/websocket/echo'
import typingEcho from '@/websocket/typingEcho' // ✅ Laravel Echo import // ✅ Laravel Echo import
import { messageSent, askToAI, markAsClosed, markAsRead } from '@/services/socketsApi'
import { getOnlineUsers } from '@/services/generalApis'
import ENDPOINTS from '@/services/endpoints'
import { useAiResponseStore, useTransferToDr, usePrescription } from '@/stores/aiResponse'
import { useChatStore } from '@/stores/chatStore'
import { storeToRefs } from 'pinia'
import Sidebar from '@/components/layouts/sidebar/Sidebar.vue'
import RightSidebar from '@/components/layouts/rightSidebar/RightSidebar.vue'
import { useToast } from 'vue-toast-notification'
import { debounce } from 'lodash-es'
import CannedMessageModal from '@/components/modals/cannedMessageModal.vue'
import Recording from '@/components/recording/recording.vue'
import EndCallModal from '@/components/modals/endCallModal.vue'
import DocMessage from '@/components/layouts/rightSidebar/DocMessage.vue'
import { useProfileStore } from '@/stores/userStore'
const chatStore = useChatStore()
const { selectedChatMessages } = storeToRefs(chatStore)
const isModalVisible = ref(false)
const isModalVisibleCanned = ref(false)
const isEndCallModalVisible = ref(false)
const recordedAudio = ref(null)
const isRecording = ref(false)
const isPlaying = ref(false)
const messageType = ref('text')
const newMessage = ref('')
const isRefreshing = ref(false)
const duration = ref(0)
const currentTime = ref(0)
const userProfileStore = useProfileStore()
const transfertodr = useTransferToDr()
const prescription = usePrescription()
let typingTimeout
let whatsappId
let whatsapp_user_id
const audioRef = ref(null)
const audioReady = ref(false)
const bubbleRefs = ref([])
const hoveredIndex = ref(null)
const replyDropdownIndex = ref(null)
const messageText = ref('')
const replyToMessage = ref(null)
const messageInput = ref(null)
const emojiPicker = ref(null)
const button = ref(null)
const inboxTab = ref('Interaction')
const isTransferToDoctoer = ref(true)
const isWaitingForAi = ref(false)
const timer = ref(0)
let intervalId = null
let mediaRecorder = null
let audioChunks = []
let chatMessages = ref([])
const messageToAskAI = ref([])
const aiResponseMessages = ref([])
let whatsappUserId = ref(null)
const messagesContainer = ref(null)
const isSending = ref(false)
const showModal = ref(false)
const modalImage = ref('')
const modalCaption = ref('')
const modalIndex = ref(0)
const isTyping = ref(false)
const showEmojiPicker = ref(false)
const aiReponse = useAiResponseStore()

// 1. Add aiLoadingIndex state
const aiLoadingIndex = ref(null)
// 1. Add fileUploadingId state
const fileUploading = ref(null)

const handleInput = () => {
  const socket = typingEcho.connector.socket

  const messages = chatMessages.value
  const lastMessage = messages.length ? messages[messages.length - 1] : null
  const recipientId = lastMessage?.whatsapp_message_id
  if (!socket?.connected) return
  socket.emit('agent-action', {
    to: recipientId,
    action: 'typing',
  })

  clearTimeout(typingTimeout)
  typingTimeout = setTimeout(() => {
    socket.emit('agent-action', {
      to: recipientId,
      action: 'stop-typing',
    })
  }, 3000)
}

// make sure `nextTick` is imported from 'vue' and `messageInput`, `newMessage`,
// `isSending`, `isRecording`, `recordedAudio`, `sendMessage` are defined
async function onKeydown(e) {
  // Ctrl/Cmd + Enter => insert newline at caret and keep textarea scrolled to caret
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault()
    const el = messageInput.value
    if (!el) return

    const start = el.selectionStart
    const end = el.selectionEnd

    // insert newline at caret
    newMessage.value =
      newMessage.value.slice(0, start) + '\n' + newMessage.value.slice(end)

    // wait for DOM update, restore caret, and ensure textarea scrolls to caret
    await nextTick()
    el.selectionStart = el.selectionEnd = start + 1
    el.focus()

    // scroll so caret is visible — scroll to bottom of content (works reliably)
    // if you want more precise caret-based scrolling, replace with a more advanced calc.
    el.scrollTop = el.scrollHeight
    return
  }

  // Enter => send message
  if (e.key === 'Enter') {
    e.preventDefault()
    if (!isSending.value && !isRecording.value && (newMessage.value.trim() || recordedAudio.value)) {
      sendMessage()
    }
  }
}


// return an array of URLs
function getImageUrls(msg) {
  if (Array.isArray(msg.files) && msg.files.length > 0) {
    return msg.files.map((f) => f.url)
  }
  return [msg.image]
}

function getVideoUrls(msg) {
  if (Array.isArray(msg.files) && msg.files.length) {
    return msg.files.filter((f) => /(mp4|webm|ogg)$/i.test(f.mime_type || f.url)).map((f) => f.url)
  }
  // fallback if you have a single field:
  return msg.video ? [msg.video] : []
}

function getAudioUrls(msg) {
  // If you already put audio URL in msg.audio, always include it first:
  const urls = []
  if (msg.audio) urls.push(msg.audio)

  // Then collect anything in msg.files that looks like audio:
  if (Array.isArray(msg.files)) {
    msg.files.forEach((f) => {
      if (/^audio\//i.test(f.mime_type) || /\.(mp3|wav|ogg|m4a|aac)$/i.test(f.url)) {
        urls.push(f.url)
      }
    })
  }
  return urls
}

function handleCancel() {
  isModalVisibleCanned.value = false
}
function showModalCanned() {
  isModalVisibleCanned.value = true
}
function handleCancelEndCallModal() {
  isEndCallModalVisible.value = false
}
function handleShowEndCallModal() {
  isEndCallModalVisible.value = true
}

const handleClickOutsideMsg = (event) => {
  const clickedInsideAny = bubbleRefs.value.some((el) => el && el.contains(event.target))

  if (!clickedInsideAny) {
    replyDropdownIndex.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutsideMsg)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutsideMsg)
})

const journeys = ref([
  { title: 'Main Menu', date: 'Mon-Jul 28, 2025 | 12:57 PM' },
  { title: 'Whatsapp Reply', date: 'Mon-Jul 28, 2025 | 12:57 PM' },
  { title: 'Task Router', date: 'Mon-Jul 28, 2025 | 12:57 PM' },
  { title: 'Instagram Reply', date: 'Mon-Jul 28, 2025 | 12:57 PM' },
])
const refreshChat = async () => {
  if (!whatsapp_user_id) return
  isRefreshing.value = true
  chatStore.isLoadingMore = true
  try {
    await chatStore.fetchSelectedChatMessages(whatsapp_user_id, 1, false)
    chatMessages.value = chatStore.selectedChatMessages
    scrollToBottom()
  } finally {
    chatStore.isLoadingMore = false
    isRefreshing.value = false
  }
}

const toggleReplyDropdown = (idx) => {
  replyDropdownIndex.value = replyDropdownIndex.value === idx ? null : idx
}

const replyTo = (msg) => {
  replyToMessage.value = msg
  replyDropdownIndex.value = null

  nextTick(() => {
    messageInput.value?.focus()
  })
}

function copyMsg(msg) {
  const textToCopy = msg.message || msg.text || ''
  if (!textToCopy) {
    console.warn('Nothing to copy')
    return
  }
  navigator.clipboard
    .writeText(textToCopy)
    .then(() => {
      // console.log('Copied to clipboard:', textToCopy)
      // optional: show toast or success message
    })
    .catch((err) => {
      // console.error('Failed to copy:', err)
    })
}

// scroll handler, debounced to fire at most once per 200 ms
const onScroll = debounce(async () => {
  const c = messagesContainer.value
  // You may need to define isLoadingMore, currentPage, lastPage, or adjust logic as needed
  if (
    !c ||
    chatStore.isLoadingMore ||
    chatStore.currentPage >= chatStore.lastPage ||
    c.scrollTop > 50
  ) {
    return
  }

  // remember old scrollHeight so we can restore scroll position
  const oldHeight = c.scrollHeight

  // fetch next page
  await chatStore.fetchSelectedChatMessages(
    /* wa_id= */ whatsapp_user_id,
    chatStore.currentPage + 1,
    /* append= */ true,
  )

  await nextTick()
  // reset scroll so agent doesn’t get thrown to the top
  c.scrollTop = c.scrollHeight - oldHeight
}, 200)

// keep scrolling to bottom on new messages
watch(
  () => chatStore.selectedChatMessages,
  () => {
    nextTick(() => {
      if (messagesContainer.value && chatStore.currentPage === 1) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
      }
    })
  },
  { deep: true },
)

watch(
  () => chatStore.selectedChatMessages,
  () => {
    nextTick(() => {
      if (messagesContainer.value) {
        if (chatStore.currentPage === 1) {
          messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
        }
      }
    })
  },
)

const handleTransfer = async (type) => {
  try {
    const response = await getOnlineUsers(ENDPOINTS.GET_ONLINE_USERS, { type })
    if (response) {
      transfertodr.openTransferDrWithData(response)
    }
  } catch (error) {
    // Example: toast.error('Transfer failed!')
    console.error('Transfer error:', error)
  }
}

const handlePrescriptionClick = () => {
  prescription.openPrescription()
}

watch(selectedChatMessages, (newVal) => {
  // Assign to chatMessages
  chatMessages.value = newVal

  // OR: If you only want the first wa_id
  if (newVal.length > 0) {
    const firstUserMsg = newVal.find((item) => item.sender_type === 'user')
    whatsappUserId.value = firstUserMsg?.whatsapp_user_id
    const firstWaId = newVal[0].wa_id
    const firstwhatsapp_user_id = newVal[0].whatsapp_user_id
    whatsappId = firstWaId
    whatsapp_user_id = firstwhatsapp_user_id
  }
})

function scrollToBottom() {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

watch(
  () => chatMessages.value,
  () => {
    scrollToBottom()
  },
  { deep: true, flush: 'post' },
)

async function sendMessage() {
  if (isSending.value) return
  isSending.value = true
  const toast = useToast()
  if (!newMessage.value.trim() && !recordedAudio.value) return
  messageType.value = recordedAudio.value ? 'audio' : 'text'
  const tempId = Date.now()
  const userMessage = {
    id: tempId,
    sender_type: 'agent',
    text: newMessage.value.trim() || null,
    audio: recordedAudio.value || null,
    time: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }),
    message_type: messageType.value,
    status: messageType.value === 'audio' ? 'uploading' : 'sent',
  }

  try {
    const formData = new FormData()
    if (userMessage.text) {
      formData.append('message', userMessage.text)
    }

    formData.append('message_type', messageType.value)
    formData.append('wa_id', whatsappId)
    // Append reply_to_message_id if replying
    if (replyToMessage.value?.whatsapp_message_id) {
      formData.append('reply_to_message_id', replyToMessage.value.whatsapp_message_id)
    }

    if (recordedAudio.value) {
      // always name it .mp3
      formData.append('file', recordedAudio.value, 'voice-message.mp3')
    }

    if (replyToMessage.value) {
      userMessage.replyTo = {
        text: replyToMessage.value.text || replyToMessage.value.body || '[Media]',
      }
    }
    scrollToBottom()
    const response = await messageSent(ENDPOINTS.SEND_MESSAGE, formData)
    if (response?.status === 200) {
      // chatMessages.value.push(userMessage)
      // const index = chatMessages.value.findIndex((m) => m.id === tempId)
      // if (index !== -1) {
      //   chatMessages.value[index] = {
      //     ...userMessage,
      //     status: 'sent',
      //     audio: response.data.audio_url || userMessage.audio,
      //   }
      // }
    } else {
      console.error('[Message Not Sent]', response)

      toast.error(response?.data?.message, { position: 'top-right' })
      const index = chatMessages.value.findIndex((m) => m.id === tempId)
      if (index !== -1 && messageType.value === 'audio') {
        chatMessages.value[index].status = 'failed'
      }
    }
  } catch (err) {
    console.error('[Send Message Error]', err)
    const index = chatMessages.value.findIndex((m) => m.id === tempId)
    if (index !== -1 && messageType.value === 'audio') {
      chatMessages.value[index].status = 'failed'
    }
  }
  newMessage.value = ''
  isSending.value = false
  recordedAudio.value = null
  replyToMessage.value = null
}

function openImageModal(msg, idx = 0) {
  const urls = getImageUrls(msg)
  modalIndex.value = idx
  modalImage.value = urls[idx]
  modalCaption.value = msg.caption || ''
  showModal.value = true
}

function closeImageModal() {
  showModal.value = false
  modalImage.value = ''
  modalCaption.value = ''
}

async function downloadImage(url) {
  try {
    const response = await fetch(url, { mode: 'cors' })
    if (!response.ok) throw new Error('Network response was not ok')
    const blob = await response.blob()
    const link = document.createElement('a')
    link.href = window.URL.createObjectURL(blob)
    const urlParts = url.split('/')
    let filename = urlParts[urlParts.length - 1].split('?')[0] || 'image.jpg'
    if (!filename.match(/\.(jpg|jpeg|png|gif|webp)$/i)) filename = 'image.jpg'
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setTimeout(() => URL.revokeObjectURL(link.href), 100)
  } catch (e) {
    alert('Failed to download image. Maybe the image host does not allow downloads.')
  }
}

const toggleEmojiPicker = () => {
  showEmojiPicker.value = !showEmojiPicker.value
}

const addEmoji = (emoji) => {
  newMessage.value += emoji.i
}

const handleFile = async (e) => {
  const file = e.target.files[0]
  if (!file) return

  if (!whatsappId) {
    console.error('WhatsApp ID is missing')
    return
  }

  fileUploading.value = true;
  e.target.value = ''

  const fileType = file.type.split('/')[0]
  const fileExtension = file.name.split('.').pop().toLowerCase()

  let type = 'document'
  if (fileType === 'image') {
    type = 'image'
  } else if (fileType === 'audio') {
    type = 'audio'
  } else if (['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'].includes(fileExtension)) {
    type = 'document'
  } else if (['mp4', 'mov', 'avi', 'mkv', 'webm', 'flv', 'wmv'].includes(fileExtension)) {
    type = 'video'
  }

  // Create preview URL
  const previewUrl = URL.createObjectURL(file)

  // Create temporary message
  const tempId = Date.now()
  const tempMessage = {
    id: tempId,
    sender: 'agent',
    status: 'uploading',
    [type === 'image'
      ? 'image'
      : type === 'audio'
        ? 'audio'
        : type === 'document'
          ? 'document'
          : 'video']: previewUrl,
    caption: file.name,
    message_type: type,
    time: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }),
  }

  // chatMessages.value.push(tempMessage)
  scrollToBottom()

  try {
    const formData = new FormData()
    const $toast = useToast()

    // For images, use 'message' key
    if (type === 'image') {
      formData.append('file', file)
    } else {
      formData.append('file', file)
    }

    formData.append('message_type', type)
    formData.append('wa_id', whatsappId)
    if (type !== 'image' && type !== 'video' && type !== 'audio' && type !== 'document') {
      formData.append('message', file.name)
      formData.append('caption', file.name)
    }

    const response = await messageSent(ENDPOINTS.SEND_MESSAGE, formData)

    if (response?.status === 200) {
      const index = chatMessages.value.findIndex((m) => m.id === tempId)
      if (index !== -1) {
        chatMessages.value[index] = {
          ...tempMessage,
          status: 'sent',
          [type === 'image'
            ? 'image'
            : type === 'audio'
              ? 'audio'
              : type === 'document'
                ? 'document'
                : 'video']: response.data.file_url || previewUrl,
        }
      }
    } else {
      const index = chatMessages.value.findIndex((m) => m.id === tempId)
      if (index !== -1) {
        chatMessages.value[index].status = 'failed'
      }

      // alert(response.data.error);
      $toast.error(response.data.error, {
        position: 'top-right',
        duration: 3000,
        // className: 'errorToast'
      })

      // alert(response.data.error);
    }
  } catch (err) {
    const index = chatMessages.value.findIndex((m) => m.id === tempId)
    if (index !== -1) {
      chatMessages.value[index].status = 'failed'
    }
    console.error('Upload error:', err)
  } finally {
    // ===== stop loader =====
    fileUploading.value = false
  }
}

const formattedTime = computed(() => {
  const minutes = String(Math.floor(timer.value / 60)).padStart(2, '0')
  const seconds = String(timer.value % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
})

const canStartRecording = computed(() => newMessage.value.trim().length === 0)

function toggleRecording() {
  if (!isRecording.value && !canStartRecording.value) {
    return
  }

  if (!isRecording.value) {
    startRecording()
  } else {
    stopRecording()
  }
}

let stream = null

async function startRecording() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true })

    // ask for MP3 if supported
    const mimeType = MediaRecorder.isTypeSupported('audio/mpeg') ? 'audio/mpeg' : undefined

    mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream)

    audioChunks = []
    mediaRecorder.ondataavailable = (e) => audioChunks.push(e.data)

    mediaRecorder.onstop = () => {
      // build a blob — tag as audio/mpeg so we can name it .mp3
      const blobType = mimeType || mediaRecorder.mimeType
      recordedAudio.value = new Blob(audioChunks, { type: blobType })
    }

    mediaRecorder.start()
    isRecording.value = true
    timer.value = 0
    intervalId = setInterval(() => timer.value++, 1000)
  } catch (err) {
    console.error('Microphone access denied or unsupported:', err)
  }
}

function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop()
  }
  if (stream) {
    stream.getTracks().forEach((track) => track.stop())
    stream = null
  }
  isRecording.value = false
  clearInterval(intervalId)
}

onBeforeUnmount(() => {
  // stop any active tracks
  if (window.localStream) {
    window.localStream.getTracks().forEach((t) => t.stop())
    window.localStream = null
  }
})

const previewAudioRef = ref(null)
const recordedAudioUrl = computed(() =>
  recordedAudio.value ? URL.createObjectURL(recordedAudio.value) : null,
)

function togglePlayPause() {
  const audio = previewAudioRef.value
  if (!audio) return
  if (isPlaying.value) {
    audio.pause()
    isPlaying.value = false
  } else {
    audio.currentTime = 0
    audio.play()
    isPlaying.value = true
    audio.ontimeupdate = () => {
      timer.value = Math.floor(audio.currentTime)
    }
    audio.onended = () => {
      isPlaying.value = false
      timer.value = Math.floor(audio.duration)
    }
  }
}

function onAudioEnded() {
  isPlaying.value = false
}

const clearRecording = () => {
  recordedAudio.value = null
  isPlaying.value = false
  duration.value = 0
  currentTime.value = 0
  if (previewAudioRef.value) {
    previewAudioRef.value.pause()
    previewAudioRef.value.currentTime = 0
  }
}

// Always play latest audio preview
watch(recordedAudioUrl, (url) => {
  if (previewAudioRef.value && url) {
    previewAudioRef.value.addEventListener('loadedmetadata', () => {
      duration.value = previewAudioRef.value.duration
    })

    previewAudioRef.value.addEventListener('timeupdate', () => {
      currentTime.value = previewAudioRef.value.currentTime
    })

    previewAudioRef.value.addEventListener('play', () => {
      isPlaying.value = true
    })

    previewAudioRef.value.addEventListener('pause', () => {
      isPlaying.value = false
    })
  }
})
const progressWidth = computed(() => {
  if (duration.value > 0) {
    return (currentTime.value / duration.value) * 100 + '%'
  }
  return '0%'
})

// Socket.io + Laravel Echo: Listen for incoming chat messages
onMounted(() => {
  console.log('📡 Attempting socket connection...')

  const waitForUserIdAndConnect = async () => {
    while (!userProfileStore?.userProfileData?.id || !whatsappUserId.value) {
      await new Promise((resolve) => setTimeout(resolve, 100))
    }

    const userId = userProfileStore.userProfileData.id

    echo.channel(`chat-${userId}-${whatsappUserId.value}`).listen('.message.sent', async (e) => {
      const payload = e.message
      if (!payload) return

      chatMessages.value.push({
        message_type: payload?.message_type,
        reply_to_id: payload?.reply_to_id,
        sender_type: payload?.sender_type,
        text: payload?.message,
        time: payload?.time,
        files: payload?.files,
        delivery_status: payload?.delivery_status,
        whatsapp_message_id: payload?.whatsapp_message_id,
      })
      scrollToBottom()

      if (payload.sender_type !== 'user') return

      const incomingId = String(payload.wa_id)
      const found = chatStore.selectedChatMessages.some((msg) => String(msg.wa_id) === incomingId)
      if (!found) return

      try {
        await markAsRead('/mark-as-read', { message_id: payload?.message_id })
      } catch (err) {
        console.error(`❌ Failed to mark as read`, err)
      }
    })

    echo.connector.socket.on('connect', () => {
      console.log('✅ Socket.IO connected!')
    })

    echo.connector.socket.on('connect_error', (err) => {
      console.error('❌ Socket.IO connection error:', err)
    })
  }

  waitForUserIdAndConnect()
})

onMounted(() => {
  console.log('📡 Attempting socket connection agent...')
  // Use public channel if backend uses channel() in Laravel
  typingEcho.channel(`agent-action`).listen('.message.sent', (e) => {
    const payload = e.message
  })

  typingEcho.connector.socket.on('connect', () => {
    console.log('✅ Socket.IO connected agent!')
  })

  typingEcho.connector.socket.on('connect_error', (err) => {
    console.error('❌ Socket.IO connection error agent:', err)
  })
})

// ——— UPDATED: message-status updater ———
onMounted(() => {
  console.log('📡 Attempting update socket connection...')

  const waitForUserIdAndConnect = async () => {
    // Wait until BOTH userId and whatsappUserId are available
    while (!userProfileStore?.userProfileData?.id || !whatsappUserId.value) {
      await new Promise((resolve) => setTimeout(resolve, 100)) // check every 100ms
    }

    const userId = userProfileStore.userProfileData.id
    echo
    .channel(`message_status-${userId}-${whatsappUserId.value}`)
    .listen('.message.update', (e) => {
      
        const { whatsapp_message_id, delivery_status } = e.message
        if (!whatsapp_message_id) return

        // find the existing message by its whatsapp_message_id
        const idx = chatMessages.value.findIndex(
          (m) => m.whatsapp_message_id == whatsapp_message_id,
        )

        if (idx !== -1) {
          chatMessages.value[idx].delivery_status = delivery_status
          scrollToBottom()
        }
      })

    echo.connector.socket.on('connect', () => {
      console.log('✅ Socket.IO connected!')
    })

    echo.connector.socket.on('connect_error', (err) => {
      console.error('❌ Socket.IO connection error:', err)
    })
  }

  waitForUserIdAndConnect()
})

const handleClickOutside = (e) => {
  if (
    showEmojiPicker.value &&
    !emojiPicker.value?.$el?.contains(e.target) &&
    !button.value?.contains(e.target)
  ) {
    showEmojiPicker.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

const openPanel = (msg, idx) => {

   aiLoadingIndex.value = idx
  // Clear previous data
  messageToAskAI.value = []
  aiResponseMessages.value = []

  // Push new message
  messageToAskAI.value.push(msg)

  // Call the AI function
  senMessageToAi(msg)
}

const senMessageToAi = async (msg) => {
  isWaitingForAi.value = true
  const formData = new FormData()

  try {
    let payloadType = msg?.message_type || 'text'

    if (msg?.files?.length) {
      const url = msg.files[0].url
      const ext = url.split('.').pop().toLowerCase()

      // Word extensions
      const wordExts = ['doc', 'docx', 'dot', 'dotx', 'docm', 'dotm', 'rtf']
      // Excel extensions
      const excelExts = ['xls', 'xlsx', 'xlsm', 'xlt', 'xltx', 'xltm', 'csv']

      if (ext === 'pdf') {
        payloadType = 'pdf'
      } else if (wordExts.includes(ext)) {
        payloadType = 'document'
      } else if (excelExts.includes(ext)) {
        payloadType = 'excel'
      } else {
        payloadType = msg?.message_type
      }
    }

    // then append
    formData.append('type', payloadType)

    // formData.append('type', msg?.message_type || 'text')
    formData.append('query', msg?.message ? msg.message : 'define this')
    if (msg?.files) {
      formData.append('url', msg?.files[0].url)
    }

    const response = await askToAI(ENDPOINTS.ASK_TO_AI, formData)
    if (response?.status == 200) {
      aiResponseMessages.value.push(response?.data?.data)
      aiReponse.openAiResponse()
    }
  } catch (error) {
    console.log(error, 'error')
  } finally {
    // always turn off typing indicator
    isWaitingForAi.value = false
     aiLoadingIndex.value = null
  }
}

function handleMessageSelected(message) {
  newMessage.value = message
  isModalVisibleCanned.value = false // Optional: close modal
}

function getOriginal(msg) {
  return chatMessages.value.find((m) => m.whatsapp_message_id === msg.reply_to_id) || {}
}
</script>

<style scoped>
.loader-icon {
  display: inline-block;
  width: 24px;
  height: 24px;
  border: 3px solid #19b3b5;
  border-radius: 50%;
  border-top: 3px solid #e1ebf4;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.no_intraction_found.__home_chat {
  text-align: center;
  margin-top: 40%;
}

audio::-internal-media-controls-download-button {
  display: none;
}

.detail {
  display: flex;
  align-items: center;
}

.detail h4 {
  margin: 0px;
}

audio::-webkit-media-controls-enclosure {
  overflow: hidden;
}

audio::-webkit-media-controls-panel {
  width: calc(100% + 30px);
}

.bubbl2 {
  background: #f0f0f0;
  border-radius: 10px;
  padding: 8px 12px;
  margin-bottom: 10px;
  max-width: 75%;
  word-wrap: break-word;
}

.reply-preview {
  border-left: 3px solid #00bfa5;
  padding-inline: 8px;
  margin-bottom: 6px;
  background: #e0f2f1;
  border-radius: 6px;
  font-size: 13px;
  color: #333;
}

.reply-label {
  font-weight: 600;
  font-size: 12px;
  color: #009688;
  padding-block: 2px;
}

.reply-icon {
  position: absolute;
  top: 5px;
  right: 5px;
  font-size: 16px;
  cursor: pointer;
}

.replying-box {
  position: relative;
  width: 100%;
  border-top-right-radius: 12px;
  border-top-left-radius: 12px;
  padding-left: 17px;
  padding-right: 12px;
  display: flex;
  justify-content: space-between;
  background-color: #fff;
  align-items: center;
  height: 50px;
  border-radius: 10px;
  border: 0.5px solid #3b5c79;
  background: #fff;
  margin-bottom: 20px;
  position: relative;
}

.replying-box:before {
  content: '';
  width: 10px;
  height: 100%;
  position: absolute;
  left: -1px;
  top: 0;
  border-radius: 10px 0 0 10px;
  background: #56d3c6;
}

.reply-meta {
  font-size: 12px;
  color: #666;
  margin-bottom: 4px;
  border-left: 2px solid #888;
  padding-left: 6px;
}

.reply-dropdown {
  position: absolute;
  top: 29px;
  right: 3px;
  border-radius: 8px;
  background: #3b5c79;
  z-index: 100;
  display: inline-flex;
  padding: 13px 24px 17px 10px;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  min-width: 106px;
}

.reply-dropdown div {
  display: flex;
  gap: 10px;
  cursor: pointer;
  align-items: start;
  color: #fff;
  font-family: 'Satoshi-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 19.2px;
}

.wrapeAllChat {
  width: 100%;
  height: calc(100vh - 85px);
  position: relative;
  overflow: hidden;
}

.pdfFile {
  width: 270px;
  border-radius: 10px;
  overflow: hidden;
}

.pdfFile img {
  width: 100%;
  height: 100%;
}

.emoji-picker {
  position: absolute;
  bottom: 125px;
  z-index: 1000;
}

.wrapeChat {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.messages.scrollable {
  height: 80% !important;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: 12px;
}

.recorded-audio-preview {
  display: flex;
  height: 100%;
  align-items: center;
  gap: 10px;
  background: #f0f0f0;
  padding: 6px 10px;
  border-radius: 8px;
  margin: 0 !important;
}

.recorded-audio-preview audio {
  height: 100%;
}

.waveformplay {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  /* background-image: url("data:image/svg+xml,%3Csvg%20width='174'%20height='10'%20viewBox='0%200%20174%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle%20cx='3'%20cy='5'%20r='3'%20fill='%2319B3B5'/%3E%3Crect%20x='8'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='12'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='16'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='20'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='24'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='28'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='32'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='36'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='40'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='44'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='48'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='52'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='56'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='60'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='64'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='68'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='72'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='76'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='80'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='84'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='88'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='92'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='96'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='100'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='104'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='108'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='112'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='116'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='120'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='124'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='128'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='132'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='136'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='140'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='144'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='148'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='152'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='156'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='160'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='164'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='168'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='172'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3C/svg%3E"); */
  background-repeat: no-repeat;
  background-position: center;
  background-size: auto 100%;
  pointer-events: none;
}

.clear-recording {
  width: 14px !important;
  height: 14px !important;
  background: transparent;
  border: none;
  font-size: 7px;
  cursor: pointer;
  color: #222 !important;
  background: #fff !important;
}

.chat-screen {
  display: flex;
  flex: 1;
  flex-direction: column;
  height: 100vh;
  background: #e3eaf5;
}

.recorder {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-btn {
  padding: 8px 16px;
  background-color: #25d366;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

.timer {
  font-family: monospace;
  color: #333;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.25rem;
  background: #fff;
  color: #0c1b32;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.dotIcon {
  display: inline-block;
  width: 24px;
  height: 24px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_67_380)'%3E%3Cpath d='M12 8C13.1 8 14 7.1 14 6C14 4.9 13.1 4 12 4C10.9 4 10 4.9 10 6C10 7.1 10.9 8 12 8ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10ZM12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18C14 16.9 13.1 16 12 16Z' fill='%2319B3B5'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_67_380'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  cursor: pointer;
}

.refreshIcon {
  display: inline-block;
  width: 24px;
  height: 24px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M4.24999 13.375C3.94444 12.8473 3.71527 12.3056 3.56249 11.75C3.40972 11.1945 3.33333 10.625 3.33333 10.0417C3.33333 8.1806 3.97916 6.59726 5.27083 5.29171C6.56249 3.98615 8.13888 3.33337 9.99999 3.33337H10.1458L8.81249 2.00004L9.97916 0.833374L13.3125 4.16671L9.97916 7.50004L8.81249 6.33337L10.1458 5.00004H9.99999C8.61111 5.00004 7.43055 5.48962 6.45833 6.46879C5.48611 7.44796 4.99999 8.63893 4.99999 10.0417C4.99999 10.4028 5.04166 10.757 5.12499 11.1042C5.20833 11.4514 5.33333 11.7917 5.49999 12.125L4.24999 13.375ZM10.0208 19.1667L6.68749 15.8334L10.0208 12.5L11.1875 13.6667L9.85416 15H9.99999C11.3889 15 12.5694 14.5105 13.5417 13.5313C14.5139 12.5521 15 11.3612 15 9.95837C15 9.59726 14.9583 9.2431 14.875 8.89587C14.7917 8.54865 14.6667 8.20837 14.5 7.87504L15.75 6.62504C16.0555 7.15282 16.2847 7.69449 16.4375 8.25004C16.5903 8.8056 16.6667 9.37504 16.6667 9.95837C16.6667 11.8195 16.0208 13.4028 14.7292 14.7084C13.4375 16.0139 11.8611 16.6667 9.99999 16.6667H9.85416L11.1875 18L10.0208 19.1667Z' fill='%2319B3B5'/%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  cursor: pointer;
  transition: transform 0.5s cubic-bezier(0.4, 2, 0.3, 1);
}

/* Add this class for rotation animation */
.refreshIcon.rotating {
  animation: rotateRefresh 0.8s linear;
}

@keyframes rotateRefresh {
  100% {
    transform: rotate(360deg);
  }
}

.closeIcon {
  display: inline-block;
  width: 24px;
  height: 24px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Crect width='24' height='24' rx='12' fill='%23DA4949'/%3E%3Cpath d='M8 17L7 16L11 12L7 8L8 7L12 11L16 7L17 8L13 12L17 16L16 17L12 13L8 17Z' fill='white' stroke='white'/%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  cursor: pointer;
}

.profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.whatsApp-icon-group {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 5px;
  background: linear-gradient(0deg, rgba(27, 167, 16, 0.15) 0%, rgba(27, 167, 16, 0.15) 100%), #fff;
}

.whatsApp-icon {
  display: inline-block;
  width: 16px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' fill='none'%3E%3Cg clip-path='url(%23clip0_171_3589)'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M8.14488 0C3.80735 0 0.290664 3.48948 0.290664 7.79437C0.290664 9.26672 0.702439 10.6438 1.41744 11.8188L0 16L4.3483 14.6184C5.47328 15.2353 6.76782 15.5878 8.14488 15.5878C12.4833 15.5878 16 12.0984 16 7.79348C16 3.48859 12.4833 0 8.14488 0ZM8.14488 14.282C6.81716 14.282 5.58004 13.8867 4.54746 13.2093L2.03465 14.0078L2.85102 11.5981C2.06784 10.5281 1.60583 9.2142 1.60583 7.79348C1.60673 4.21587 4.53939 1.305 8.14488 1.305C11.7504 1.305 14.6839 4.21587 14.6839 7.79348C14.6839 11.3711 11.7504 14.282 8.14488 14.282ZM11.8275 9.56493C11.6302 9.45811 10.6631 8.94002 10.4819 8.86703C10.3006 8.79404 10.1679 8.75576 10.027 8.94982C9.88618 9.14387 9.48427 9.57739 9.36316 9.70557C9.24116 9.83376 9.12363 9.84622 8.92627 9.73851C8.7298 9.63169 8.09195 9.39757 7.35094 8.69167C6.77499 8.14243 6.39731 7.47569 6.28786 7.27273C6.17841 7.06888 6.28786 6.96562 6.39103 6.87037C6.48433 6.78402 6.60006 6.64515 6.70502 6.53299C6.80908 6.42083 6.84586 6.33893 6.91763 6.20897C6.9894 6.079 6.9607 5.9615 6.91405 5.86002C6.8674 5.75854 6.50317 4.7651 6.35156 4.36008C6.19994 3.95594 6.03039 4.01558 5.91287 4.01113C5.79624 4.00757 5.66257 3.98531 5.5289 3.98086C5.39523 3.97552 5.17634 4.01736 4.98525 4.20964C4.79417 4.40191 4.2577 4.86391 4.22091 5.84311C4.18413 6.82141 4.86684 7.79437 4.96193 7.93057C5.05702 8.06676 6.26543 10.1889 8.27317 11.0613C10.2818 11.9337 10.2917 11.6675 10.6604 11.6479C11.0291 11.6284 11.8643 11.2109 12.0491 10.7524C12.2339 10.294 12.2483 9.89607 12.2016 9.81151C12.155 9.72694 12.0231 9.67175 11.8266 9.56493H11.8275Z' fill='%231BA710'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_171_3589'%3E%3Crect width='16' height='16' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
}

.ai-image-icon {
  display: inline-block;
  width: 17px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='17' height='16' viewBox='0 0 17 16' fill='none'%3E%3Cg clip-path='url(%23clip0_67_323)'%3E%3Cpath d='M10 11V10H10.5V6.5H10V5.5H12V6.5H11.5V10H12V11H10Z' fill='white' stroke='white' stroke-width='0.5'/%3E%3Cpath d='M8.25026 11H9.25026L7.50001 5.5H6.00001L4.25171 11H5.25111L5.55201 10H7.94106L8.25026 11ZM5.85291 9L6.66711 6.29445L6.79506 6.29325L7.63186 9.00005L5.85291 9Z' fill='white' stroke='white' stroke-width='0.5'/%3E%3Cpath d='M16.5 2H14.5V0H13.5V2H11.5V3H13.5V5H14.5V3H16.5V2Z' fill='white' stroke='white' stroke-width='0.5'/%3E%3Cpath d='M16.5 6H15.5V7H16.5V6Z' fill='white' stroke='white' stroke-width='0.5'/%3E%3Cpath d='M10.5 0H9.5V1H10.5V0Z' fill='white' stroke='white' stroke-width='0.5'/%3E%3Cpath d='M16.5 16H0.5V0H7.5V1H1.5V15H15.5V9H16.5V16Z' fill='white' stroke='white' stroke-width='0.5'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_67_323'%3E%3Crect width='16' height='16' fill='white' transform='translate(0.5)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
}

.prescription-icon {
  display: inline-block;
  width: 17px;
  height: 18px;
  background: url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2217%22%20height%3D%2218%22%20viewBox%3D%220%200%2017%2018%22%20fill%3D%22none%22%3E%3Cpath%20d%3D%22M11.75%207.75C10.8715%207.75025%2010.0088%207.98373%209.25%208.42656V4.625C9.25%203.46468%208.78906%202.35188%207.96859%201.53141C7.14812%200.710936%206.03532%200.25%204.875%200.25C3.71468%200.25%202.60188%200.710936%201.78141%201.53141C0.960936%202.35188%200.5%203.46468%200.5%204.625V13.375C0.499875%2014.2666%200.772203%2015.1369%201.2805%2015.8695C1.78881%2016.602%202.50881%2017.1617%203.34406%2017.4736C4.17932%2017.7855%205.08995%2017.8347%205.95396%2017.6147C6.81798%2017.3946%207.59413%2016.9158%208.17844%2016.2424C8.7548%2016.8318%209.46801%2017.2695%2010.2545%2017.5165C11.0411%2017.7635%2011.8765%2017.8121%2012.6863%2017.658C13.4962%2017.5039%2014.2553%2017.1519%2014.8962%2016.6333C15.537%2016.1147%2016.0396%2015.4456%2016.3592%2014.6857C16.6788%2013.9257%2016.8055%2013.0986%2016.7279%2012.2778C16.6503%2011.4571%2016.371%2010.6683%2015.9147%209.98169C15.4584%209.29509%2014.8393%208.73202%2014.1127%208.34264C13.3861%207.95326%2012.5744%207.74967%2011.75%207.75ZM11.75%209C12.6354%209.00147%2013.4918%209.31593%2014.1677%209.88779C14.8436%2010.4597%2015.2956%2011.2521%2015.4438%2012.125H8.05625C8.20438%2011.2521%208.65637%2010.4597%209.33231%209.88779C10.0082%209.31593%2010.8646%209.00147%2011.75%209ZM1.75%204.625C1.75%203.7962%202.07924%203.00134%202.66529%202.41529C3.25134%201.82924%204.0462%201.5%204.875%201.5C5.7038%201.5%206.49866%201.82924%207.08471%202.41529C7.67076%203.00134%208%203.7962%208%204.625V8.375H1.75V4.625ZM4.875%2016.5C4.0465%2016.499%203.25221%2016.1695%202.66637%2015.5836C2.08053%2014.9978%201.75098%2014.2035%201.75%2013.375V9.625H7.85313C7.22574%2010.4024%206.847%2011.3506%206.76627%2012.3463C6.68554%2013.342%206.90655%2014.3389%207.4005%2015.2072C7.1118%2015.6071%206.73235%2015.9328%206.29332%2016.1575C5.85429%2016.3822%205.36821%2016.4996%204.875%2016.5ZM11.75%2016.5C10.8646%2016.4985%2010.0082%2016.1841%209.33231%2015.6122C8.65637%2015.0403%208.20438%2014.2479%208.05625%2013.375H15.4438C15.2956%2014.2479%2014.8436%2015.0403%2014.1677%2015.6122C13.4918%2016.1841%2012.6354%2016.4985%2011.75%2016.5Z%22%20fill%3D%22white%22/%3E%3C/svg%3E')
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
}

.emoji-icon {
  display: inline-block;
  width: 34px;
  height: 34px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 25' fill='none'%3E%3Cg clip-path='url(%23clip0_227_852)'%3E%3Cpath d='M11.99 2.5C6.47 2.5 2 6.98 2 12.5C2 18.02 6.47 22.5 11.99 22.5C17.52 22.5 22 18.02 22 12.5C22 6.98 17.52 2.5 11.99 2.5ZM12 20.5C7.58 20.5 4 16.92 4 12.5C4 8.08 7.58 4.5 12 4.5C16.42 4.5 20 8.08 20 12.5C20 16.92 16.42 20.5 12 20.5ZM15.5 11.5C16.33 11.5 17 10.83 17 10C17 9.17 16.33 8.5 15.5 8.5C14.67 8.5 14 9.17 14 10C14 10.83 14.67 11.5 15.5 11.5ZM8.5 11.5C9.33 11.5 10 10.83 10 10C10 9.17 9.33 8.5 8.5 8.5C7.67 8.5 7 9.17 7 10C7 10.83 7.67 11.5 8.5 11.5ZM12 18C14.33 18 16.31 16.54 17.11 14.5H6.89C7.69 16.54 9.67 18 12 18Z' fill='%2397A9BD'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_227_852'%3E%3Crect width='24' height='24' fill='white' transform='translate(0 0.5)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
  cursor: pointer;
}

.attach-icon {
  display: inline-block;
  width: 24px;
  height: 24px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 25 25' fill='none'%3E%3Cg clip-path='url(%23clip0_227_857)'%3E%3Cpath d='M11.9281 5.49307L20.0598 13.6248C21.6225 15.1875 21.6225 17.7189 20.0598 19.2817C18.4971 20.8444 15.9657 20.8444 14.403 19.2817L5.56414 10.4428C4.58833 9.46701 4.58833 7.88309 5.56414 6.90728C6.53994 5.93147 8.12386 5.93147 9.09967 6.90728L16.5243 14.3319C16.9132 14.7208 16.9132 15.3572 16.5243 15.7461C16.1354 16.135 15.499 16.135 15.1101 15.7461L8.39256 9.0286L7.3319 10.0893L14.0494 16.8068C15.0252 17.7826 16.6091 17.7826 17.585 16.8068C18.5608 15.831 18.5608 14.2471 17.585 13.2712L10.1603 5.84662C8.59762 4.28392 6.06618 4.28392 4.50348 5.84662C2.94077 7.40933 2.94077 9.94077 4.50348 11.5035L13.3423 20.3423C15.4919 22.4919 18.9709 22.4919 21.1205 20.3423C23.2701 18.1927 23.2701 14.7137 21.1205 12.5641L12.9888 4.43241L11.9281 5.49307Z' fill='%230F345A' fill-opacity='0.5'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_227_857'%3E%3Crect width='24' height='24' fill='white' transform='translate(0.675049 0.675049)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
  cursor: pointer;
}

.camera-icon {
  display: inline-block;
  width: 24px;
  height: 24px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='25' height='25' viewBox='0 0 25 25' fill='none'%3E%3Cg clip-path='url(%23clip0_227_860)'%3E%3Cpath d='M12.875 16.075C14.6424 16.075 16.075 14.6424 16.075 12.875C16.075 11.1077 14.6424 9.67505 12.875 9.67505C11.1077 9.67505 9.67505 11.1077 9.67505 12.875C9.67505 14.6424 11.1077 16.075 12.875 16.075ZM19.0206 12.1188C19.0206 15.325 16.306 17.5694 13.3563 17.5694C10.4065 17.5694 7.69187 15.325 7.69187 12.1188H5.875C5.875 15.7632 8.782 18.7771 12.2875 19.3007V22.8062H14.425V19.3007C17.9305 18.7878 20.8375 15.7739 20.8375 12.1188H19.0206Z' fill='%230F345A' fill-opacity='0.5'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_227_860'%3E%3Crect width='24' height='24' fill='white' transform='translate(0.675049 0.675049)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
  cursor: pointer;
}

.mic-icon {
  display: inline-block;
  width: 27px;
  height: 27px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='27' height='27' viewBox='0 0 27 27' fill='none'%3E%3Cg clip-path='url(%23clip0_227_864)'%3E%3Cpath d='M13.3563 15.325C15.1304 15.325 16.5518 13.8929 16.5518 12.1188L16.5625 5.70625C16.5625 3.93213 15.1304 2.5 13.3563 2.5C11.5821 2.5 10.15 3.93213 10.15 5.70625V12.1188C10.15 13.8929 11.5821 15.325 13.3563 15.325ZM19.0206 12.1188C19.0206 15.325 16.306 17.5694 13.3563 17.5694C10.4065 17.5694 7.69187 15.325 7.69187 12.1188H5.875C5.875 15.7632 8.782 18.7771 12.2875 19.3007V22.8062H14.425V19.3007C17.9305 18.7878 20.8375 15.7739 20.8375 12.1188H19.0206Z' fill='%230F345A' fill-opacity='0.5'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_227_864'%3E%3Crect width='25.65' height='25.65' fill='white' transform='translate(0.675049 0.675049)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
  cursor: pointer;
}

.stop-icon {
  display: inline-block;
  width: 27px;
  height: 27px;
  background: url("data:image/svg+xml,%3Csvg width='27' height='27' viewBox='0 0 27 27' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='13.5' cy='13.5' r='13.5' fill='%23DA4949'/%3E%3Crect x='8' y='8' width='11' height='11' rx='2' fill='white'/%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
  cursor: pointer;
}

.send-icon {
  display: inline-block;
  width: 27px;
  height: 27px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 17 17' fill='none'%3E%3Cg clip-path='url(%23clip0_227_869)'%3E%3Cpath d='M1.61822 14.7L16.078 8.50005L1.61822 2.30005L1.61133 7.12227L11.9447 8.50005L1.61133 9.87783L1.61822 14.7Z' fill='white'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_227_869'%3E%3Crect width='16.5333' height='16.5333' fill='white' transform='translate(0.233398 0.233398)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
  cursor: pointer;
}

.transfer-icon {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M11.6667 16.6666V14.9999H13.8334L11.1875 12.3541L12.375 11.1666L15 13.7916V11.6666H16.6667V16.6666H11.6667ZM4.50004 16.6666L3.33337 15.4999L13.8334 4.99992H11.6667V3.33325H16.6667V8.33325H15V6.16659L4.50004 16.6666ZM7.64587 8.81242L3.33337 4.49992L4.50004 3.33325L8.81254 7.64575L7.64587 8.81242Z' fill='%230F345A'/%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
  cursor: pointer;
}

.doctor-icon {
  display: inline-block;
  width: 20px;
  height: 20px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none'%3E%3Cpath d='M15 17.5001L13.8333 16.3334L15.1458 15.0001H11.6666V13.3334H15.1458L13.8333 12.0001L15 10.8334L18.3333 14.1667L15 17.5001ZM11.25 18.3334C9.74996 18.3334 8.47218 17.8056 7.41663 16.7501C6.36107 15.6945 5.83329 14.4167 5.83329 12.9167V12.4376C4.63885 12.2431 3.64579 11.6841 2.85413 10.7605C2.06246 9.83689 1.66663 8.75008 1.66663 7.50008V2.50008H4.16663V1.66675H5.83329V5.00008H4.16663V4.16675H3.33329V7.50008C3.33329 8.41675 3.65968 9.20147 4.31246 9.85425C4.96524 10.507 5.74996 10.8334 6.66663 10.8334C7.58329 10.8334 8.36801 10.507 9.02079 9.85425C9.67357 9.20147 9.99996 8.41675 9.99996 7.50008V4.16675H9.16663V5.00008H7.49996V1.66675H9.16663V2.50008H11.6666V7.50008C11.6666 8.75008 11.2708 9.83689 10.4791 10.7605C9.68746 11.6841 8.6944 12.2431 7.49996 12.4376V12.9167C7.49996 13.9584 7.86454 14.8438 8.59371 15.573C9.32288 16.3022 10.2083 16.6667 11.25 16.6667V18.3334Z' fill='%230F345A'/%3E%3C/svg%3E")
    no-repeat center center;
  background-size: contain;
  vertical-align: middle;
  cursor: pointer;
}

.send-icon-wrapper {
  display: flex;
  width: 31px;
  height: 31px;
  padding: 5.89px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-radius: 22.088px;
  background: #19b3b5;
}

.profile-name {
  color: #0c1b32;
  font-family: 'Satoshi-Regular';
  font-size: 18px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
}

.typing-text {
  color: #18a2a5;
  font-family: 'Satoshi-Light';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.loader-container {
  display: flex;
  justify-content: center;
  padding: 10px;
}

.loader {
  width: 20px;
  height: 20px;
  border: 3px solid #ccc;
  border-top-color: #0f345a;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.messages.scrollable {
  height: 100vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.status {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tabs-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 25px 8px 10px;
  background: #f5f7f9;
  height: 36px;
  color: #0c1b32;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.header-tabs {
  display: flex;
  height: 36px;
  gap: 26px;
}

.header-tabs button {
  flex: 1;
  text-align: center;
  padding: 0.5rem 0;
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 500;
  position: relative;
  transition:
    background 0.15s,
    color 0.15s;
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 300;
  line-height: 19.2px;
}

.header-tabs button.active {
  color: #19b3b5;
  font-family: 'Satoshi-Bold';
  font-weight: 700;
}

.header-tabs button.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: -10px;
  right: 0;
  height: 2px;
  width: 104px;
  background: #19b3b5;
}

.boxBottom {
  bottom: -3px;
  background: #e3eaf5;
}

.messages {
  flex: 1;
  padding: 1.5rem 1rem;
  overflow-y: auto;
  background: url('/chat-bg.png') repeat;
  background-size: cover;
  display: flex;
  flex-direction: column;
  height: 88vh;
  padding-bottom: 115px;
}

.message {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.2rem;
  max-width: 70%;
}

.message.user {
  align-self: flex-start;
}

.message.agent {
  align-self: flex-end;
  text-align: right;
}

.bubble {
  display: inline-block;
  padding: 8px;
  border-radius: 0.9rem;
  font-size: 1rem;
  line-height: 1.4;
  box-shadow: 0 1px 1.5px rgba(0, 0, 0, 0.05);
  word-break: break-word;
  position: relative;
}

.user .bubble {
  background: #fff;
  color: #222;
  border-bottom-left-radius: 0.2rem;
}

.agent .bubble {
  background: #ebfef7;
  color: #222;
  border-bottom-right-radius: 0.2rem;
}

.image-message img {
  max-width: 250px;
  border-radius: 0.6rem;
  margin-bottom: 0.3rem;
  display: block;
}

.caption {
  color: #000;
  font-family: 'Satoshi-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.time-container {
  color: #9da3a7;
  text-align: right;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.ai-response-container {
  display: flex;
  justify-content: end;
  align-items: end;
  margin-top: 10px;
}

.text-reponse-container {
  display: flex;
  width: 129px;
  height: 28px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 82.873px;
  background:
    linear-gradient(270deg, rgba(24, 162, 165, 0.5) 0%, rgba(155, 249, 218, 0.5) 100%), #19b3b5;
  cursor: pointer;
}

.ai-response-text {
  color: #fff;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
}

.text-message {
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: #000;
  font-family: 'Satoshi-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.chat-input {
  display: flex;
  align-items: center;
  padding: 0.7rem 1rem;
  border-top: 1px solid #e2e8f0;
}

.chat-input-bar {
  width: 100%;
  background: #fff;
  border-radius: 36px;
  padding: 11px 12px !important;
  /* height: 55px ;
  display: flex; */
  width: 100%;
  align-items: center;
}

.chat-input input {
  flex: 1;
  border: none;
  font-size: 1rem;
  outline: none;
  transition: box-shadow 0.2s;
  width: 100%;
}

.chat-input input:focus {
  box-shadow: none;
}

.chat-input button {
  background: #fff;
  border: none;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
  /* box-shadow: 0 1px 2px rgba(0, 0, 0, 0.07); */
}

.reply-meta-box strong {
  color: #18a2a5;
  font-family: 'Satoshi-Medium';
  font-size: 12px;
  font-style: normal;
  line-height: normal;
}

.reply-text {
  color: #0f345a;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  padding-block: 2px;
}

.chat-input svg {
  display: block;
}

.canned-messages-section {
  height: 50px;
  flex-shrink: 0;
  padding: 9px 20px;
  background: rgba(255, 255, 255, 0.5);
  box-shadow: 0px 3px 15px 0px rgba(0, 40, 85, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.canned-reponse-container {
  display: flex;
  width: 181px;
  height: 32px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 82.873px;
  background:
    linear-gradient(270deg, rgba(24, 162, 165, 0.5) 0%, rgba(155, 249, 218, 0.5) 100%), #19b3b5;
  cursor: pointer;
}

.transfer-container {
  display: flex;
  width: 150px;
  height: 32px;
  justify-content: center;
  align-items: center;
  gap: 5px;
  border-radius: 82.873px;
  cursor: pointer;
  border: 1px solid #0f345a;
}

.transfer-text {
  color: #0f345a;
  font-family: 'Satoshi-Medium';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
}

.image-modal {
  position: fixed;
  z-index: 1000;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.2s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.modal-content {
  position: relative;
  background: transparent;
  padding: 1.5rem;
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 90vw;
  max-height: 90vh;
}

.modal-content img {
  max-width: 80vw;
  max-height: 70vh;
  border-radius: 0.7rem;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.25);
  margin-bottom: 1rem;
}

.modal-caption {
  color: #fff;
  font-size: 1.1rem;
  margin-bottom: 1.2rem;
  text-align: center;
}

.download-btn {
  background: #25d366;
  color: #fff;
  border: none;
  border-radius: 2rem;
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  margin-bottom: 0.7rem;
  transition: background 0.2s;
}

.download-btn:hover {
  background: #20ba5a;
}

.close-btn {
  position: absolute;
  top: 0.7rem;
  right: 1.2rem;
  background: transparent;
  border: none;
  color: #fff;
  font-size: 2.2rem;
  cursor: pointer;
  line-height: 1;
}

.journey-timeline {
  padding: 16px;
  overflow-y: auto;
}

.timeline {
  position: relative;
  margin-left: 20px;
  padding-left: 20px;
  border-left: 2px dashed #ccc;
}

.timeline-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24px;
  position: relative;
}

.timeline-dot {
  position: absolute;
  left: -27px;
  top: 25px;
  width: 12px;
  height: 12px;
  background:
    linear-gradient(270deg, rgba(24, 162, 165, 0.5) 0%, rgba(155, 249, 218, 0.5) 100%), #19b3b5;
  border-radius: 50%;
}

.timeline-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  width: 100%;
}

.item-section {
  display: flex;
  flex-direction: column;
}

.item-title {
  color: #000;
  font-family: 'Satoshi-Medium';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  margin: 0;
  margin-bottom: 2px !important;
}

.item-date {
  margin: 0;
  color: #000;
  font-family: 'Satoshi-Light';
  font-size: 12px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
}

.image-gallery {
  display: flex;
  gap: 0.5em;
  flex-wrap: wrap;
}

.thumb {
  cursor: pointer;
  max-width: 260px;
  height: auto;
  border-radius: 4px;
  margin-bottom: 10px;
  transition: transform 0.2s;
}

.document-gallery {
  display: flex;
  gap: 0.75em;
  flex-wrap: wrap;
  align-items: flex-start;
}

.doc-thumb {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
}

.file-link a {
  display: inline-block;
  padding: 0.25em 0.5em;
  background: #f0f0f0;
  border-radius: 4px;
  text-decoration: none;
  font-size: 0.85rem;
}

.button-section {
  display: flex;
  gap: 20px;
}

.block-btn {
  display: flex;
  padding: 4px 10px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 10px;
  border: 1px solid #da4949;
  color: #000;
  font-family: 'Satoshi-Medium';
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  background: none;
}

.double-tick-icon {
  display: inline-block;
  width: 18px;
  height: 18px;
  background-repeat: no-repeat;
  background-size: contain;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18' fill='none'%3E%3Cpath d='M5.02498 13.5L0.787476 9.26251L1.85623 8.21251L5.04373 11.4L6.09373 12.45L5.02498 13.5Z' fill='%239DA3A7'/%3E%3Cpath d='M9.26248 13.5L5.02498 9.26251L6.07498 8.19376L9.26248 11.3813L16.1625 4.48126L17.2125 5.55001L9.26248 13.5Z' fill='%239DA3A7'/%3E%3Cpath d='M9.26248 9.26251L8.19373 8.21251L11.9062 4.50001L12.975 5.55001L9.26248 9.26251Z' fill='%239DA3A7'/%3E%3C/svg%3E");
}

.done-all-icon {
  display: inline-block;
  width: 18px;
  height: 18px;
  background-repeat: no-repeat;
  background-size: contain;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18' fill='none'%3E%3Cpath d='M5.02498 13.5L0.787476 9.26251L1.85623 8.21251L5.04373 11.4L6.09373 12.45L5.02498 13.5Z' fill='%2319B3B5'/%3E%3Cpath d='M9.26248 13.5L5.02498 9.26251L6.07498 8.19376L9.26248 11.3813L16.1625 4.48126L17.2125 5.55001L9.26248 13.5Z' fill='%2319B3B5'/%3E%3Cpath d='M9.26248 9.26251L8.19373 8.21251L11.9062 4.50001L12.975 5.55001L9.26248 9.26251Z' fill='%2319B3B5'/%3E%3C/svg%3E");
}

.downloadIcon {
  display: inline-block;
  width: 30px;
  height: 30px;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none'><path d='M15 19.7356L9.66344 14.3991L10.9809 13.0434L14.0625 16.125V5.625H15.9375V16.125L19.0191 13.0434L20.3366 14.3991L15 19.7356ZM7.88469 24.375C7.25323 24.375 6.71875 24.1562 6.28125 23.7188C5.84375 23.2812 5.625 22.7468 5.625 22.1153V18.7259H7.5V22.1153C7.5 22.2116 7.5401 22.2997 7.62031 22.3797C7.70031 22.4599 7.78844 22.5 7.88469 22.5H22.1153C22.2116 22.5 22.2997 22.4599 22.3797 22.3797C22.4599 22.2997 22.5 22.2116 22.5 22.1153V18.7259H24.375V22.1153C24.375 22.7468 24.1562 23.2812 23.7188 23.7188C23.2812 24.1562 22.7468 24.375 22.1153 24.375H7.88469Z' fill='%2319B3B5'/></svg>");
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}

.icon-wrappaer {
  display: flex;
  justify-content: flex-end;
  margin-block: 10px;
}

.icon-parent {
  border: 1px solid #0f345a;
  border-radius: 50%;
  width: 35px;
  height: 35px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

.typing-indicator {
  display: flex;
  justify-content: flex-start;
  padding: 8px 16px;
  display: flex;
  width: 40px;
  padding: 8px;
  justify-content: space-between;
  align-items: flex-start;
  border-radius: 0 4px 4px 4px;
  background: #fff;
}

.typing-indicator .bubble-animate {
  display: inline-flex;
  gap: 4px;
}

.typing-indicator .bubble-animate span {
  width: 5px;
  height: 5px;
  background: #18a2a5;
  border-radius: 50%;
  opacity: 0.3;
  animation: typing-dot 1s infinite ease-in-out;
}

.typing-indicator .bubble-animate span:nth-child(1) {
  animation-delay: 0s;
}

.typing-indicator .bubble-animate span:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-indicator .bubble-animate span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing-dot {
  0%,
  80%,
  100% {
    opacity: 0.3;
    transform: translateY(0);
  }

  40% {
    opacity: 1;
    transform: translateY(-4px);
  }
}

.record-preview {
  width: 300px;
}

.audio-trash {
  background: none;
  border: none;
  cursor: pointer;
}

.audio-time {
  color: #0f345a;
  font-family: 'Satoshi-Medium';
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  margin-inline: 10px;
}

.waveformplay {
  position: relative;
  flex: 1;
  height: 15px;
  cursor: pointer;
  background-repeat: no-repeat;
  background-position: left center;
  overflow: hidden;
  background-size: auto 100%;
}

.waveform {
  position: relative;
  flex: 1;
  height: 15px;
  cursor: pointer;
  background-repeat: no-repeat;
  background-position: left center;
  background-size: auto 100%;
  background-image: url("data:image/svg+xml,%3Csvg%20width='174'%20height='10'%20viewBox='0%200%20174%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle%20cx='3'%20cy='5'%20r='3'%20fill='%2319B3B5'/%3E%3Crect%20x='8'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='12'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='16'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='20'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='24'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='28'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='32'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='36'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='40'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='44'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='48'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='52'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='56'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='60'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='64'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='68'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='72'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='76'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='80'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='84'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='88'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='92'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='96'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='100'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='104'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='108'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='112'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='116'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='120'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='124'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='128'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='132'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='136'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='140'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='144'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='148'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='152'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='156'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='160'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='164'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='168'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='172'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3C/svg%3E");
}

.progressplay {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  background-repeat: no-repeat;
  background-position: center;
  background-size: auto 100%;
  pointer-events: none;
}

.progressWave {
  position: relative;
  height: 15px;
  top: 0;
  left: 0;
  bottom: 0;
 background-image: url('data:image/svg+xml,%0A%3Csvg width="174" height="10" viewBox="0 0 174 10" fill="none" xmlns="http://www.w3.org/2000/svg"%3E%3Ccircle cx="3" cy="5" r="3" /%3E%3Crect x="8" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="12" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="16" y="2" width="2" height="6" fill="%2397A9BD"/%3E%3Crect x="20" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="24" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="28" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="32" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="36" y="2" width="2" height="6" fill="%2397A9BD"/%3E%3Crect x="40" width="2" height="10" fill="%2397A9BD"/%3E%3Crect x="44" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="48" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="52" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="56" width="2" height="10" fill="%2397A9BD"/%3E%3Crect x="60" y="2" width="2" height="6" fill="%2397A9BD"/%3E%3Crect x="64" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="68" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="72" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="76" y="2" width="2" height="6" fill="%2397A9BD"/%3E%3Crect x="80" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="84" width="2" height="10" fill="%2397A9BD"/%3E%3Crect x="88" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="92" y="2" width="2" height="6" fill="%2397A9BD"/%3E%3Crect x="96" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="100" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="104" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="108" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="112" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="116" width="2" height="10" fill="%2397A9BD"/%3E%3Crect x="120" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="124" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="128" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="132" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="136" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="140" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="144" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="148" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="152" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="156" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="160" y="3" width="2" height="4" fill="%2397A9BD"/%3E%3Crect x="164" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3Crect x="168" y="1" width="2" height="8" fill="%2397A9BD"/%3E%3Crect x="172" y="4" width="2" height="2" fill="%2397A9BD"/%3E%3C/svg%3E');
  background-position: center;
  background-size: auto 100%;
  pointer-events: none;
  background-repeat: repeat;
}

.audio-waveform span {
  display: block;
  width: 2px;
  margin: 0 1px;
  background: #90caf9;
  animation: wave 1s infinite ease-in-out;
}

.audio-waveform span:nth-child(odd) {
  animation-delay: 0.2s;
}

@keyframes wave {
  0%,
  100% {
    height: 6px;
  }

  50% {
    height: 18px;
  }
}

.audio-toggle {
  background: none;
  border: none;
  cursor: pointer;
}

.btn-send-recorded {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
}

.message-textarea {
  height: 40px;
  overflow-y: auto;
  resize: none;
  padding: 8px 10px 8px 0px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  font-size: 14px;
  line-height: 1.4;
  width: 100%;
  box-sizing: border-box;
  flex: 1;
  border: none;
  font-size: 1rem;
  outline: none;
  transition: box-shadow 0.2s;
  /* color: rgba(117, 142, 169, 0.6);  */
  font-family: 'Satoshi-Medium';
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

.message-textarea:disabled {
  background: none;
  cursor: not-allowed;
}

.mic-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.main-content {
  display: flex;
}

.single-line-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  width: 520px;
}
</style>
