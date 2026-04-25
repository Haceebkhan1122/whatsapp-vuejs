<template>
  <aside class="left-sidebar">
    <!-- <div class="search">
      <div class="search-header">
        <span class="link-icon"></span>
        <h4>Quick Links</h4>
      </div>
      <div class="input-icon-wrapper">
        <span class="search-icon">
          <span class="search-icon-svg"></span>
        </span>
        <input type="text" placeholder="Search here" v-model="searchText" />
      </div>
    </div>

    <section class="quick-links">
      <ul>
        <li v-for="(link, idx) in quickLinks" :key="idx">
          <span>{{ link }}</span>
          <span class="arrowIcon"></span>
        </li>
      </ul>
    </section>

    <section class="view-all">
      <span>View All</span>
    </section> -->

    <section class="inbox">
      <div class="header-tabs">
        <button :class="{ active: inboxTab === 'My Inbox' }" @click="inboxTab = 'My Inbox'">
          My Inbox
          <span class="badge">{{ chatStore?.allChatMessages?.my_chat?.length }}</span>
        </button>
        <button :class="{ active: inboxTab === 'Team Inbox' }" @click="inboxTab = 'Team Inbox'">
          Team Inbox
        </button>
      </div>
      <!-- IF messages exist -->
      <div v-if="inboxTab === 'My Inbox'" class="inbox-content">
          <div v-if="chatStore?.allChatMessages?.my_chat?.length > 0">
          <!-- <div class="radio-group"> -->
          <!-- <label :class="{ selected: viewMode === 'Group' }">
              <input type="radio" value="Group" v-model="viewMode" />
              Group
            </label> -->
          <!-- <label :class="{ selected: viewMode === 'List' }">
              <input type="radio" value="List" v-model="viewMode" />
              List
            </label> -->
          <!-- </div> -->

          <div class="whatsApp-group">
            <div class="whatsApp-container">
              <span class="whatsApp-icon-group">
                <span class="whatsApp-icon"></span>
              </span>
              <span class="whatsapp-text">WhatsApp</span>
            </div>
            <span class="status">ACTIVE:{{ chatStore?.allChatMessages?.my_chat?.length }}</span>
            <span class="count">{{ chatStore?.allChatMessages?.my_chat?.length }}</span>
          </div>
          <ul>
            <li :class="['user-container', { selected: selectedWaId === msg?.id && userSelected }]"
              v-for="(msg, i) in chatStore.allChatMessages?.my_chat" :key="i" @click="handleSelectChat(msg)">
              <div class="d-flex align-items-center gap-2">
                <div class="d-flex flex-column gap-2">
                  <span class="name-text">{{ msg?.name }} 
                    <span
                        class="count__newmsg"
                        v-if="msg.new_message_count > 0 && selectedWaId !== msg.id"
                      >
                        {{ msg.new_message_count }}
                      </span>
                  </span>
                  <span :class="[
                    'ongoing',
                    selectedWaId === msg?.id ? 'in' : 'unassigned'
                  ]">
                    {{ selectedWaId === msg?.id ? 'IN' : 'IN QUeue' }}
                  </span>

                </div>
              </div>
              <div class="timer-container">
                <span class="clock-icon"></span>
                <span class="timer">{{ formatDuration(timers[msg.id]) }}</span>
              </div>
            </li>
          </ul>
        </div>
          <div class="no_intraction_found" v-if="!chatStore.allChatMessages?.my_chat?.length">
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
            <path
              d="M52.1127 54.872L35.364 38.1227C34.0307 39.2236 32.4973 40.0851 30.764 40.7073C29.0307 41.3296 27.2376 41.6407 25.3847 41.6407C20.8269 41.6407 16.9696 40.0627 13.8127 36.9067C10.6558 33.7507 9.07733 29.8942 9.07733 25.3373C9.07733 20.7809 10.6553 16.9231 13.8113 13.764C16.9673 10.6053 20.8238 9.026 25.3807 9.026C29.9371 9.026 33.7949 10.6044 36.954 13.7613C40.1127 16.9182 41.692 20.7756 41.692 25.3333C41.692 27.2378 41.3724 29.0567 40.7333 30.79C40.0938 32.5233 39.2407 34.0309 38.174 35.3127L54.9227 52.0613L52.1127 54.872ZM25.3847 37.6413C28.8207 37.6413 31.7309 36.4489 34.1153 34.064C36.5002 31.6796 37.6927 28.7693 37.6927 25.3333C37.6927 21.8973 36.5002 18.9871 34.1153 16.6027C31.7309 14.2178 28.8207 13.0253 25.3847 13.0253C21.9487 13.0253 19.0384 14.2178 16.654 16.6027C14.2691 18.9871 13.0767 21.8973 13.0767 25.3333C13.0767 28.7693 14.2691 31.6796 16.654 34.064C19.0384 36.4489 21.9487 37.6413 25.3847 37.6413Z"
              fill="#0F345A" fill-opacity="0.2" />
          </svg>
        </span>
        <p>No Interactions to show at the moment</p>
      </div>
      </div>

      <!-- ELSE fallback message -->
    

      <div v-if="inboxTab === 'Team Inbox'" class="inbox-content">
          <div v-if="chatStore.allChatMessages?.team_chat?.length > 0">
          <div class="whatsApp-group">
            <div class="whatsApp-container">
              <span class="whatsApp-icon-group">
                <span class="whatsApp-icon"></span>
              </span>
              <span class="whatsapp-text">WhatsApp</span>
            </div>
            <span class="status">ACTIVE:{{ chatStore.allChatMessages?.team_chat?.length }}</span>
            <span class="count"></span>
          </div>
          <ul>
            <li :class="['user-container', { selected: selectedWaId === msg.id }]"
              v-for="(msg, i) in uniqueTeamChatMessages" :key="i">
              <div class="d-flex align-items-center gap-2">
                <div class="d-flex flex-column gap-2">
                  <span class="name-text">{{ msg?.name }} 
                      <span
                      class="count"
                      v-if="msg.new_message_count && selectedWaId !== msg.id"
                    >
                      {{ msg.new_message_count }} 
                    </span>
                  </span>
                  <span class="ongoing unassigned">Unassigned</span>
                </div>
              </div>
              <button class="button-container" @click="assignChatToMe(msg)">
                Assign to me
              </button>
            </li>
          </ul>
        </div>
         <div class="no_intraction_found" v-if="!chatStore.allChatMessages?.team_chat?.length">
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
            <path
              d="M52.1127 54.872L35.364 38.1227C34.0307 39.2236 32.4973 40.0851 30.764 40.7073C29.0307 41.3296 27.2376 41.6407 25.3847 41.6407C20.8269 41.6407 16.9696 40.0627 13.8127 36.9067C10.6558 33.7507 9.07733 29.8942 9.07733 25.3373C9.07733 20.7809 10.6553 16.9231 13.8113 13.764C16.9673 10.6053 20.8238 9.026 25.3807 9.026C29.9371 9.026 33.7949 10.6044 36.954 13.7613C40.1127 16.9182 41.692 20.7756 41.692 25.3333C41.692 27.2378 41.3724 29.0567 40.7333 30.79C40.0938 32.5233 39.2407 34.0309 38.174 35.3127L54.9227 52.0613L52.1127 54.872ZM25.3847 37.6413C28.8207 37.6413 31.7309 36.4489 34.1153 34.064C36.5002 31.6796 37.6927 28.7693 37.6927 25.3333C37.6927 21.8973 36.5002 18.9871 34.1153 16.6027C31.7309 14.2178 28.8207 13.0253 25.3847 13.0253C21.9487 13.0253 19.0384 14.2178 16.654 16.6027C14.2691 18.9871 13.0767 21.8973 13.0767 25.3333C13.0767 28.7693 14.2691 31.6796 16.654 34.064C19.0384 36.4489 21.9487 37.6413 25.3847 37.6413Z"
              fill="#0F345A" fill-opacity="0.2" />
          </svg>
        </span>
        <p>No Interactions to show at the moment</p>
      </div>
      </div>
    </section>
  </aside>
