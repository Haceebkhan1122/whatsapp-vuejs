<template>
  <div class="boxHistory">
    <div v-if="loading">Loading...</div>
    <div class="his01 scrollable">
      <div class="spacing1">
        <div class="history-header" style="position: relative">
          <div class="search-bar">
            <input
              v-model="searchProfile"
              type="text"
              placeholder="Search interactions"
              class="input"
              aria-label="Search profile"
            />
            <span @click="handleFilterIconClick" style="cursor: pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M8 18V12H10V14H18V16H10V18H8ZM0 16V14H6V16H0ZM4 12V10H0V8H4V6H6V12H4ZM8 10V8H18V10H8ZM12 6V0H14V2H18V4H14V6H12ZM0 4V2H10V4H0Z"
                  fill="#19B3B5"
                />
              </svg>
            </span>
          </div>
          <div v-if="showDropdown" class="filter-dropdown">
            <div @click="selectFilter('date')">Date</div>
            <div @click="selectFilter('whatsapp')">WhatsApp</div>
            <div @click="selectFilter('call')">Call</div>
          </div>
          <div>
            <el-date-picker
              v-if="showDatePicker"
              v-model="selectedDate"
              type="date"
               :editable="false"
              placeholder="Select date"
              @change="handleDateChange"
              style="position: absolute; z-index: 1000; right: 0; top: 50px"
            />
          </div>
        </div>
        <ul class="listHistory">
          <div v-for="(filteredChats, month) in filteredInteractions" :key="month">
            <h5>{{ month }}</h5>

            <!-- show chip as before -->
            <div v-if="filterType === 'date' && filterChip" class="filter-chip">
              <span>{{ filterChip }}</span>
              <button @click="removeChip">x</button>
            </div>

            <!-- when no chats for this month show a friendly placeholder -->
            <div v-if="filteredChats.length === 0" class="no-messages">
              No messages found for selected date
            </div>
            <li v-for="chat in filteredChats" :key="chat.id" @click="handleShowChat(chat)">
              <div class="icon">
                <img :src="icon" alt="icon image" class="img-fluid" />
              </div>
              <div class="detail">
                <h4>
                  <span class="ellipsis-text">{{ chat.last_message || 'No message' }}</span>
                </h4>
                <p>{{ chat.date_time }}</p>
              </div>
              <ChatModal
                :chatModal="chatModal"
                :handleOk="() => (chatModal = false)"
                :handleCancel="handleCancelChat"
                :historyChats="selectedChat"
                :loading="loadingChat"
              />
              <div class="detailicon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                >
                  <path
                    d="M17.5627 13.9999L10.9667 20.5959L9.7373 19.3666L15.104 13.9999L9.7373 8.63324L10.9667 7.40386L17.5627 13.9999Z"
                    fill="#0F345A"
                  />
                </svg>
              </div>
            </li>
          </div>
        </ul>
      </div>
      <!-- Show this when the call is transferred -->
      <div class="historyBoxTransfer d-none">
        <nav class="tabs" role="tablist">
          <button
            v-for="tab in tabs"
            :key="tab.value"
            :class="['tab-btn', { active: activeTab === tab.value }]"
            @click="activeTab = tab.value"
            :aria-selected="activeTab === tab.value"
            :tabindex="activeTab === tab.value ? 0 : -1"
            role="tab"
          >
            {{ tab.label }}
          </button>
        </nav>
        <section class="tab-content">
          <div v-if="activeTab === 'consultations'" class="profile-tab" role="tabpanel">
            <h5>Sep 2024</h5>
            <ul class="listHistory">
              <li>
                <div class="icon">
                  <img :src="icon" alt="icon image" class="img-fluid" />
                </div>
                <div class="detail">
                  <h4>Dr. Ahmed Amin</h4>
                  <p>Sep 11, 2024, 8:15 PM</p>
                </div>
                <div class="detailicon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                  >
                    <path
                      d="M17.5627 13.9999L10.9667 20.5959L9.7373 19.3666L15.104 13.9999L9.7373 8.63324L10.9667 7.40386L17.5627 13.9999Z"
                      fill="#0F345A"
                    />
                  </svg>
                </div>
              </li>
            </ul>
          </div>
          <div v-if="activeTab === 'medical'" class="history-tab" role="tabpanel">
            <div class="mainBoxTab">
              <div class="boxhistory">
                <div class="topB">
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <g clip-path="url(#clip0_277_12072)">
                        <rect width="24" height="24" rx="12" fill="#DBE9FF" />
                        <path
                          d="M13.7998 19.8004H10.1998C9.88166 19.8 9.57664 19.6735 9.35168 19.4485C9.12672 19.2236 9.00017 18.9185 8.9998 18.6004V15.6004H5.9998C5.68166 15.6 5.37664 15.4735 5.15168 15.2485C4.92672 15.0236 4.80017 14.7185 4.7998 14.4004V10.8004C4.80012 10.4822 4.92665 10.1772 5.15163 9.95221C5.3766 9.72724 5.68164 9.60071 5.9998 9.60039H8.9998V6.60039C9.00012 6.28223 9.12665 5.97719 9.35163 5.75221C9.5766 5.52724 9.88164 5.40071 10.1998 5.40039H13.7998C14.118 5.40076 14.423 5.5273 14.6479 5.75227C14.8729 5.97723 14.9994 6.28224 14.9998 6.60039V9.60039H17.9998C18.318 9.60076 18.623 9.7273 18.8479 9.95227C19.0729 10.1772 19.1994 10.4822 19.1998 10.8004V14.4004C19.1994 14.7185 19.0728 15.0235 18.8479 15.2484C18.6229 15.4734 18.3179 15.6 17.9998 15.6004H14.9998V18.6004C14.9994 18.9185 14.8728 19.2235 14.6479 19.4484C14.4229 19.6734 14.1179 19.8 13.7998 19.8004ZM5.9998 10.8004V14.4004H10.1998V18.6004H13.7998V14.4004H17.9998V10.8004H13.7998V6.60039H10.1998V10.8004H5.9998Z"
                          fill="#0F345A"
                          stroke="#E3EAF5"
                          stroke-width="0.5"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_277_12072">
                          <rect width="24" height="24" rx="12" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <div class="headinTop">
                    <h4>Medical History <span>Lasted edited by Dr. Amin </span></h4>
                  </div>
                </div>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M4.16699 15.8337H5.21824L13.7487 7.30324L12.6974 6.25199L4.16699 14.7824V15.8337ZM2.91699 17.0837V14.2632L13.9091 3.27595C14.035 3.16151 14.1741 3.0731 14.3264 3.01074C14.4787 2.94824 14.6385 2.91699 14.8055 2.91699C14.9726 2.91699 15.1344 2.94665 15.291 3.00595C15.4476 3.06526 15.5863 3.15956 15.707 3.28887L16.7247 4.31928C16.854 4.43998 16.9462 4.57887 17.0012 4.73595C17.0562 4.89303 17.0837 5.05012 17.0837 5.2072C17.0837 5.37484 17.055 5.53477 16.9978 5.68699C16.9406 5.83935 16.8496 5.97852 16.7247 6.10449L5.73741 17.0837H2.91699ZM13.2139 6.78678L12.6974 6.25199L13.7487 7.30324L13.2139 6.78678Z"
                      fill="#0F345A"
                    />
                  </svg>
                </div>
              </div>
              <div class="contentBox">
                <h6>Past Medical History</h6>
                <ul>
                  <li>Hypertension, diagnosed 5 years ago, controlled with medication</li>
                  <li>No known history of diabetes, asthma, or TB</li>
                </ul>
                <h6>Allergies</h6>
                <ul>
                  <li>Allergic to Penicillin (rash, itching)</li>
                </ul>
              </div>
            </div>

            <div class="mainBoxTab">
              <div class="boxhistory">
                <div class="topB">
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <g clip-path="url(#clip0_277_12063)">
                        <rect width="24" height="24" rx="12" fill="#DBE9FF" />
                        <path
                          d="M15.6923 10.9286C14.9354 10.9288 14.1921 11.1289 13.5384 11.5085V8.25C13.5384 7.25544 13.1413 6.30161 12.4345 5.59835C11.7276 4.89509 10.7689 4.5 9.76921 4.5C8.76956 4.5 7.81084 4.89509 7.10398 5.59835C6.39711 6.30161 6 7.25544 6 8.25V15.75C5.99989 16.5142 6.23451 17.2602 6.67243 17.8881C7.11035 18.516 7.73066 18.9957 8.45026 19.2631C9.16986 19.5304 9.9544 19.5726 10.6988 19.384C11.4432 19.1954 12.1118 18.785 12.6152 18.2078C13.1118 18.713 13.7263 19.0882 14.4039 19.2999C15.0815 19.5116 15.8012 19.5533 16.4989 19.4212C17.1967 19.2891 17.8507 18.9873 18.4028 18.5428C18.9549 18.0983 19.3879 17.5248 19.6633 16.8734C19.9386 16.2221 20.0477 15.5131 19.9809 14.8096C19.9141 14.1061 19.6734 13.43 19.2803 12.8415C18.8872 12.2529 18.3538 11.7703 17.7278 11.4366C17.1018 11.1028 16.4025 10.9283 15.6923 10.9286ZM15.6923 12C16.4551 12.0013 17.1928 12.2708 17.7752 12.761C18.3575 13.2511 18.7469 13.9304 18.8746 14.6786H12.51C12.6376 13.9304 13.027 13.2511 13.6093 12.761C14.1917 12.2708 14.9295 12.0013 15.6923 12ZM7.07692 8.25C7.07692 7.5396 7.36057 6.85829 7.86547 6.35597C8.37038 5.85364 9.05517 5.57143 9.76921 5.57143C10.4833 5.57143 11.1681 5.85364 11.673 6.35597C12.1779 6.85829 12.4615 7.5396 12.4615 8.25V11.4643H7.07692V8.25ZM9.76921 18.4286C9.05543 18.4277 8.37112 18.1453 7.8664 17.6431C7.36168 17.141 7.07776 16.4602 7.07692 15.75V12.5357H12.335C11.7945 13.202 11.4682 14.0148 11.3986 14.8683C11.3291 15.7217 11.5195 16.5762 11.945 17.3205C11.6963 17.6632 11.3694 17.9424 10.9911 18.135C10.6129 18.3276 10.1941 18.4283 9.76921 18.4286ZM15.6923 18.4286C14.9295 18.4273 14.1917 18.1578 13.6093 17.6676C13.027 17.1774 12.6376 16.4982 12.51 15.75H18.8746C18.7469 16.4982 18.3575 17.1774 17.7752 17.6676C17.1928 18.1578 16.4551 18.4273 15.6923 18.4286Z"
                          fill="#0F345A"
                          stroke="#E3EAF5"
                          stroke-width="0.5"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_277_12063">
                          <rect width="24" height="24" rx="12" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <div class="headinTop">
                    <h4>Current Medications <span>Lasted edited by Dr. Ahmed Amin </span></h4>
                  </div>
                </div>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M4.16699 15.8337H5.21824L13.7487 7.30324L12.6974 6.25199L4.16699 14.7824V15.8337ZM2.91699 17.0837V14.2632L13.9091 3.27595C14.035 3.16151 14.1741 3.0731 14.3264 3.01074C14.4787 2.94824 14.6385 2.91699 14.8055 2.91699C14.9726 2.91699 15.1344 2.94665 15.291 3.00595C15.4476 3.06526 15.5863 3.15956 15.707 3.28887L16.7247 4.31928C16.854 4.43998 16.9462 4.57887 17.0012 4.73595C17.0562 4.89303 17.0837 5.05012 17.0837 5.2072C17.0837 5.37484 17.055 5.53477 16.9978 5.68699C16.9406 5.83935 16.8496 5.97852 16.7247 6.10449L5.73741 17.0837H2.91699ZM13.2139 6.78678L12.6974 6.25199L13.7487 7.30324L13.2139 6.78678Z"
                      fill="#0F345A"
                    />
                  </svg>
                </div>
              </div>
              <div class="contentBox">
                <ul>
                  <li>Azithromycin 500mg once daily for 3 days</li>
                  <li>Paracetamol 500mg every 6 hours as needed for fever</li>
                  <li>Levocetirizine 5mg at night for symptomatic relief</li>
                  <li>Saline steam inhalation twice daily</li>
                </ul>
                <h6>Allergies</h6>
                <ul>
                  <li>Allergic to Penicillin (rash, itching)</li>
                </ul>
              </div>
            </div>

            <div class="mainBoxTab">
              <div class="boxhistory">
                <div class="topB">
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect width="24" height="24" rx="12" fill="#DBE9FF" />
                      <path
                        d="M16 6V7H17V10C17 10.5304 16.7893 11.0391 16.4142 11.4142C16.0391 11.7893 15.5304 12 15 12C14.4696 12 13.9609 11.7893 13.5858 11.4142C13.2107 11.0391 13 10.5304 13 10V7H14V6H12V10C12.0012 10.7083 12.2528 11.3934 12.7103 11.9341C13.1678 12.4748 13.8017 12.8364 14.5 12.955V16C14.5 16.7956 14.1839 17.5587 13.6213 18.1213C13.0587 18.6839 12.2956 19 11.5 19C10.7044 19 9.94129 18.6839 9.37868 18.1213C8.81607 17.5587 8.5 16.7956 8.5 16V12.9289C8.97133 12.8072 9.3821 12.5178 9.6553 12.1149C9.92851 11.7121 10.0454 11.2234 9.98406 10.7404C9.92272 10.2575 9.68737 9.81358 9.32212 9.49179C8.95687 9.16999 8.48679 8.99246 8 8.99246C7.51322 8.99246 7.04314 9.16999 6.67789 9.49179C6.31264 9.81358 6.07728 10.2575 6.01595 10.7404C5.95461 11.2234 6.0715 11.7121 6.3447 12.1149C6.61791 12.5178 7.02867 12.8072 7.5 12.9289V16C7.5 17.0609 7.92143 18.0783 8.67158 18.8284C9.42172 19.5786 10.4391 20 11.5 20C12.5609 20 13.5783 19.5786 14.3284 18.8284C15.0786 18.0783 15.5 17.0609 15.5 16V12.955C16.1983 12.8364 16.8322 12.4748 17.2897 11.9341C17.7472 11.3934 17.9988 10.7083 18 10V6H16ZM7 11C7 10.8022 7.05865 10.6089 7.16853 10.4444C7.27842 10.28 7.43459 10.1518 7.61732 10.0761C7.80005 10.0004 8.00111 9.98063 8.19509 10.0192C8.38907 10.0578 8.56726 10.153 8.70711 10.2929C8.84696 10.4327 8.9422 10.6109 8.98079 10.8049C9.01937 10.9989 8.99957 11.2 8.92388 11.3827C8.84819 11.5654 8.72002 11.7216 8.55557 11.8315C8.39112 11.9413 8.19778 12 8 12C7.73488 11.9997 7.4807 11.8942 7.29323 11.7068C7.10576 11.5193 7.00031 11.2651 7 11Z"
                        fill="#0F345A"
                        stroke="#E3EAF5"
                        stroke-width="0.4"
                      />
                    </svg>
                  </div>
                  <div class="headinTop">
                    <h4>Provisional Diagnosis/Assessment</h4>
                  </div>
                </div>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M4.16699 15.8337H5.21824L13.7487 7.30324L12.6974 6.25199L4.16699 14.7824V15.8337ZM2.91699 17.0837V14.2632L13.9091 3.27595C14.035 3.16151 14.1741 3.0731 14.3264 3.01074C14.4787 2.94824 14.6385 2.91699 14.8055 2.91699C14.9726 2.91699 15.1344 2.94665 15.291 3.00595C15.4476 3.06526 15.5863 3.15956 15.707 3.28887L16.7247 4.31928C16.854 4.43998 16.9462 4.57887 17.0012 4.73595C17.0562 4.89303 17.0837 5.05012 17.0837 5.2072C17.0837 5.37484 17.055 5.53477 16.9978 5.68699C16.9406 5.83935 16.8496 5.97852 16.7247 6.10449L5.73741 17.0837H2.91699ZM13.2139 6.78678L12.6974 6.25199L13.7487 7.30324L13.2139 6.78678Z"
                      fill="#0F345A"
                    />
                  </svg>
                </div>
              </div>
              <div class="contentBox">
                <h6>Dr. Ahmed Amin</h6>
                <ul>
                  <li>Hypertension, diagnosed 5 years ago, controlled with medication</li>
                  <li>No known history of diabetes, asthma, or TB</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <div class="btnadd">
          <button @click="handleClick">Add</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import icon from '@/assets/images/icon.svg'
