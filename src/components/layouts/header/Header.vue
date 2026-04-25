<template>
  <header class="navbar">
    <div class="navbar-left">
      <img :src="Logo" alt="" />
    </div>
    <div class="navbar-right" v-if="!route.path.includes('/login')">
      <div class="status">
        <span class="phone-icon"></span>
        <span class="status-text">CONNECTED</span>
      </div>
       <div class="d-flex justify-content-end align-items-center hk_dropdown" @click="unlockAudio">
    <b-dropdown right variant="light" :text="userProfileStore?.userProfileData?.name?.charAt(0)?.toUpperCase() || 'U'" class="user-dropdown">
      <b-dropdown-item @click="handleLogout">Logout</b-dropdown-item>
    </b-dropdown>
  </div>
    </div>
  </header>
</template>

<script setup>

import { onMounted, ref } from 'vue'
import Logo from '../../../assets/svg/msLogo.svg'
import WhatsAppIcon from '../../../assets/svg/whatsapp.svg'
import { ElNotification } from 'element-plus'
import echo from '@/websocket/echo' // ✅ Laravel Echo import
const chatMessages = ref([])
import ENDPOINTS from '@/services/endpoints'
import API from '@/services/httpService'
import { useChatStore } from '@/stores/chatStore'
import { useRoute, useRouter } from 'vue-router'
import Cookies from 'js-cookie';
import { useProfileStore } from '@/stores/userStore'
import { userLogout } from '@/services/generalApis'

const userProfileStore = useProfileStore();
const chatStore = useChatStore()

const route = useRoute()
const router = useRouter()
const notificationMap = {}
const notificationMessageCountMap = {}; 
let currentAudio = null;

const stopSocketAudio = () => {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
};

const assignChatToAgent = async (wa_id) => {
  try {
    const response = await API.post(ENDPOINTS.CHAT_ASSIGN, {
      whatsapp_user_id: wa_id,
    })

    if (response.status === 200) {
      await chatStore.fetchAllMessages()
    }
  } catch (error) {
    console.error('[Fetch Selected Chat Error]', error)
  }
}

const unlockAudio = async () => {
  return new Promise((resolve, reject) => {
    const audio = new Audio('/message.mp3'); // Use your correct path
    audio.play().then(() => {
      audio.pause(); // Immediately pause after play
      audio.currentTime = 0; // Reset to beginning
      console.log('🔓 Audio unlocked');
      resolve(); // Success
    }).catch((err) => {
      console.warn('🔒 Audio unlock failed:', err);
      reject(err); // Failed
    });
  });
};

function openNotification(payload) {
  const notifId = payload?.whatsapp_message_id;
  const userId = payload?.whatsapp_user_id;
  const messageType = payload?.message_type;

  // If already notified, update message count and return
  if (notificationMap[userId]) {
    notificationMessageCountMap[userId] = (notificationMessageCountMap[userId] || 1) + 1;

    const existingNotif = notificationMap[userId];
    const notifElement = existingNotif.$el || document.querySelector('.el-notification');

    if (notifElement) {
      const countElement = notifElement.querySelector('.notif-count');
      if (countElement) {
        countElement.textContent = `+${notificationMessageCountMap[userId]} messages`;
      } else {
        const msgDiv = notifElement.querySelector('.notif-msg');
        if (msgDiv) {
          const span = document.createElement('div');
          span.className = 'notif-count';
          span.style.fontSize = '11px';
          span.style.marginTop = '2px';
          span.style.color = '#FFF';
          span.textContent = `+${notificationMessageCountMap[userId]} messages`;
          msgDiv.parentNode.appendChild(span);
        }
      }
    }

    return; // Don't show another notification
  }

  // First time for this whatsapp_user_id
  notificationMessageCountMap[userId] = 1;

  const encodedPayload = encodeURIComponent(JSON.stringify(payload));
  const htmlmessage = `
    <div style="display: flex; gap: 10px; align-items: center">
      <img style="width: 30px; height: 30px;" src="${WhatsAppIcon}" alt="WhatsApp" />
      <div class="notif-text">
        <div style="
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          color: #FFF;
          font-family: 'Satoshi-Regular';
          font-size: 16px;
          font-weight: 300;">${payload?.name || ''}</div>
        <div class="notif-msg" style="
          overflow: hidden;
          color: #FFF;
          text-overflow: ellipsis;
          font-family: 'Satoshi-Regular';
          font-size: 12px;
          font-weight: 400;">${messageType && messageType.toLowerCase() === "text" ? (payload?.message || '') : 'Attachment'}</div>
        <div class="notif-count" style="
          font-size: 11px;
          color: #FFF;
          margin-top: 2px;">+1 message</div>
      </div>
    </div>
    <div style="margin-top: 22px; display: flex; gap: 8px;">
      <button onclick="window.rejectNotification('${userId}') "style="
      display: flex;
      width: 133px;
      height: 40px;
      justify-content: center;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
      border-radius: 82.873px;
      border: 1px solid #FFF;
      color: #FFF;
      background: transparent;
      text-align: center;
      font-family: 'Satoshi-Medium';
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 19.2px;">Reject</button>
      <button onclick="window.acceptNotification('${notifId}', '${encodedPayload}')" style="
      display: flex;
      width: 133px;
      height: 40px;
      padding: 16px 10px;
      justify-content: center;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
      border-radius: 82.873px;
      background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
      color: #FFF;
      text-align: center;
      font-family: 'Satoshi-Medium';
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 19.2px;
      border: none;">Accept</button>
    </div>
  `;

  const notif = ElNotification({
     duration: 5000,
    message: htmlmessage,
    dangerouslyUseHTMLString: true,
    onClose: () => {
      // Remove user from map when notification is manually closed
      delete notificationMap[userId];
      delete notificationMessageCountMap[userId];
    }
  });

  // Store by whatsapp_user_id to prevent duplicates
  notificationMap[userId] = notif;
}

