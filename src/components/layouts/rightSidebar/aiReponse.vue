<template>
    <div class="ai-panel">
        <!-- HEADER -->
        <div class="header">
            <button class="close" @click="close">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                        d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z"
                        fill="black" />
                </svg>
            </button>
            <h5 class="title">AI Response</h5>
        </div>

        <!-- BODY -->
        <div class="panel-body">
            <!-- AUDIO PLAYER -->
            <div class="audio-wrapper">

                <div class="audio-message">
                    <div v-for="(msg, index) in askToAiMessage" :key="index">
                        <p>{{ msg.message || msg.text }}</p>
                        <div v-if="msg.message_type == 'image'">
                            <img v-if="msg.files && msg.files.length" :src="getImageUrl(msg)"
                                style="cursor: pointer; width: 200px; height: 200px;" />
                        </div>
                        <div v-if="msg.message_type == 'document'">
                            <div class="text-message pdfFile">
                                <!-- <div v-for="(url, idx) in getDocumentUrls(msg)" :key="idx" class="doc-thumb">
                                    <object v-if="url.toLowerCase().endsWith('.pdf')" :data="url" type="application/pdf"
                                        class="pdf-preview" width="100%" height="100%" style="cursor: pointer;">
                                    </object>
                                </div> -->

                                  <DocMessage :msg="msg" :isAi="true" />
                            </div>
                        </div>
                    </div>

                    <!-- <button class="btn-play" @click="togglePlay">
                        <svg v-if="!isPlaying" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                            viewBox="0 0 24 24" fill="none">
                            <path d="M8 19V5L19 12L8 19Z" fill="#19B3B5" />
                        </svg>
                        <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                            fill="none">
                            <path d="M6 5H10V19H6V5Z" fill="#19B3B5" />
                            <path d="M14 5H18V19H14V5Z" fill="#19B3B5" />
                        </svg>
                    </button> -->

                    <!-- <div :class="isPlaying ? 'waveformplay' : 'waveform'" @click="seek($event)">
                        <div :class="isPlaying ? 'progressWave' : 'progressplay'"
                            :style="{ width: (currentTime / duration) * 100 + '%' }"></div>
                    </div> -->

                    <!-- <button class="btn-mic" @click="onRecord">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M12 14C11.1667 14 10.4583 13.7083 9.875 13.125C9.29167 12.5417 9 11.8333 9 11V5C9 4.16667 9.29167 3.45833 9.875 2.875C10.4583 2.29167 11.1667 2 12 2C12.8333 2 13.5417 2.29167 14.125 2.875C14.7083 3.45833 15 4.16667 15 5V11C15 11.8333 14.7083 12.5417 14.125 13.125C13.5417 13.7083 12.8333 14 12 14ZM11 21V17.925C9.26667 17.6917 7.83333 16.9167 6.7 15.6C5.56667 14.2833 5 12.75 5 11H7C7 12.3833 7.4875 13.5625 8.4625 14.5375C9.4375 15.5125 10.6167 16 12 16C13.3833 16 14.5625 15.5125 15.5375 14.5375C16.5125 13.5625 17 12.3833 17 11H19C19 12.75 18.4333 14.2833 17.3 15.6C16.1667 16.9167 14.7333 17.6917 13 17.925V21H11Z"
                                fill="white" />
                        </svg>
                    </button> -->
                </div>
            </div>

            <div v-if="loading" class="typing-indicator">
                <div class="bubble-animate">
                    <span></span><span></span><span></span>
                </div>
            </div>

            <!-- SUMMARY -->
            <div class="summary" v-for="(msg, index) in messages" :key="index">
                <p class="summary-text">
                    {{ msg.response }}
                </p>
                <div class="copy-btn">
                    <span class="copy-btn" type="button" @click="copyMessage(msg.response, index)">
                        <span v-if="copiedIndex === index" class="check-icon">Copied!</span>
                        <span v-else class="copy-icon"></span>
                    </span>
                </div>
            </div>
        </div>

        <!-- FOOTER INPUT -->
        <!-- <div class="panel-footer">
            <div class="ai-input">
                <input type="text" placeholder="Ask anything" class="summary-text-input" />
                <div class="icons-container">
                    <div class="d-flex align-items-center gap-2">
                        <span class='plus-icon'></span>
                        <span class="filter-icon"></span>
                    </div>
                    <div>
                        <span class="mic-icon"></span>
                    </div>
                </div>
            </div>
        </div> -->

        <!-- hidden audio element -->
        <audio ref="audio" :src="audioSrc" @loadedmetadata="onLoaded" @timeupdate="onTimeUpdate" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAiResponseStore } from '@/stores/aiResponse'
import DocMessage from './DocMessage.vue'

// store to close panel
const aiResponse = useAiResponseStore()
const close = () => aiResponse.closeAiResponse()

defineProps({
    messages: {
        type: Array,
        default: () => [],
    },
    askToAiMessage: {
        type: Array,
        default: () => [],
    },
    isOpen: {
        type: Boolean,
        default: false,
    },
    loading: {
        type: Boolean,
        default: false,
    }
})