</template>

<script setup>
import { ref, onMounted, watch, computed, onBeforeUnmount, reactive} from 'vue'
import { useChatStore } from '@/stores/chatStore';
import API from '@/services/httpService';
import ENDPOINTS from '@/services/endpoints';
import { nextTick } from 'vue';
import echo from '@/websocket/echo' // ✅ Laravel Echo import
import { useProfileStore } from '@/stores/userStore'

const userProfileStore = useProfileStore();
const chatStore = useChatStore();

onMounted(() => {
   userProfileStore.fetchUserProfile()
  chatStore.fetchAllMessages();
});

const id = ref(null)
const messagesContainer = ref(null)
const selectedWaId = ref(null)
const userSelected = ref(false)

const handleSelectChat = async (msg) => {
  userSelected.value = true
  selectedWaId.value = msg.id
  id.value = msg.id
  msg.new_message_count = 0 
  await chatStore.fetchSelectedChatMessages(id.value, 1)

  // Scroll to bottom after DOM update
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

const assignChatToMe = async (msg) => {
  // Wait until msg.id is available
  while (!msg?.id && !msg?.whatsapp_user_id) {
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  try {
    const response = await API.post(ENDPOINTS.CHAT_ASSIGN, {
      whatsapp_user_id: msg?.id ? msg?.id : msg?.whatsapp_user_id,
    });
    if (response.status == 200) {
      await chatStore.fetchAllMessages();
      userSelected.value = false
      selectedWaId.value = null
    }
  } catch (error) {
    console.error('[Assign Chat Error]', error);
  }
};

const quickLinks = [
  'Doctor Appointments & Consultations',
  'Prescription & Medication',
  'Ambulance & Immediate Health Concerns',

]

const inboxTab = ref('My Inbox')
const viewMode = ref('Group')
const activeItem = ref('WhatsApp')
const searchText = ref('')
const inboxMessages = ref([])
const unAssignChats = ref([])


onMounted(() => {
  const connectedChannels = new Set(); // 🆕 track connected channels

  const connectSockets = async () => {
    // Wait until userProfileStore.userProfileData.id is available
    while (!userProfileStore?.userProfileData?.id) {
      await new Promise(resolve => setTimeout(resolve, 100)); // check every 100ms
    }

    const userId = userProfileStore.userProfileData.id;

    (chatStore?.allChatMessages?.my_chat || []).forEach(chatItem => {
      if (!chatItem?.id) return; // Skip if no id in item

      const channelName = `chat-${userId}-${chatItem.id}`;

      // 🆕 Prevent duplicate connections
      if (connectedChannels.has(channelName)) return;
      connectedChannels.add(channelName);

      // console.log(`📡 Connecting to channel: ${channelName}`);

      echo.channel(channelName).listen('.message.sent', (e) => {
        const payload = e.message;
        if (!payload || !payload.message) return;
            userSelected.value = false

        if (e && e.message && e.message.sender_type === 'user') {
          inboxMessages.value.push(payload);

          // 1. Find index in chatStore.chatMessages where whatsapp_user_id matches
          const index = chatStore?.allChatMessages?.my_chat.findIndex(
            (item) => item?.id == payload.whatsapp_user_id
          );

          // 2. If found, replace the object at that index
          if (index !== -1) {
            const existing = chatStore.allChatMessages.my_chat[index];
            chatStore.allChatMessages.my_chat[index] = {
              ...existing,
              ...payload,
              new_message_count: (existing.new_message_count || 0) + 1, // keep this last
            };
          }
        }
      });
    });
  };

  // Initial call after mount
  connectSockets();

  // Watch for updates in my_chat and reconnect
  watch(
    () => chatStore?.allChatMessages?.my_chat,
    () => {
      connectSockets();
    },
    { deep: true }
  );
});


onMounted(() => {
  echo.channel(`chat`).listen('.message.sent', (e) => {
    const payload = e.message;
    if (!payload || !payload.message) return;

    if (e && e.message && e.message.sender_type == 'user') {
      inboxMessages.value.push(payload);

      // ✅ Ensure team_chat exists and is an array
      if (!Array.isArray(chatStore?.allChatMessages?.team_chat)) {
        chatStore.allChatMessages.team_chat = [];
      }

      // If team_chat has no length, just add the payload
      if (chatStore.allChatMessages.team_chat.length === 0) {
        chatStore.allChatMessages.team_chat.push({
          ...payload,
          new_message_count: 1
        });
        return; // Exit since we already added it
      }

      // 1. Find index in chatStore.chatMessages where whatsapp_user_id matches
      const index = chatStore.allChatMessages.team_chat.findIndex(
        (item) => item?.id === payload.whatsapp_user_id
      );

      // 2. If found, replace the object at that index
      if (index !== -1) {
        const existing = chatStore.allChatMessages.team_chat[index];

        chatStore.allChatMessages.team_chat[index] = {
          ...existing,
          ...payload,
          new_message_count: (existing.new_message_count || 0) + 1,
        };
      } else {
        // ✅ If not found, push as a new conversation
        chatStore.allChatMessages.team_chat.push({
          ...payload,
          new_message_count: 1
        });
      }
    }
  });
});

// Only show unique users in Team Inbox, using phone number (or whatsapp_user_id or id as fallback) for uniqueness
const uniqueTeamChatMessages = computed(() => {
  const map = new Map()
  // Iterate in reverse to keep the latest message for each phone number
  const arr = (chatStore.allChatMessages?.team_chat || [])
  for (let i = arr.length - 1; i >= 0; i--) {
    const msg = arr[i]
    // Use msg.phone or msg.whatsapp_user_id or another unique phone field
    const phone = msg.phone || msg.whatsapp_user_id || msg.id
    if (!map.has(phone)) {
      map.set(phone, msg)
    }
  }
  // Return in original order (latest at top if that's your UI)
  return Array.from(map.values()).reverse()
})

function parseDuration(durationStr) {
  if (!durationStr) return 0
  const [h, m, s] = durationStr.split(':').map(Number)
  return h * 3600 + m * 60 + s
}

function formatDuration(totalSeconds) {
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
  const s = String(totalSeconds % 60).padStart(2, '0')
  return `${h}:${m}:${s}`
}


const timers = reactive({})  // { msgId: seconds }

// Har 1s update
let interval = null
onMounted(() => {
  interval = setInterval(() => {
    for (const key in timers) {
      timers[key]++
    }
  }, 1000)
})
onBeforeUnmount(() => clearInterval(interval))

watch(
  () => chatStore.allChatMessages?.my_chat,
  (newChats) => {
    if (!Array.isArray(newChats)) return
    newChats.forEach(msg => {
      if (!timers[msg.id]) {
        timers[msg.id] = parseDuration(msg.open_duration)
      }
    })
  },
  { deep: true, immediate: true }
)

</script>

<style scoped>
.no_intraction_found {
  text-align: center;
  margin-top: 20%;
}

.left-sidebar {
  display: flex;
  flex-direction: column;
  /* padding: 1.5rem 0;  */
  border-right: 1px solid #e2e8f0;
  background: #fff;
  width: 358px;
  height: 100vh;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.03);
  /* overflow-y: auto; */
}

.left-sidebar::-webkit-scrollbar {
  display: none;
}

.search {
  margin-inline: 20px;
}

.search-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.link-icon {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M9.96147 16.75H13.75V15.25H9.96147V16.75ZM9.96147 12.75H16.75V11.25H9.96147V12.75ZM7.24997 8.75H16.75V7.25H7.24997V8.75ZM6.92297 21.5C5.67697 21.5 4.61547 21.0632 3.73847 20.1895C2.86147 19.3157 2.42297 18.2557 2.42297 17.0095C2.42297 16.0788 2.67364 15.2481 3.17497 14.5173C3.67631 13.7866 4.32697 13.2487 5.12697 12.9038H2.49997V11.404H7.76922V16.673H6.26922V14.075C5.58839 14.2212 5.02714 14.5667 4.58547 15.1115C4.14381 15.6563 3.92297 16.2858 3.92297 17C3.92297 17.8372 4.21631 18.5465 4.80297 19.128C5.38947 19.7093 6.09614 20 6.92297 20V21.5ZM9.96147 20.5V19H18.6922C18.7692 19 18.8397 18.9679 18.9037 18.9038C18.9679 18.8398 19 18.7692 19 18.6923V5.30775C19 5.23075 18.9679 5.16025 18.9037 5.09625C18.8397 5.03208 18.7692 5 18.6922 5H5.30772C5.23072 5 5.16022 5.03208 5.09622 5.09625C5.03206 5.16025 4.99997 5.23075 4.99997 5.30775V9.2115H3.49997V5.30775C3.49997 4.80258 3.67497 4.375 4.02497 4.025C4.37497 3.675 4.80256 3.5 5.30772 3.5H18.6922C19.1974 3.5 19.625 3.675 19.975 4.025C20.325 4.375 20.5 4.80258 20.5 5.30775V18.6923C20.5 19.1974 20.325 19.625 19.975 19.975C19.625 20.325 19.1974 20.5 18.6922 20.5H9.96147Z' fill='%230F345A'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  display: inline-block;
  width: 24px;
  height: 24px;
}

.search-icon-svg {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='16' viewBox='0 0 15 16' fill='none'%3E%3Cpath d='M14.7583 14.0726L11.925 11.2476C12.8392 10.0829 13.3352 8.64477 13.3333 7.16423C13.3333 5.84569 12.9423 4.55675 12.2098 3.46043C11.4773 2.3641 10.4361 1.50962 9.21789 1.00503C7.99972 0.500447 6.65927 0.368425 5.36607 0.62566C4.07286 0.882895 2.88497 1.51783 1.95262 2.45018C1.02027 3.38253 0.385336 4.57042 0.128101 5.86363C-0.129134 7.15683 0.00288854 8.49728 0.507473 9.71545C1.01206 10.9336 1.86654 11.9748 2.96287 12.7074C4.0592 13.4399 5.34813 13.8309 6.66667 13.8309C8.14722 13.8327 9.58538 13.3367 10.75 12.4226L13.575 15.2559C13.6525 15.334 13.7446 15.396 13.8462 15.4383C13.9477 15.4806 14.0567 15.5024 14.1667 15.5024C14.2767 15.5024 14.3856 15.4806 14.4872 15.4383C14.5887 15.396 14.6809 15.334 14.7583 15.2559C14.8364 15.1784 14.8984 15.0863 14.9407 14.9847C14.9831 14.8832 15.0048 14.7742 15.0048 14.6642C15.0048 14.5542 14.9831 14.4453 14.9407 14.3437C14.8984 14.2422 14.8364 14.15 14.7583 14.0726ZM1.66667 7.16423C1.66667 6.17532 1.95991 5.20862 2.50932 4.38638C3.05873 3.56413 3.83962 2.92327 4.75325 2.54483C5.66688 2.16639 6.67222 2.06738 7.64212 2.2603C8.61203 2.45323 9.50294 2.92943 10.2022 3.62869C10.9015 4.32796 11.3777 5.21887 11.5706 6.18878C11.7635 7.15868 11.6645 8.16401 11.2861 9.07765C10.9076 9.99128 10.2668 10.7722 9.44452 11.3216C8.62228 11.871 7.65558 12.1642 6.66667 12.1642C5.34059 12.1642 4.06882 11.6374 3.13114 10.6998C2.19345 9.76208 1.66667 8.49031 1.66667 7.16423Z' fill='%230F345A'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;
  display: inline-block;
  width: 15px;
  height: 16px;
}

.arrowIcon {
  display: inline-block;
  width: 24px;
  height: 24px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M9.3748 18L8.2998 16.925L13.2498 11.975L8.2998 7.02495L9.3748 5.94995L15.3998 11.975L9.3748 18Z' fill='%230F345A'/%3E%3C/svg%3E") no-repeat center center;
  background-size: contain;
}

.search h4 {
  color: #0F345A;
  font-family: "Satoshi-Bold";
  font-size: 16px;
  font-weight: 700;
  margin: 0;
}

.input-icon-wrapper {
  display: flex;
  align-items: center;
  position: relative;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 55%;
  transform: translateY(-50%);
}

.search input {
  width: 100%;
  height: 40px;
  padding: 10px 15px 10px 38px;
  border-radius: 40px;
  border: 1px solid #E1EBF4;
  background: #F5F7F9;
  outline: none;
  color: #758EA9;
  font-family: "Satoshi-Regular";
  font-size: 14px;
  font-weight: 400;
  line-height: 19.2px;
}

.quick-links ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.quick-links li {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  padding: 15px 20px;
  cursor: pointer;
  border-bottom: 0.5px solid #cbd5e0;
  color: #0F345A;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 19.2px;
}

.view-all {
  text-align: center;
  margin-block: 15px;

  span {
    color: #19B3B5;
    text-align: center;
    font-family: 'Satoshi-Bold';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 19.2px;
  }
}

.header-tabs {
  display: flex;
  border-block: 1px solid #e2e8f0;
  height: 60px;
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
  transition: background 0.15s, color 0.15s;
  color: #758EA9;
  font-family: 'Satoshi-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 300;
  line-height: 19.2px;
}

.header-tabs button.active {
  color: #19B3B5;
  background: #EBFEF7;
  font-family: 'Satoshi-Bold';
  font-weight: 700;
}

.header-tabs button.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: #19B3B5;
}

