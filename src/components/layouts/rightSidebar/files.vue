<template>
  <div class="boxHistory spacing1">
    <div class="history-header" style="position: relative">
      <div class="search-bar">
        <input
          v-model="searchTerm"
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
          style="margin-bottom: 10px;" 
        />
      </div>
    </div>

    <div class="his01">
      <ul class="listHistory">
        <!-- show chip as before -->
        <div v-if="filterType === 'date' && filterChip" class="filter-chip">
          <span>{{ filterChip }}</span>
          <button @click="removeChip">x</button>
        </div>
        <li v-for="(file, index) in filteredFiles" :key="index" @click="downloadFile(file?.source)">
          <div class="icon">
            <!-- pick SVG based on extension, fallback to defaultIcon -->
            <img
              :src="icons[extOf(getFileName(file))] || defaultIcon"
              alt="file"
              width="34"
              height="34"
            />
          </div>
          <div class="detail">
            <h4>{{ getFileName(file) }}</h4>
            <p>{{ file?.date_time }}</p>
          </div>
        </li>
        <li v-if="!filteredFiles.length" class="no-messages">No files found for the selected filters.</li>
      </ul>
    </div>
  </div>
</template>
<script setup>
import dayjs from 'dayjs'
import { ElDatePicker } from 'element-plus'
import { useProfileStore } from '@/stores/userStore'
import { useChatStore } from '@/stores/chatStore'
import pdfIcon from '@/assets/svg/pdfIcon.svg'
import docIcon from '@/assets/svg/docIcon.svg'
import recordingIcon from '@/assets/svg/recordingIcon.svg'
import videoIcon from '@/assets/svg/videoIcon.svg'
import ImageIcon from '@/assets/svg/imageIcon.svg'
import { watch, ref, computed, onMounted, onBeforeUnmount } from 'vue'
import Cookies from 'js-cookie'
const chatStore = useChatStore()
import { saveAs } from 'file-saver'
const userProfileStore = useProfileStore()

// map extension → icon
const icons = {
  // PDF
  pdf: pdfIcon,

  // Documents
  doc: docIcon,
  docx: docIcon,
  xls: docIcon,
  xlsx: docIcon,
  ppt: docIcon,
  pptx: docIcon,
  txt: docIcon,
  csv: docIcon,
  rtf: docIcon,
  odt: docIcon,

  // Audio
  mp3: recordingIcon,
  wav: recordingIcon,
  ogg: recordingIcon,
  m4a: recordingIcon,
  aac: recordingIcon,
  flac: recordingIcon,
  amr: recordingIcon,

  // Video
  mp4: videoIcon,
  webm: videoIcon,
  mov: videoIcon,
  avi: videoIcon,
  mkv: videoIcon,
  wmv: videoIcon,
  flv: videoIcon,

  jpg: ImageIcon,
  jpeg: ImageIcon,
  png: ImageIcon,
  gif: ImageIcon,
  webp: ImageIcon,
}
const searchTerm = ref('')

// --- FILTER FUNCTIONALITY ---
const showDropdown = ref(false)
const showDatePicker = ref(false)
const selectedDate = ref(null)
const filterChip = ref(null)
const filterType = ref('')

const clearedByCookie = ref(false)
let cookieCheckInterval = null

onMounted(() => {
  // immediate check
  if (Cookies.get('emptysidebar')) {
    clearedByCookie.value = true
    // clear UI filters
    searchTerm.value = ''
    selectedDate.value = null
    filterChip.value = null
    filterType.value = ''
  }

  // watch for cookie and clear UI as soon as it appears
  cookieCheckInterval = setInterval(() => {
    if (Cookies.get('emptysidebar')) {
      clearedByCookie.value = true
      searchTerm.value = ''
      selectedDate.value = null
      filterChip.value = null
      filterType.value = ''

      clearInterval(cookieCheckInterval)
      Cookies.remove('emptysidebar') // optional: remove so it only runs once
    }
  }, 1000)
})

onBeforeUnmount(() => {
  if (cookieCheckInterval) {
    clearInterval(cookieCheckInterval)
    cookieCheckInterval = null
  }
})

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
    // show day + month + year for clarity
    filterChip.value = dayjs(date).format('DD MMM, YYYY')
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

function extOf(filename = '') {
  const parts = filename.toLowerCase().split('.')
  return parts.length > 1 ? parts.pop() : ''
}

// ✅ filename fallback
function getFileName(file) {
  if (file?.filename) return file.filename
  try {
    const urlParts = file?.source?.split('/')
    return urlParts?.length ? urlParts.pop() : 'unknown-file'
  } catch {
    return 'unknown-file'
  }
}