// audio refs/state
const audio = ref(null)
const isPlaying = ref(false)
const duration = ref(0)
const currentTime = ref(0)

// point this at your audio file
const audioSrc = '/src/assets/images/audio.wav'

// once metadata loads
function onLoaded() {
    duration.value = audio.value.duration
}

// update currentTime
function onTimeUpdate() {
    currentTime.value = audio.value.currentTime
}

function getImageUrl(msg) {
    // if files is a non-empty array, use its first element's url
    if (Array.isArray(msg.files) && msg.files.length > 0 && msg.files[0].url) {
        return msg.files[0].url
    }
    // otherwise fall back to msg.image
    return msg.image
}

function getDocumentUrls(msg) {
    if (Array.isArray(msg.files) && msg.files.length > 0) {
        return msg.files.map(f => f.url).filter(Boolean)
    }
    // fallback if you have a single-document field
    return msg.document ? [msg.document] : []
}

// play/pause
function togglePlay() {
    if (!audio.value) return
    if (isPlaying.value) audio.value.pause()
    else audio.value.play()
    isPlaying.value = !isPlaying.value
}

// seek on waveform click
function seek(evt) {
    if (!audio.value || duration.value === 0) return
    const rect = evt.currentTarget.getBoundingClientRect()
    const pct = (evt.clientX - rect.left) / rect.width
    audio.value.currentTime = pct * duration.value
}

// stub for mic button
function onRecord() {
    // your record logic here
}

// helper: MM:SS format
function formatTime(sec = 0) {
    const m = Math.floor(sec / 60)
    const s = Math.floor(sec % 60).toString().padStart(2, '0')
    return `${m}:${s}`
}



// track which message was just copied
const copiedIndex = ref(null)

async function copyMessage(text, index) {
    try {
        await navigator.clipboard.writeText(text)
        copiedIndex.value = index
        // clear feedback after 1.5s
        setTimeout(() => { copiedIndex.value = null }, 1500)
    } catch (err) {
        console.error('Copy failed:', err)
    }
}

</script>

<style scoped>
.ai-panel {
    position: absolute;
    inset: 0;
    background: #fff;
    box-shadow: 0 3px 15px rgba(0, 40, 85, 0.1);
    display: flex;
    flex-direction: column;
    padding: 20px;
    overflow-y: auto;
    font-family: 'Satoshi', sans-serif;
}

.header {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
}

.close {
    background: none;
    border: none;
    padding: 0;
    margin-right: 12px;
    cursor: pointer;
}

.title {
    color: #19B3B5;
    font-family: 'Satoshi-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 19.2px;
    margin: 0;
}

.panel-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.summary {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 20px;
}

.summary-label {
    color: #000;
    font-family: 'Satoshi-Light';
    font-size: 14px;
    font-style: normal;
    font-weight: 300;
    line-height: normal;
}

.summary-divider {
    border: none;
    border-top: 0.5px solid #97A9BD;
    margin: 0;
    margin-bottom: 15px !important;
}

.summary-text {
    color: #000;
    font-family: 'Satoshi-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
    margin: 0;
}

.summary-list {
    padding-left: 16px;
    margin: 0;
    list-style-type: disc;
}

.summary-list li {
    color: #000;
    font-family: 'Satoshi-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 130%;
}

.panel-footer {
    width: 100%;
    height: 79px;
    flex-shrink: 0;
    border-radius: 20px;
    border: 0.5px solid #0F345A;
    background: #FFF;
    margin-bottom: 20px;
}

.ai-input {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 8px 12px;
}

.summary-text-input {
    flex: 1;
    width: 100%;
    border: none;
    outline: none;
    font-size: 14px;
    color: #333;
}

.icons-container {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 8px;
}

.plus-icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    cursor: pointer;
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='M8 1v14M1 8h14' stroke='%2319B3B5' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E");
}

.filter-icon {
    display: inline-block;
    width: 24px;
    height: 24px;
    cursor: pointer;
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M20 19L13 19L13 21L11 21L11 15L13 15L13 17L20 17L20 19ZM9 19L4 19L4 17L9 17L9 19ZM9 15L7 15L7 13L4 13L4 11L7 11L7 9L9 9L9 15ZM20 13L11 13L11 11L20 11L20 13ZM20 7L17 7L17 9L15 9L15 3L17 3L17 5L20 5L20 7ZM13 7L4 7L4 5L13 5L13 7Z' fill='%2319B3B5'/%3E%3C/svg%3E");
}

.mic-icon {
    display: inline-block;
    width: 24px;
    height: 24px;
    cursor: pointer;
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_77_3750)'%3E%3Cpath d='M11.8652 13.7075C13.5252 13.7075 14.8552 12.3675 14.8552 10.7075L14.8652 4.70752C14.8652 3.04752 13.5252 1.70752 11.8652 1.70752C10.2052 1.70752 8.86523 3.04752 8.86523 4.70752V10.7075C8.86523 12.3675 10.2052 13.7075 11.8652 13.7075ZM17.1652 10.7075C17.1652 13.7075 14.6252 15.8075 11.8652 15.8075C9.10524 15.8075 6.56523 13.7075 6.56523 10.7075H4.86523C4.86523 14.1175 7.58523 16.9375 10.8652 17.4275V20.7075H12.8652V17.4275C16.1452 16.9475 18.8652 14.1275 18.8652 10.7075H17.1652Z' fill='%230F345A' fill-opacity='0.5'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_77_3750'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E");
}