.badge {
  display: inline-flex;
  padding: 0px 8px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 20px;
  background: #19B3B5;
  color: #FFF;
  font-family: 'Satoshi-Bold';
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 19.2px;
  margin-left: 7.14px;
}

.radio-group {
  display: flex;
  gap: 47px;
  padding: 15px 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e2e8f0;
}

.radio-group label.selected {
  font-family: 'Satoshi-Medium';
  font-weight: 500;
}

.radio-group label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: #0F345A;
  font-family: 'Satoshi-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 300;
  line-height: 19.2px;
}

.radio-group input[type="radio"] {
  accent-color: #0F345A;
  width: 1rem;
  height: 1rem;
  cursor: pointer;
}

.whatsApp-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
}

.whatsApp-container {
  display: flex;
  align-items: center;
  gap: 11px;
}

.whatsApp-icon-group {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 5px;
  background: linear-gradient(0deg, rgba(27, 167, 16, 0.15) 0%, rgba(27, 167, 16, 0.15) 100%), #FFF;
}

.whatsApp-icon {
  display: inline-block;
  width: 16px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' fill='none'%3E%3Cg clip-path='url(%23clip0_171_3589)'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M8.14488 0C3.80735 0 0.290664 3.48948 0.290664 7.79437C0.290664 9.26672 0.702439 10.6438 1.41744 11.8188L0 16L4.3483 14.6184C5.47328 15.2353 6.76782 15.5878 8.14488 15.5878C12.4833 15.5878 16 12.0984 16 7.79348C16 3.48859 12.4833 0 8.14488 0ZM8.14488 14.282C6.81716 14.282 5.58004 13.8867 4.54746 13.2093L2.03465 14.0078L2.85102 11.5981C2.06784 10.5281 1.60583 9.2142 1.60583 7.79348C1.60673 4.21587 4.53939 1.305 8.14488 1.305C11.7504 1.305 14.6839 4.21587 14.6839 7.79348C14.6839 11.3711 11.7504 14.282 8.14488 14.282ZM11.8275 9.56493C11.6302 9.45811 10.6631 8.94002 10.4819 8.86703C10.3006 8.79404 10.1679 8.75576 10.027 8.94982C9.88618 9.14387 9.48427 9.57739 9.36316 9.70557C9.24116 9.83376 9.12363 9.84622 8.92627 9.73851C8.7298 9.63169 8.09195 9.39757 7.35094 8.69167C6.77499 8.14243 6.39731 7.47569 6.28786 7.27273C6.17841 7.06888 6.28786 6.96562 6.39103 6.87037C6.48433 6.78402 6.60006 6.64515 6.70502 6.53299C6.80908 6.42083 6.84586 6.33893 6.91763 6.20897C6.9894 6.079 6.9607 5.9615 6.91405 5.86002C6.8674 5.75854 6.50317 4.7651 6.35156 4.36008C6.19994 3.95594 6.03039 4.01558 5.91287 4.01113C5.79624 4.00757 5.66257 3.98531 5.5289 3.98086C5.39523 3.97552 5.17634 4.01736 4.98525 4.20964C4.79417 4.40191 4.2577 4.86391 4.22091 5.84311C4.18413 6.82141 4.86684 7.79437 4.96193 7.93057C5.05702 8.06676 6.26543 10.1889 8.27317 11.0613C10.2818 11.9337 10.2917 11.6675 10.6604 11.6479C11.0291 11.6284 11.8643 11.2109 12.0491 10.7524C12.2339 10.294 12.2483 9.89607 12.2016 9.81151C12.155 9.72694 12.0231 9.67175 11.8266 9.56493H11.8275Z' fill='%231BA710'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_171_3589'%3E%3Crect width='16' height='16' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E") no-repeat center center;
  background-size: contain;
  vertical-align: middle;
}