import ChatModal from '@/components/modals/chatModal.vue'
import { ElDatePicker } from 'element-plus'
import dayjs from 'dayjs'
import Cookies from 'js-cookie';
import { getInteractions } from '@/services/generalApis'
import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue';
import { useChatStore } from '@/stores/chatStore'

const props = defineProps({
    whatsapp_user_id:  { type: Number,  default: '' },
})

const chatStore = useChatStore()
const chatModal = ref(false)
const selectedChat = ref(null)
const loadingChat = ref(false)
const interactions = ref([])
const loading = ref(false)
const error = ref(null)

const tabs = [
  { label: 'Consultations', value: 'consultations' },
  { label: 'Medical', value: 'medical' },
]

function handleCancelChat() {
  chatModal.value = false
}

function handleShowChat(chat) {
  loadingChat.value = true
  selectedChat.value = chat
  chatModal.value = true

  setTimeout(() => {
    selectedChat.value = chat
    loadingChat.value = false
  }, 1000)
}

const activeTab = ref('consultations')
import { useAddMedicalHistory } from '@/stores/aiResponse'

const addMedicalHis = useAddMedicalHistory()

const handleClick = () => {
  addMedicalHis.openAddMedicalHistory()
}

async function loadInteractions() {
  loading.value = true
  error.value = null

   if (Cookies.get('emptysidebar')) {
    interactions.value = {}          // clear displayed interactions
    selectedChat.value = null       // clear any selected chat
    chatModal.value = false         // close modal if open
    searchProfile.value = ''        // clear search box
    selectedDate.value = null
    filterChip.value = null
    filterType.value = ''
    loading.value = false
    return
  }

  let foundCookie = Cookies.get('emptysidebar')
  try {
    const resp = await getInteractions( foundCookie == "1" ? null : chatStore.selectedChatMessages?.[0]?.whatsapp_user_id)

      if (resp.status === 200 && resp.data.messages) {
        // all good
        } else {
            Cookies.remove('emptysidebar')
            throw new Error(`Unexpected status ${resp?.status}`)
        }

    const raw = resp.data.messages || {}

    const normalized = {}
    for (const [month, arr] of Object.entries(raw)) {
      normalized[month] = arr.map((item) => {
        const msgs = item.messages || []

        // pick the latest message by created_at (robust against ordering)
        let latestMsg = null
        for (const m of msgs) {
          if (!m?.created_at) continue
          if (!latestMsg) latestMsg = m
          else if (dayjs(m.created_at).isAfter(dayjs(latestMsg.created_at))) latestMsg = m
        }

        // fallback candidate date: latestMsg.created_at -> item.date_time -> item.created_at
        const candidateDate = latestMsg?.created_at ?? item.date_time ?? item.created_at ?? null

        const lastDayEpoch = candidateDate ? dayjs(candidateDate).startOf('day').valueOf() : null

        return {
          ...item,
          last_message: latestMsg?.message ?? item.last_message ?? msgs[0]?.message ?? null,
          date_time: candidateDate
            ? dayjs(candidateDate).format('MMM D, YYYY, h:mm A')
            : item.date_time,
          _last_day: lastDayEpoch,
        }
      })
    }

    interactions.value = normalized
  } catch (err) {
    Cookies.remove('emptysidebar')
    console.error('[history] fetch interactions error', err)
    error.value = err
  } finally {
    loading.value = false
  }
}