onMounted(() => {
  const authToken = Cookies.get('authToken');

  if (!authToken) {
    console.log('⏹ No auth token found, skipping socket connection.');
    return;
  }

  console.log('📡 Attempting socket connection open msgs...');

  echo.channel(`chat`).listen('.message.sent', (e) => {
    const payload = e.message;

    // ✅ Allow if payload exists, even if message is null, as long as we have message_type
    if (!payload || (!payload.message && !payload.message_type)) return;

    // ✅ Stop any previously playing audio before playing new one
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (err) {
        console.warn('🔇 Failed to stop previous audio:', err);
      }
    }

    const audio = new Audio('/message.mp3');
    currentAudio = audio; // update reference
    audio.play().catch((err) => {
      console.warn('🔇 Audio play failed:', err);
    });

    if (payload) {
      openNotification(payload);
      chatMessages.value.push({
        text: payload.message_type && payload.message_type.toLowerCase() !== 'text'
          ? 'Attachment'
          : payload.message,
        time: payload.time,
      });
    }
  });

  echo.connector.socket.on('connect', () => {
    console.log('✅ Socket.IO connected open msgs!');
  });

  echo.connector.socket.on('connect_error', (err) => {
    console.error('❌ Socket.IO connection error open msgs:', err);
  });
});

window.rejectNotification = (id) => {
  if (notificationMap[id]) {
    notificationMap[id].close();
    delete notificationMap[id];
    delete notificationMessageCountMap[id]; // ✅ Reset message count
    stopSocketAudio(); // stop any playing socket audio

    const rejectAudio = new Audio('/messages.mp3');
    rejectAudio.play().catch((err) => {
      console.warn('🔇 Reject audio play failed:', err);
    });
  }
};

window.acceptNotification = (id, payloadEncoded) => {
  try {
    const payload = JSON.parse(decodeURIComponent(payloadEncoded));

    assignChatToAgent(payload?.whatsapp_user_id);
    stopSocketAudio(); // stop any playing socket audio

    const acceptAudio = new Audio('/notification_tone.mp3');
    acceptAudio.play().catch((err) => {
      console.warn('🔇 Accept audio play failed:', err);
    });

    if (notificationMap[payload?.whatsapp_user_id]) {
      notificationMap[payload?.whatsapp_user_id].close();
      delete notificationMap[payload?.whatsapp_user_id];
      delete notificationMessageCountMap[payload?.whatsapp_user_id]; // ✅ Reset message count
    }
  } catch (error) {
    console.error('❌ Failed to parse payload:', payloadEncoded, error);
  }
};

const handleLogout = async () => {
  try {
     const response = await userLogout();
     if(response?.status == 200){
      Cookies.remove('authToken');
      window.location.href = '/login'
     }
  } catch (error) {
    console.log(error)
  }
}


</script>

<style scoped>

