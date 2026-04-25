<template>
  <div class="transertodr selectUser">
    <div class="headerTransfer">
      <span @click="emit('select-user', null)">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M20 11H7.8L13.4 5.4L12 4L4 12L12 20L13.4 18.6L7.8 13H20V11Z"
            fill="white"
          />
        </svg>
      </span>
      <p>Select User</p>
    </div>

    <!-- Search Bar -->
    <div class="search-bar fieldBox">
      <input
        v-model="searchProfile"
        type="text"
        placeholder="Search profile"
        class="input"
        aria-label="Search profile"
      />
    </div>

    <div v-if="loading">Loading...</div>

    <div class="boxMainUser" v-else>
      <div class="boxtd scrollable">
        <div
          class="userProfile"
          v-for="profile in filteredProfiles"
          :key="profile.id"
          @click="selectProfile(profile)"
          :class="{ selected: selectedProfile?.id === profile.id }"
        >
          <div class="reasonBoxes">
            <input
              type="radio"
              :value="profile.id"
              v-model="selectedProfileId"
              :id="'profile-' + profile.id"
              name="selectedProfile"
            />
            <label :for="'profile-' + profile.id"></label>
          </div>
          <div class="uImg">
            <img :src="profile.image" alt="profile image" class="img-fluid" />
          </div>
          <div class="userD">
            <h6>{{ profile.name }}</h6>
            <p>{{ profile.gender }} | {{ dayjs(profile?.birth_date).format('Do MMM, YYYY') }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="bottomBtn">
      <button type="button" :disabled="!selectedProfile" @click="confirmSelection">
        Done
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getProfile } from '@/services/profileApi'
import { dayjs } from 'element-plus'

const emit = defineEmits(['select-user'])
const props = defineProps({
  whatsapp_user_id: {
    type: [String, Number],
    required: true,
  },
})

const profiles = ref([])
const loading = ref(false)
const error = ref(null)
const searchProfile = ref('')
const selectedProfileId = ref(null)

const selectedProfile = computed(() =>
  profiles.value?.find((p) => p.id === selectedProfileId.value) || null
)

const filteredProfiles = computed(() => {
  if (!searchProfile.value) return profiles.value
  return profiles.value?.filter((p) =>
    p.name.toLowerCase().includes(searchProfile.value.toLowerCase())
  )
})

function selectProfile(profile) {
  selectedProfileId.value = profile.id
}

function confirmSelection() {
  if (selectedProfile.value) {
    emit('select-user', selectedProfile.value) // send selected profile to parent
  }
}

onMounted(async () => {
  loading.value = true
  try {
    const response = await getProfile(props.whatsapp_user_id)
    if (response.status === 200 && response.data?.data) {
      profiles.value = [response.data.data, ...(response.data.data.family_members || [])]
      if (profiles.value.length > 0) {
        selectedProfileId.value = profiles.value[0].id
      }
    }
  } catch (err) {
    error.value = err.message || 'Failed to load profiles'
  } finally {
    loading.value = false
  }
})
</script>   

<style scoped>
.fieldBox.search-bar {
  display: flex;
  align-items: center;
  gap: 15px;
  padding-left: 20px;
  padding-right: 20px;
  padding-top: 20px;
  border-bottom: 1px solid #ebeef3;
  padding-bottom: 20px;
  margin-bottom: 0;
}

.fieldBox.search-bar .input {
  width: 100%;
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

.fieldBox.search-bar .input:focus {
  border-color: #2563eb;
  outline: none;
}

.search-bar svg {
  width: 24px;
  height: 24px;
}

.selectUser .reasonBoxes {
  position: relative;
  margin-bottom: 0px;
}

.selectUser .reasonBoxes label {
  padding-left: 27px;
}

.selectUser .reasonBoxes input {
  position: absolute;
  left: 0;
  width: 100%;
  z-index: 999;
  opacity: 0;
  height: 100%;
  top: 0;
}

.selectUser .reasonBoxes input + label {
  color: #000;
  font-family: 'Satoshi-Regular';
  font-size: 14px !important;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.selectUser .reasonBoxes input + label:before {
  content: '';

  width: 24px;
  height: 24px;
  position: absolute;
  left: 0;
  top: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_247_6941)'%3E%3Cpath d='M19 5V19H5V5H19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z' fill='%2397A9BD'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_247_6941'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E");
}

.selectUser .reasonBoxes input:checked + label:before {
  content: '';
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_224_18718)'%3E%3Cpath d='M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z' fill='%2319B3B5'/%3E%3Cpath d='M16.5802 7.58008L17.9902 9.00008L9.99023 17.0001L5.99023 13.0101L7.41023 11.6001L9.99023 14.1701L16.5802 7.58008Z' fill='white'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_224_18718'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E");
}

.boxMainUser {
  padding: 20px;
}

.boxMainUser .boxtd {
  max-height: 500px;
  overflow-y: auto;
  padding: 0;
  margin-bottom: 20px;
}

.transertodr {
  position: absolute;
  width: 100%;
  height: 100%;
  background: #fff;
}

.headerTransfer {
  padding: 0 20px;
  height: 60px;
  background: #0f345a;
  display: flex;
  align-items: center;
  gap: 16px;
  color: #fff;
}

.headerTransfer p {
  color: #fff;
  font-family: 'Satoshi-Bold';
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 19.2px;
  /* 120% */
  margin: 0;
}

.headerTransfer span {
  cursor: pointer;
}

.userProfile {
  display: inline-flex;
  padding: 10px 20px;
  align-items: center;
  gap: 12px;
  border-radius: 16px;
  border: 1px solid #e1ebf4;
  width: 0100%;
  margin-bottom: 10px;
}

.userProfile .uImg {
  width: 60px;
  height: 60px;
}

.userProfile .uImg img {
  width: 100%;
  height: 100%;
  border-radius: 100px;
}

.selectUser .userProfile .userD {
  width: 150px;
}

h4.viewtext {
  color: #758ea9;
  font-family: 'Satoshi-Regular';

  font-size: 12px;
  font-style: italic;
  font-weight: 400;
  line-height: normal;
}

.selectUser .userProfile .userD h6 {
  color: #0f345a;
  font-family: 'Satoshi-Medium';
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
  /* 120% */
  margin-bottom: 2px;
}

.selectUser .userProfile .userD p {
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  margin: 0;
}

.boxtd form select {
  height: 42px;
  padding: 8px 12px;
  gap: 10px;
  flex-shrink: 0;
  align-self: stretch;
  border-radius: 8px;
  background: #e1ebf4;
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.boxtd form textarea {
  display: flex;
  height: 60px;
  padding: 8px 12px;
  align-items: flex-start;
  gap: 10px;
  border-radius: 8px;
  border: 1px solid #e1ebf4;
  resize: none;
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.boxtd form label {
  color: #0f345a;
  font-family: 'Satoshi-Regular';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.bottomBtn {
  height: 60px;
  background: #fff;
  box-shadow: 0px -4px 20px 0px rgba(195, 204, 216, 0.3);
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  text-align: center;
}

.selectUser .bottomBtn button {
  display: flex;
  width: 98px;
  height: 40px;
  padding: 16px 10px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 82.873px;
  background:
    linear-gradient(270deg, rgba(24, 162, 165, 0.5) 0%, rgba(155, 249, 218, 0.5) 100%), #19b3b5;
  color: #fff;
  text-align: center;
  font-family: 'Satoshi-Medium';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  border: 0;
  line-height: 19.2px;
  margin-top: 10px;
  margin-left: auto;
  margin-right: 20px;
  text-transform: uppercase;
}
</style>