let cookieCheckInterval = null

onMounted(() => {
  cookieCheckInterval = setInterval(() => {
    if (Cookies.get('emptysidebar')) {
      // clear interactions immediately when cookie is set
      interactions.value = {}
      selectedChat.value = null
      chatModal.value = false
      searchProfile.value = ''
      selectedDate.value = null
      filterChip.value = null
      filterType.value = ''

      // prevent further checks
      clearInterval(cookieCheckInterval)

      // optional: remove cookie so this only runs once
      Cookies.remove('emptysidebar')
    }
  }, 1000)
})

onBeforeUnmount(() => {
  if (cookieCheckInterval) {
    clearInterval(cookieCheckInterval)
    cookieCheckInterval = null
  }
})

onMounted(loadInteractions)

// --- SEARCH FUNCTIONALITY ---
const searchProfile = ref('')
const filteredInteractions = computed(() => {
  const search = searchProfile.value.trim().toLowerCase()
  const selectedDayEpoch = selectedDate.value
    ? dayjs(selectedDate.value).startOf('day').valueOf()
    : null

  // if no search and no date selected, return everything grouped by month
  if (!search && !selectedDayEpoch) return interactions.value

  const result = {}
  const months = Object.keys(interactions.value || {})

  for (const month of months) {
    const chats = interactions.value?.[month] || []

    const filteredChats = chats.filter((chat) => {
      // DATE FILTER: if a date is selected, compare numeric start-of-day epochs
      if (selectedDayEpoch) {
        let chatDay = chat._last_day ?? null
        if (!chatDay) {
          if (chat.date_time) {
            const parsed = dayjs(chat.date_time, 'MMM D, YYYY, h:mm A')
            if (parsed.isValid()) chatDay = parsed.startOf('day').valueOf()
          }
          if (!chatDay && chat.created_at) {
            const p2 = dayjs(chat.created_at)
            if (p2.isValid()) chatDay = p2.startOf('day').valueOf()
          }
        }

        if (!chatDay) return false
        if (chatDay !== selectedDayEpoch) return false
      }

      // SEARCH FILTER: if search exists, check last_message and contact name
      if (!search) return true
      const msg = (chat.last_message || '').toLowerCase()
      const name = (chat.whatsapp_user?.name || chat.name || '').toLowerCase()
      return msg.includes(search) || name.includes(search)
    })

    // If date filter active AND no search -> include month even if empty array
    if (selectedDayEpoch && !search) {
      result[month] = filteredChats // may be []
    } else {
      // default behaviour: only include months that have matches
      if (filteredChats.length) result[month] = filteredChats
    }
  }

  return result
})