.audio-wrapper {
    width: 100%;
    max-width: 360px;
    display: flex;
    flex-direction: column;
    align-items: end;
}

.audio-message {
    display: flex;
    align-items: center;
    border-radius: 4px;
    background: #F5F7F9;
    padding: 12px 8px;
    width: 278px;
}

.btn-play {
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
}

.play-dot {
    width: 8px;
    height: 8px;
    background: #19D1B1;
    border-radius: 50%;
    margin: 0 12px;
    flex-shrink: 0;
}

.waveformplay {
    position: relative;
    flex: 1;
    height: 15px;
    cursor: pointer;
    background-repeat: no-repeat;
    background-position: left center;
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
    background: #19B3B5;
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

.timestamps {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #9B9B9B;
    margin-top: 6px;
    width: 278px;
}

.copy-btn {
    display: flex;
    justify-content: end;
    align-items: end;
}

.copy-icon {
    display: inline-block;
    width: 16px;
    height: 17px;
    /* matches your SVG's aspect ratio */
    background-image: url("data:image/svg+xml,%3Csvg%20version='1.1'%20id='Layer_1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20x='0px'%20y='0px'%20viewBox='0%200%20115.77%20122.88'%20style='enable-background:new%200%200%20115.77%20122.88'%20xml:space='preserve'%3E%3Cstyle%20type='text/css'%3E.st0%7Bfill-rule:evenodd;clip-rule:evenodd;%7D%3C/style%3E%3Cg%3E%3Cpath%20class='st0'%20d='M89.62,13.96v7.73h12.19h0.01v0.02c3.85,0.01,7.34,1.57,9.86,4.1c2.5,2.51,4.06,5.98,4.07,9.82h0.02v0.02%20v73.27v0.01h-0.02c-0.01,3.84-1.57,7.33-4.1,9.86c-2.51,2.5-5.98,4.06-9.82,4.07v0.02h-0.02h-61.7H40.1v-0.02%20c-3.84-0.01-7.34-1.57-9.86-4.1c-2.5-2.51-4.06-5.98-4.07-9.82h-0.02v-0.02V92.51H13.96h-0.01v-0.02c-3.84-0.01-7.34-1.57-9.86-4.1%20c-2.5-2.51-4.06-5.98-4.07-9.82H0v-0.02V13.96v-0.01h0.02c0.01-3.85,1.58-7.34,4.1-9.86c2.51-2.5,5.98-4.06,9.82-4.07V0h0.02h61.7%20h0.01v0.02c3.85,0.01,7.34,1.57,9.86,4.1c2.5,2.51,4.06,5.98,4.07,9.82h0.02V13.96L89.62,13.96z%20M79.04,21.69v-7.73v-0.02h0.02%20c0-0.91-0.39-1.75-1.01-2.37c-0.61-0.61-1.46-1-2.37-1v0.02h-0.01h-61.7h-0.02v-0.02c-0.91,0-1.75,0.39-2.37,1.01%20c-0.61,0.61-1,1.46-1,2.37h0.02v0.01v64.59v0.02h-0.02c0,0.91,0.39,1.75,1.01,2.37c0.61,0.61,1.46,1,2.37,1v-0.02h0.01h12.19V35.65%20v-0.01h0.02c0.01-3.85,1.58-7.34,4.1-9.86c2.51-2.5,5.98-4.06,9.82-4.07v-0.02h0.02H79.04L79.04,21.69z%20M105.18,108.92V35.65v-0.02%20h0.02c0-0.91-0.39-1.75-1.01-2.37c-0.61-0.61-1.46-1-2.37-1v0.02h-0.01h-61.7h-0.02v-0.02c-0.91,0-1.75,0.39-2.37,1.01%20c-0.61,0.61-1,1.46-1,2.37h0.02v0.01v73.27v0.02h-0.02c0,0.91,0.39,1.75,1.01,2.37c0.61,0.61,1.46,1,2.37,1v-0.02h0.01h61.7h0.02%20v0.02c0.91,0,1.75-0.39,2.37-1.01c0.61-0.61,1-1.46,1-2.37h-0.02V108.92L105.18,108.92z'/%3E%3C/g%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-size: contain;
    vertical-align: middle;
}

.check-icon {
    font-family: 'Satoshi-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 19.2px;
    margin: 0;
}


.pdfFile {
    width: 250px;
    border-radius: 10px;
    overflow: hidden;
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
    background: #F5F7F9;
}

.typing-indicator .bubble-animate {
    display: inline-flex;
    gap: 4px;
}

.typing-indicator .bubble-animate span {
    width: 5px;
    height: 5px;
    background: #18A2A5;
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
</style>