const filteredFiles = computed(() => {
    // if cookie set (or previously cleared), show no file
  if (Cookies.get('emptysidebar') || clearedByCookie.value) return []

  const q = searchTerm.value.trim().toLowerCase()
  let files = userProfileStore.userIntractionFiles || []

  // date filter: keep only files on the selected day
  if (filterType.value === 'date' && selectedDate.value) {
    files = files.filter((f) => {
      const raw = f?.date_time
      if (!raw) return false
      const parsed = dayjs(raw)
      if (parsed.isValid()) return parsed.isSame(selectedDate.value, 'day')
      // fallback attempt if format is weird
      const alt = dayjs(raw.replace(/-/g, '/'))
      return alt.isValid() ? alt.isSame(selectedDate.value, 'day') : false
    })
  }

  // search on top of date filter
  if (q) {
    files = files.filter((f) => getFileName(f).toLowerCase().includes(q))
  }

  return files
})

watch(
  () => chatStore.selectedChatMessages,
  (newVal) => {

     // If cookie requests empty sidebar, don't fetch files
    if (Cookies.get('emptysidebar')) {
      clearedByCookie.value = true
      return
    }
    clearedByCookie.value = false

    const waId = newVal?.[0]?.whatsapp_user_id
    const ms_user_id = newVal?.[0]?.ms_user_id
    if (waId) {
      userProfileStore.fetchUserIntractionFiles(waId, ms_user_id)
    }
  },
  { immediate: true, deep: true },
)