// --- FILTER FUNCTIONALITY ---
const showDropdown = ref(false)
const showDatePicker = ref(false)
const selectedDate = ref(null)
const filterChip = ref(null)
const filterType = ref('')
const historyData = ref([
  // Example data, replace with your actual history
  { id: 1, type: 'whatsapp', date: '2025-08-21', text: 'WhatsApp message' },
  { id: 2, type: 'call', date: '2025-08-20', text: 'Call log' },
  { id: 3, type: 'whatsapp', date: '2025-08-19', text: 'WhatsApp message 2' },
])

function handleFilterIconClick() {
  showDropdown.value = !showDropdown.value
}
function selectFilter(type) {
  filterType.value = type
  showDropdown.value = false
  if (type === 'date') {
    showDatePicker.value = true
  } else {
    showDatePicker.value = false
    // filterChip.value = type
  }
}
function handleDateChange(date) {
  selectedDate.value = date ? (date instanceof Date ? date : dayjs(date).toDate()) : null
  showDatePicker.value = false

  if (date) {
    filterChip.value = dayjs(date).format('DD MMM')
    filterType.value = 'date'
  } else {
    filterChip.value = null
    filterType.value = ''
  }
}

function removeChip() {
  filterChip.value = null
  selectedDate.value = null
  filterType.value = ''
}