.navbar {
  width: 100%;
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  border-bottom: 1px solid #ddd;
  background: #fff;
  box-shadow: 0px 3px 15px 0px rgba(0, 40, 85, 0.2);
}

.el-button {
  display: flex;
  width: 133px;
  height: 40px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border-radius: 82.873px;
  border: 1px solid #fff;
  color: red !important;
  text-align: center;
  font-family: 'Satoshi-Medium';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
}

.navbar-left {
  display: flex;
  align-items: center;
}

.logo {
  height: 30px;
  margin-right: 10px;
}

.logo-text {
  font-weight: bold;
  font-size: 18px;
  color: #666;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 15px;
}

.status {
  display: flex;
  width: 120px;
  height: 30px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 15px;
  border: 1px solid #01aff4;
  background: #fff;
  color: #19b3b5;
  font-family: 'Satoshi-Medium';
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

.phone-icon {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='19' height='18' viewBox='0 0 19 18' fill='none'%3E%3Cg clip-path='url(%23clip0_74_712)'%3E%3Ccircle cx='9.5' cy='9' r='9' fill='%2319B3B5' fill-opacity='0.1'/%3E%3Cpath d='M13.8766 14C12.7681 14 11.6544 13.7423 10.5356 13.2268C9.41686 12.7113 8.38897 11.9841 7.45191 11.0453C6.51495 10.1064 5.78873 9.07843 5.27324 7.96147C4.75775 6.84461 4.5 5.73191 4.5 4.62338C4.5 4.44525 4.55882 4.29681 4.67647 4.17809C4.79412 4.05936 4.94118 4 5.11765 4H7.03618C7.18471 4 7.31574 4.04848 7.42926 4.14544C7.54279 4.2423 7.615 4.36201 7.64588 4.50456L7.98309 6.23529C8.00642 6.39588 8.00152 6.53387 7.96838 6.64927C7.93515 6.76466 7.87554 6.86157 7.78956 6.94L6.43103 8.2625C6.64966 8.66289 6.89946 9.04167 7.18044 9.39882C7.46132 9.75588 7.76544 10.0969 8.09279 10.4219C8.41554 10.7448 8.75868 11.0446 9.12221 11.3213C9.48574 11.5981 9.87828 11.8556 10.2999 12.094L11.6199 10.7625C11.7119 10.6667 11.8234 10.5996 11.9543 10.561C12.085 10.5226 12.221 10.5132 12.3621 10.5328L13.9954 10.8654C14.144 10.9047 14.2652 10.9804 14.3591 11.0928C14.453 11.2051 14.5 11.3326 14.5 11.4751V13.3824C14.5 13.5588 14.4406 13.7059 14.3219 13.8235C14.2032 13.9412 14.0548 14 13.8766 14ZM6.01353 7.42765L7.06338 6.42309C7.08221 6.40799 7.09446 6.38725 7.10015 6.36088C7.10583 6.33451 7.1049 6.31 7.09735 6.28735L6.84162 4.97279C6.83407 4.9427 6.82088 4.9201 6.80206 4.905C6.78324 4.8899 6.75873 4.88235 6.72853 4.88235H5.47059C5.44794 4.88235 5.42907 4.8899 5.41397 4.905C5.39897 4.9201 5.39147 4.93897 5.39147 4.96162C5.42157 5.36358 5.48735 5.77191 5.58882 6.18662C5.6902 6.60142 5.83176 7.0151 6.01353 7.42765ZM11.1312 12.5113C11.5211 12.6931 11.9277 12.8321 12.3512 12.9282C12.7747 13.0243 13.1704 13.0814 13.5384 13.0996C13.561 13.0996 13.5799 13.092 13.595 13.0769C13.6101 13.0618 13.6176 13.0429 13.6176 13.0203V11.7828C13.6176 11.7526 13.6101 11.7281 13.595 11.7093C13.5799 11.6904 13.5573 11.6773 13.5272 11.6697L12.2919 11.4185C12.2693 11.411 12.2495 11.41 12.2325 11.4157C12.2155 11.4214 12.1976 11.4337 12.1787 11.4525L11.1312 12.5113Z' fill='%2319B3B5'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_74_712'%3E%3Crect width='18' height='18' fill='white' transform='translate(0.5)'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  display: block;
  width: 18px;
  height: 18px;
}

.profile-circle+ {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #e0f0f0;
  color: #333;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

</style>