.clock-icon {
  display: inline-block;
  width: 17px;
  height: 16px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='17' height='16' viewBox='0 0 17 16' fill='none'%3E%3Cpath d='M10.6997 11.1333L11.633 10.1999L9.16634 7.73325V4.66658H7.83301V8.26658L10.6997 11.1333ZM8.49967 14.6666C7.57745 14.6666 6.71079 14.4916 5.89967 14.1416C5.08856 13.7916 4.38301 13.3166 3.78301 12.7166C3.18301 12.1166 2.70801 11.411 2.35801 10.5999C2.00801 9.78881 1.83301 8.92214 1.83301 7.99992C1.83301 7.0777 2.00801 6.21103 2.35801 5.39992C2.70801 4.58881 3.18301 3.88325 3.78301 3.28325C4.38301 2.68325 5.08856 2.20825 5.89967 1.85825C6.71079 1.50825 7.57745 1.33325 8.49967 1.33325C9.4219 1.33325 10.2886 1.50825 11.0997 1.85825C11.9108 2.20825 12.6163 2.68325 13.2163 3.28325C13.8163 3.88325 14.2913 4.58881 14.6413 5.39992C14.9913 6.21103 15.1663 7.0777 15.1663 7.99992C15.1663 8.92214 14.9913 9.78881 14.6413 10.5999C14.2913 11.411 13.8163 12.1166 13.2163 12.7166C12.6163 13.3166 11.9108 13.7916 11.0997 14.1416C10.2886 14.4916 9.4219 14.6666 8.49967 14.6666ZM8.49967 13.3333C9.97745 13.3333 11.2358 12.8138 12.2747 11.7749C13.3136 10.736 13.833 9.4777 13.833 7.99992C13.833 6.52214 13.3136 5.26381 12.2747 4.22492C11.2358 3.18603 9.97745 2.66659 8.49967 2.66659C7.0219 2.66659 5.76356 3.18603 4.72467 4.22492C3.68579 5.26381 3.16634 6.52214 3.16634 7.99992C3.16634 9.4777 3.68579 10.736 4.72467 11.7749C5.76356 12.8138 7.0219 13.3333 8.49967 13.3333Z' fill='%230F345A'/%3E%3C/svg%3E") no-repeat center center;
  background-size: contain;
  vertical-align: middle;
}