watch(
  () => props.whatsapp_user_id,
  (newVal, oldVal) => {
    if (newVal !== oldVal) {
      loadInteractions()
    }
  }
)

</script>

<style>
.mainBoxTab {
  border-radius: 10px;
  border: 1px solid rgba(235, 238, 243, 0.5);
  background: #fff;
  box-shadow: 0px 3px 15px 0px rgba(0, 40, 85, 0.1);
  padding: 10px;
  margin-bottom: 20px;
}

.mainBoxTab .boxhistory {
  justify-content: space-between;
  border-bottom: 1px solid #ebeef3;
  padding-bottom: 10px;
  margin-bottom: 10px;
}

.mainBoxTab .boxhistory .headinTop h4 {
  color: #0f345a;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  margin: 0;
}

.mainBoxTab .boxhistory .headinTop h4 span {
  color: #758ea9;
  font-size: 10px;
  display: block;
}

.mainBoxTab .contentBox h6 {
  color: #0f345a;
  font-family: 'Satoshi-Regular';
  font-size: 10px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  text-transform: uppercase;
}

.mainBoxTab .contentBox ul {
  padding-left: 22px;
}

.mainBoxTab .contentBox ul li {
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.boxhistory {
  display: flex;
  align-items: center;
}

.topB {
  display: flex;
  gap: 10px;
}

.btnadd {
  position: absolute;
  width: 100%;
  height: 60px;
  flex-shrink: 0;
  background: #fff;
  box-shadow: 0px -4px 20px 0px rgba(195, 204, 216, 0.3);
  padding-top: 10px;
  bottom: 0;
  left: 0;
}

.btnadd button {
  display: flex;
  width: 98px;
  height: 40px;
  padding: 0px 0px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border-radius: 82.873px;
  background:
    linear-gradient(270deg, rgba(24, 162, 165, 0.5) 0%, rgba(155, 249, 218, 0.5) 100%), #19b3b5;
  border: 0;
  color: #fff;
  text-align: center;
  font-family: 'Satoshi-Bold';
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 120%;
  /* 19.2px */
  text-transform: uppercase;
  margin-left: auto;
  margin-right: 20px;
}

.spacing1 {
  padding: 0px 20px;
}

.tabs {
  display: flex;
  padding-bottom: 0.5rem;
}

.tab-btn {
  color: #758ea9;
  text-align: center;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 300;
  line-height: 19.2px;
  padding: 20px 38px;
  border: 1px solid #ebeef3;
  background: #fff;
  margin-left: -1px;
  width: 50%;
}

.tab-btn.active {
  color: #19b3b5;
  background: #fff;
  font-weight: 600;
  box-shadow: 0px -3.096px 0px 0px #19b3b5 inset;
  background: #ebfef7;
}

.tab-btn:focus {
  outline: 0px solid #2563eb !important;
}

.tab-btn:focus {
  outline: 2px solid #2563eb;
}

.tab-content {
  padding: 20px;
  flex: 1;
  overflow-y: auto;
  padding-top: 1rem;
}

.search-bar {
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 15px;
}

.input {
  width: 260px;
  display: flex;
  height: 40px;
  padding: 10px 15px;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
  border-radius: 40px;
  border: 1px solid #e1ebf4;
  background: #f5f7f9;
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 19.2px;
  outline: none;
  /* 137.143% */
  padding-left: 45px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='16' viewBox='0 0 15 16' fill='none'%3E%3Cpath d='M14.7583 14.0726L11.925 11.2476C12.8392 10.0829 13.3352 8.64477 13.3333 7.16423C13.3333 5.84569 12.9423 4.55675 12.2098 3.46043C11.4773 2.3641 10.4361 1.50962 9.21789 1.00503C7.99972 0.500447 6.65927 0.368425 5.36607 0.62566C4.07286 0.882895 2.88497 1.51783 1.95262 2.45018C1.02027 3.38253 0.385336 4.57042 0.128101 5.86363C-0.129134 7.15683 0.00288854 8.49728 0.507473 9.71545C1.01206 10.9336 1.86654 11.9748 2.96287 12.7074C4.0592 13.4399 5.34813 13.8309 6.66667 13.8309C8.14722 13.8327 9.58538 13.3367 10.75 12.4226L13.575 15.2559C13.6525 15.334 13.7446 15.396 13.8462 15.4383C13.9477 15.4806 14.0567 15.5024 14.1667 15.5024C14.2767 15.5024 14.3856 15.4806 14.4872 15.4383C14.5887 15.396 14.6809 15.334 14.7583 15.2559C14.8364 15.1784 14.8984 15.0863 14.9407 14.9847C14.9831 14.8832 15.0048 14.7742 15.0048 14.6642C15.0048 14.5542 14.9831 14.4453 14.9407 14.3437C14.8984 14.2422 14.8364 14.15 14.7583 14.0726ZM1.66667 7.16423C1.66667 6.17532 1.95991 5.20862 2.50932 4.38638C3.05873 3.56413 3.83962 2.92327 4.75325 2.54483C5.66688 2.16639 6.67222 2.06738 7.64212 2.2603C8.61203 2.45323 9.50294 2.92943 10.2022 3.62869C10.9015 4.32796 11.3777 5.21887 11.5706 6.18878C11.7635 7.15868 11.6645 8.16401 11.2861 9.07765C10.9076 9.99128 10.2668 10.7722 9.44452 11.3216C8.62228 11.871 7.65558 12.1642 6.66667 12.1642C5.34059 12.1642 4.06882 11.6374 3.13114 10.6998C2.19345 9.76208 1.66667 8.49031 1.66667 7.16423Z' fill='%230F345A'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center left 15px;
}

.input:focus {
  border: none;
  outline: none;
}

.search-bar svg {
  width: 24px;
  height: 24px;
}

.historyTabs .his01 {
  height: 586px;
  overflow-y: auto;
}

.his01 h5 {
  color: #0f345a;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  margin-bottom: 14px;
}

.his01 .listHistory {
  padding: 0;
  margin: 0;
}

.his01 .listHistory li {
  list-style: normal;
  display: flex;
  gap: 10px;
  border-radius: 16px;
  border: 1px solid #e1ebf4;
  padding: 16px 12px;
  margin-bottom: 14px;
  align-items: center;
  cursor: pointer;
}

.his01 .listHistory li .icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  position: relative;
  top: 0px;
}

