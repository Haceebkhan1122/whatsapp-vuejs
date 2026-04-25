<template>
  <div class="audio-bubble">
    <div class="mainPlyAud">
      <div>
        <div class="player">
          <button class="btn-play" @click="togglePlay">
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

          <div :class="isPlaying ? 'waveformplay' : 'waveform'">
            <div
              :class="isPlaying ? 'progressWave' : 'progressplay'"
              :style="{ width: duration > 0 ? (currentTime / duration) * 100 + '%' : '0%' }"
            ></div>
          </div>
        </div>
        <div> <span class="duration">{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span></div>
      </div>
      <div class="iconMic">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 14C11.1667 14 10.4583 13.7083 9.875 13.125C9.29167 12.5417 9 11.8333 9 11V5C9 4.16667 9.29167 3.45833 9.875 2.875C10.4583 2.29167 11.1667 2 12 2C12.8333 2 13.5417 2.29167 14.125 2.875C14.7083 3.45833 15 4.16667 15 5V11C15 11.8333 14.7083 12.5417 14.125 13.125C13.5417 13.7083 12.8333 14 12 14ZM11 21V17.925C9.26667 17.6917 7.83333 16.9167 6.7 15.6C5.56667 14.2833 5 12.75 5 11H7C7 12.3833 7.4875 13.5625 8.4625 14.5375C9.4375 15.5125 10.6167 16 12 16C13.3833 16 14.5625 15.5125 15.5375 14.5375C16.5125 13.5625 17 12.3833 17 11H19C19 12.75 18.4333 14.2833 17.3 15.6C16.1667 16.9167 14.7333 17.6917 13 17.925V21H11Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  src: String,
})

const audio = ref(null)
const isPlaying = ref(false)
const duration = ref(0)
const currentTime = ref(0)

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '00:00'
  const mins = Math.floor(seconds / 60) // minutes nikaale
  const secs = Math.floor(seconds % 60) // seconds nikaale
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const formattedDuration = computed(() => formatTime(duration.value))

const formattedCurrentTime = computed(() => {
  const val = currentTime.value
  if (!Number.isFinite(val) || val < 0) return '00:00'
  return new Date(val * 1000).toISOString().substr(14, 5)
})

const togglePlay = () => {
  if (!audio.value) return
  if (isPlaying.value) {
    audio.value.pause()
    isPlaying.value = false
  } else {
    audio.value.play()
    isPlaying.value = true
  }
}
onMounted(() => {
  audio.value = new Audio()
  // Event listeners
  audio.value.addEventListener('loadedmetadata', () => {
    duration.value = audio.value.duration
  })
  audio.value.addEventListener('timeupdate', () => {
    currentTime.value = audio.value.currentTime
  })
  audio.value.addEventListener('play', () => {
    isPlaying.value = true
  })
  audio.value.addEventListener('pause', () => {
    isPlaying.value = false
  })
  audio.value.addEventListener('ended', () => {
    isPlaying.value = false
    currentTime.value = 0
  })
  // Source set + load trigger
  audio.value.src = props.src
  audio.value.load()
})

onUnmounted(() => {
  if (audio.value) {
    audio.value.pause()
    audio.value = null
  }
})
setTimeout(() => {
  if (!duration.value && audio.value?.duration) {
    duration.value = audio.value.duration
  }
}, 500)
</script>

<style scoped>
.iconMic {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 50px;
  position: relative;
  background: #19b3b5;
}

.iconMic svg {
  position: absolute;
  top: 30%;
  transform: translateX(-50%);
  left: 50%;
}

.btn-play {
  background: initial;
  border: 0;
  padding: 0;
}

.audio-bubble {
  background: initial;
  padding: 0;
  border-radius: 10px;
  max-width: 300px;
}

.player {
  display: flex;
  align-items: center;
  gap: 10px;
}

.play-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.waveform {
  display: flex;
  align-items: flex-end;
  height: 20px;
  flex: 1;
  gap: 2px;
  width: 187px;
}

.bar {
  width: 2px;
  background: #19b3b5;
  transition: height 0.2s ease;
}

.duration {
  font-size: 12px;
  color: #555;
  min-width: 60px;
}

.mainPlyAud {
  display: flex;
  gap: 12px;
}

.duration {
  color: #9da3a7;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  margin-top: 10px;
  display: block;
  text-align: left;
}

.waveformplay {
  position: relative;
  flex: 1;
  height: 15px;
  cursor: pointer;
  background-repeat: no-repeat;
  background-position: left center;
  background-size: auto 100%;
  width: 187px;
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
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  background-image: url("data:image/svg+xml,%3Csvg%20width='174'%20height='10'%20viewBox='0%200%20174%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle%20cx='3'%20cy='5'%20r='3'%20fill='%2319B3B5'/%3E%3Crect%20x='8'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='12'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='16'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='20'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='24'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='28'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='32'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='36'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='40'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='44'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='48'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='52'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='56'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='60'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='64'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='68'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='72'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='76'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='80'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='84'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='88'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='92'%20y='2'%20width='2'%20height='6'%20fill='%2397A9BD'/%3E%3Crect%20x='96'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='100'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='104'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='108'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='112'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='116'%20width='2'%20height='10'%20fill='%2397A9BD'/%3E%3Crect%20x='120'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='124'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='128'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='132'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='136'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='140'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='144'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='148'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='152'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='156'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='160'%20y='3'%20width='2'%20height='4'%20fill='%2397A9BD'/%3E%3Crect%20x='164'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3Crect%20x='168'%20y='1'%20width='2'%20height='8'%20fill='%2397A9BD'/%3E%3Crect%20x='172'%20y='4'%20width='2'%20height='2'%20fill='%2397A9BD'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
  background-size: auto 100%;
  pointer-events: none;
}

.btn-mic {
  background: #19b3b5;
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  margin-left: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
</style>