async function downloadFile(fileOrUrl) {
  const isString = typeof fileOrUrl === 'string'
  const url = isString ? fileOrUrl : fileOrUrl?.source || fileOrUrl?.url
  const fileObj = isString ? null : fileOrUrl

  if (!url) {
    console.error('downloadFile: invalid url/file object', fileOrUrl)
    return { ok: false, error: 'invalid-url' }
  }

  // helper to parse content-disposition header
  function getFilenameFromContentDisposition(header) {
    if (!header) return null
    const filenameStarMatch = header.match(/filename\*\s*=\s*(?:UTF-8'')?([^;]+)/i)
    if (filenameStarMatch) {
      try {
        return decodeURIComponent(filenameStarMatch[1].replace(/(^"|"$)/g, ''))
      } catch {
        return filenameStarMatch[1].replace(/(^"|"$)/g, '')
      }
    }
    const filenameMatch = header.match(/filename\s*=\s*"?([^";]+)"?/i)
    if (filenameMatch) return filenameMatch[1]
    return null
  }

  // basic MIME -> ext map (extend if needed)
  const mimeToExt = {
    'application/pdf': 'pdf',
    'application/msword': 'doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    'application/vnd.ms-excel': 'xls',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
    'application/vnd.ms-powerpoint': 'ppt',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
    'text/plain': 'txt',
    'text/csv': 'csv',
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/png': 'png',
    'image/gif': 'gif',
    'image/webp': 'webp',
    'audio/mpeg': 'mp3',
    'audio/mp3': 'mp3',
    'audio/ogg': 'ogg',
    'audio/wav': 'wav',
    'audio/x-wav': 'wav',
    'audio/x-m4a': 'm4a',
    'audio/mp4': 'm4a',
    'audio/aac': 'aac',
    'audio/flac': 'flac',
    'video/mp4': 'mp4',
    'video/webm': 'webm',
    'video/quicktime': 'mov',
    'video/x-matroska': 'mkv',
    'video/x-msvideo': 'avi',
    'application/octet-stream': 'bin',
  }

  try {
    const response = await fetch(url, { mode: 'cors' })
    if (!response.ok) throw new Error(`Network response was not ok (${response.status})`)

    const cdHeader = response.headers.get('content-disposition')
    const filenameFromHeader = getFilenameFromContentDisposition(cdHeader)

    const blob = await response.blob()
    const mime = blob.type || ''
    const extFromMime = mimeToExt[mime] || ''

    // candidate filename priority:
    // 1) fileObj.filename, 2) content-disposition, 3) url last segment, 4) fallback with timestamp
    let candidate =
      (fileObj && fileObj.filename) ||
      filenameFromHeader ||
      url.split('?')[0].split('/').pop() ||
      `download-${Date.now()}`

    // sanitize filename
    candidate = String(candidate).split('?')[0].split('#')[0].split('/').pop()
    candidate = candidate.replace(/[\\/:*?"<>|]+/g, '_').trim()

    // ensure extension present (prefer ext from mime)
    if (!candidate.includes('.') && extFromMime) {
      candidate = `${candidate}.${extFromMime}`
    } else if (!candidate.includes('.')) {
      candidate = `${candidate}.${extFromMime || 'bin'}`
    }

    // ensure extension not placeholder 'bin' when mime gives better ext
    const currentExt = candidate.split('.').pop().toLowerCase()
    if ((currentExt === 'bin' || !currentExt) && extFromMime) {
      candidate = candidate.replace(/\.[^/.]+$/, `.${extFromMime}`)
    }

    // Save preserving MIME when possible
    try {
      const fileToSave = new File([blob], candidate, { type: blob.type || undefined })
      saveAs(fileToSave, candidate)
    } catch (e) {
      // some browsers/environments may not support File constructor
      saveAs(blob, candidate)
    }

    return { ok: true, filename: candidate }
  } catch (err) {
    console.error('Download error:', err)
    if (err.message && err.message.toLowerCase().includes('cors')) {
      console.warn(
        'Download likely failed due to CORS. Ensure the server/S3 bucket allows GET from your origin and returns Access-Control-Allow-Origin and necessary headers.',
      )
    }
    return { ok: false, error: err }
  }
}
</script>
<style scoped>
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
  padding-left: 45px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='16' viewBox='0 0 15 16' fill='none'%3E%3Cpath d='M14.7583 14.0726L11.925 11.2476C12.8392 10.0829 13.3352 8.64477 13.3333 7.16423C13.3333 5.84569 12.9423 4.55675 12.2098 3.46043C11.4773 2.3641 10.4361 1.50962 9.21789 1.00503C7.99972 0.500447 6.65927 0.368425 5.36607 0.62566C4.07286 0.882895 2.88497 1.51783 1.95262 2.45018C1.02027 3.38253 0.385336 4.57042 0.128101 5.86363C-0.129134 7.15683 0.00288854 8.49728 0.507473 9.71545C1.01206 10.9336 1.86654 11.9748 2.96287 12.7074C4.0592 13.4399 5.34813 13.8309 6.66667 13.8309C8.14722 13.8327 9.58538 13.3367 10.75 12.4226L13.575 15.2559C13.6525 15.334 13.7446 15.396 13.8462 15.4383C13.9477 15.4806 14.0567 15.5024 14.1667 15.5024C14.2767 15.5024 14.3856 15.4806 14.4872 15.4383C14.5887 15.396 14.6809 15.334 14.7583 15.2559C14.8364 15.1784 14.8984 15.0863 14.9407 14.9847C14.9831 14.8832 15.0048 14.7742 15.0048 14.6642C15.0048 14.5542 14.9831 14.4453 14.9407 14.3437C14.8984 14.2422 14.8364 14.15 14.7583 14.0726ZM1.66667 7.16423C1.66667 6.17532 1.95991 5.20862 2.50932 4.38638C3.05873 3.56413 3.83962 2.92327 4.75325 2.54483C5.66688 2.16639 6.67222 2.06738 7.64212 2.2603C8.61203 2.45323 9.50294 2.92943 10.2022 3.62869C10.9015 4.32796 11.3777 5.21887 11.5706 6.18878C11.7635 7.15868 11.6645 8.16401 11.2861 9.07765C10.9076 9.99128 10.2668 10.7722 9.44452 11.3216C8.62228 11.871 7.65558 12.1642 6.66667 12.1642C5.34059 12.1642 4.06882 11.6374 3.13114 10.6998C2.19345 9.76208 1.66667 8.49031 1.66667 7.16423Z' fill='%230F345A'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center left 15px;
}

.input:focus {
  border-color: #2563eb;
  outline: none;
}

.search-bar svg {
  width: 24px;
  height: 24px;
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

.boxHistory .his01 .listHistory li {
  list-style: normal;
  display: flex;
  gap: 10px;
  border-radius: 16px;
  border: 1px solid #e1ebf4;
  padding: 16px 12px;
  margin-bottom: 14px;
  align-items: center;
}

.his01 .listHistory li .icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  position: relative;
}

.his01 .listHistory li .detail {
  width: 180px;
}

.his01 .listHistory li .detail h4 {
  color: #0f345a;
  font-family: 'Satoshi-Medium';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 0;
  padding: 0;
  max-width: 100%;
  display: block;
}

.his01 .listHistory li .detail p {
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  margin: 0;
  margin-top: 2px;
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
  right: 0px;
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