.his01 .listHistory li .detail {
  width: 200px;
}

.his01 {
  height: calc(93vh - 100px);
  overflow-y: auto;
  padding-bottom: 12px;
}
.his01 .listHistory li .detail h4 {
  color: #0f345a;
  font-family: 'Satoshi-Medium';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  margin-bottom: 0px !important;
  height: 100%;
  display: flex;
  align-items: center;
  margin-top: -1px;
  padding: 0;
  width: 200px;
}
.ellipsis-text {
  display: block;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.his01 .listHistory li .detail p {
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  margin: 0;
}

.filter-icon {
  cursor: pointer;
  margin-left: 8px;
}
.filter-dropdown {
  position: absolute;
  background: #fff;
  border: 1px solid #e1ebf4;
  border-radius: 20px;
  box-shadow: 0 3px 15px 0 rgba(0, 40, 85, 0.1);
  padding: 8px 0;
  z-index: 1000;
  right: 0;
  top: 40px;
}
.filter-dropdown > div {
  padding: 8px 20px;
  cursor: pointer;
  color: #0f345a;
  font-family: 'Satoshi-Medium';
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}
.filter-dropdown > div:hover {
  background: #f5f7f9;
}
.filter-chip {
  display: inline-flex;
  align-items: center;
  background: rgba(15, 52, 90, 0.85);
  border-radius: 40px;
  padding: 4px 10px;
  color: #fff;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  margin-bottom: 10px;
}
.filter-chip button {
  background: none;
  border: none;
  color: #fff;
  margin-left: 8px;
  cursor: pointer;
  font-size: 16px;
}
.history-list {
  margin-top: 20px;
}
.history-item {
  padding: 8px 0;
  border-bottom: 1px solid #ebeef3;
}

.no-messages {
  color: #758ea9;
  background: #fbfdff;
  border: 1px dashed #e6eef6;
  padding: 12px 16px;
  border-radius: 12px;
  margin-bottom: 14px;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  text-align: center;
}
</style>