.whatsapp-text {
  color: #0F345A;
  font-family: 'Satoshi-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 300;
  line-height: 19.2px;
}

.user-container {
  cursor: pointer;
  width: 100%;
  height: 80px;
  flex-shrink: 0;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
}

.user-container.selected {
  background: #F5F7F9;
  border-left: 2px solid #19B3B5
}

.ongoing {
  border-radius: 20px;
  display: inline-block;
  height: 18px;
  padding: 2px 8px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  color: #FFF;
  font-family: 'Satoshi-Medium';
  font-size: 9px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  text-transform: uppercase;
  width: auto;
  text-align: center;
  max-width: 30ch;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.in {
  border: 1px solid #19B3B5;
  background: #19B3B5;
}

.unassigned {
  border: 1px solid rgba(254, 144, 116, 0.50);
  background: rgba(254, 144, 116, 0.50);
}

.name-text {
  color: #0F345A;
  font-family: 'Satoshi-Regular';
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 19.2px;
    position: relative;
}
span.name-text span.count {
    position: absolute;
    top: 0;
    right: -32px;
}

.timer-container {
  display: flex;
  align-items: center;
  gap: 5px;
  display: flex;
  width: 83px;
  height: 30px;
  padding: 6px 7px;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 15px;
  border: 1px solid #0F345A;
  background: #FFF;
}

.button-container {
  display: flex;
  width: 120px;
  height: 30px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 90px;
  background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
  border: none;
  color: #FFF;
  font-family: 'Satoshi-Bold';
  font-size: 11px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  text-transform: uppercase;
}

.inbox ul {
  list-style: none;
  padding: 0;
  margin: 0;
  height: 77.5vh;
  overflow-y: auto;

}

.inbox ul::-webkit-scrollbar {
  display: none;
}

/* .inbox li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.55rem 0.5rem;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  font-size: 0.97rem;
  color: #374151;
}

.inbox li.active,
.inbox li:hover {
  background: #ebf8ff;
  color: #2b6cb0;
} */

.status {
  display: flex;
  width: 69.086px;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 20px;
  background: rgba(27, 167, 16, 0.15);
  color: #1BA710;
  font-family: 'Satoshi-Medium';
  font-size: 10px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  text-transform: uppercase;
}

.count {
  display: flex;
  width: 22.027px;
  padding: 0px 8px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 20px;
  background: #19B3B5;
  color: #FFF;
  font-family: 'Satoshi-Bold';
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 19.2px;
}

.timer {
  color: #0F345A;
  font-family: 'Satoshi-Medium';
  font-size: 11px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  text-transform: uppercase;
  text-wrap-mode: nowrap;
}

.team-inbox-placeholder {
  padding: 1.5rem 0;
  color: #a0aec0;
  text-align: center;
  font-size: 1rem;
}

li.user-container img {
  width: 40px;
  height: 40px;
}
</style>
