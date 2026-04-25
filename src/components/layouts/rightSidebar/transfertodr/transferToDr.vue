<template>
  <div class="transertodr">
    <div class="headerTransfer">
      <span @click="handleClick">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z"
            fill="white"
          />
        </svg>
      </span>
      <p>Transfer to {{ userTypeHeading || 'User' }}</p>
    </div>
    <div class="boxtd">
      <!-- @click="handleTransferClick" call this function here -->
      <div class="userProfile" style="cursor: pointer">
        <div class="uImg">
          <img :src="profiles[0]?.image" alt="profile image" class="img-fluid" />
        </div>
        <div class="userD">
          <h6>{{ profiles[0]?.name }}</h6>
          <p>
            {{ profiles[0]?.gender }} | {{ dayjs(profiles[0]?.birth_date).format('Do MMM, YYYY') }}
          </p>
        </div>
        <!-- <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                    d="M9.37505 18.0002L8.30005 16.9252L13.25 11.9752L8.30005 7.0252L9.37505 5.9502L15.4 11.9752L9.37505 18.0002Z"
                    fill="#0F345A" />
            </svg>
        </div> -->
      </div>
      <!-- <h4 class="viewtext">* To view all family members click card above</h4> -->

      <!-- Transfer form -->
      <form @submit.prevent="handleClickselectdr">
        <!-- Reason for visit -->
        <div class="form-group mb-3">
          <label>Reason for visit*</label>
          <select v-model="form.reason" class="form-control selectBox">
            <option disabled value="">Select Reason</option>
            <option v-for="reason in reasons" :key="reason.title" :value="reason.title">
              {{ reason.title }}
            </option>
          </select>
        </div>

        <!-- Allergies -->
        <div class="form-group mb-3">
          <label>Allergies</label>
          <textarea
            v-model="form.allergies"
            class="form-control"
            placeholder="Allergies"
          ></textarea>
        </div>

        <!-- Checkboxes -->
        <div class="form-group mb-3">
          <div class="reasonBoxes">
            <input type="checkbox" id="highpriority" v-model="form.isHighPriority" />
            <label for="highpriority">High priority</label>
          </div>
          <div class="reasonBoxes">
            <input type="checkbox" id="followup" v-model="form.isFollowup" />
            <label for="followup">Followup Visit</label>
          </div>
          <div class="reasonBoxes">
            <input type="checkbox" id="condition" v-model="form.isConditionImproved" />
            <label for="condition">Has the condition Improved?</label>
          </div>
          <div class="reasonBoxes">
            <input type="checkbox" id="consultation" v-model="form.isConsultationHelpful" />
            <label for="consultation">Was the last consultation helpful?</label>
          </div>
        </div>

        <!-- Select user -->
        <div class="form-group mb-3">
          <select v-model="form.selectedUser" class="form-control selectBox">
            <option disabled value="">Select {{ userTypeHeading }}</option>
            <option v-for="user in usersList" :key="user.value" :value="user.value">
              {{ user.label }}
            </option>
          </select>
        </div>

        <!-- Bottom button -->
        <div class="bottomBtn">
          <button type="button" @click="openPatientTransferModal">Transfer</button>
        </div>
      </form>
    </div>
  </div>

  <SelectUser
    v-if="showSelectUser"
    :whatsapp_user_id="props.whatsapp_user_id"
    @select-user="handleSelectedUser"
  />
  <SelectDr v-if="selecttransfertodr.showSelectTransferToDr" />
  <NewPatientTransfer
    :isModalVisible="isModalVisible"
    :handleOk="handleOk"
    :handleCancel="handleCancel"
    :confirmLoading="confirmLoading"
    :formPayload="form"
    :profiles="profiles"
    @confirm-transfer="handlePatientTransferConfirm"
  />

</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import { getProfile } from '@/services/profileApi'
import { useTransferToDr, useSelectTransferToDr } from '@/stores/aiResponse'
import { assignToOtherUser } from '@/services/generalApis'
import ENDPOINTS from '@/services/endpoints'
import { dayjs } from 'element-plus'
import API from '@/services/httpService'
import SelectUser from './selectUser.vue'
import NewPatientTransfer from '@/components/modals/newPatientTransfer.vue'
import SelectDr from '@/components/layouts/rightSidebar/transfertodr/selectDr.vue'

const profiles = ref([])
const loading = ref(false)
const error = ref(null)
const isModalVisible = ref(false)
const selectedProfile = ref(false)
const showSelectUser = ref(false)
const transfertodr = useTransferToDr()
const selecttransfertodr = useSelectTransferToDr()
const reasons = ref([])

const props = defineProps({
  whatsapp_user_id: {
    type: [String, Number],
    required: true,
  },
})

onMounted(async () => {
  loading.value = true
  try {
    const response = await getProfile(props.whatsapp_user_id)
    if (response.status === 200 && response.data?.data) {
      console.log(response.data.data, 'response data')
      profiles.value = [response.data.data]
    }
  } catch (err) {
    error.value = err.message || 'Failed to load profiles'
  } finally {
    loading.value = false
  }
})

function handleSelectedUser(profile) {
  if (profile) {
    selectedProfile.value = profile // save selected profile
    showSelectUser.value = false // close modal after selection
    console.log('Selected Profile:', profile)
  } else {
    showSelectUser.value = false
  }
}

const handleCancel = ()  =>{
  isModalVisible.value = false
}

const handleClick = () => {
  transfertodr.closeTransferDr()
}
const handleTransferClick = () => {
  showSelectUser.value = true
}

const getReasonVisitList = async () => {
  try {
    const response = await API.get(`${ENDPOINTS.GET_REASON_FOR_VISITS}`)
    if (response?.status == 200) {
      reasons.value = response.data?.reasons || []
    }
  } catch (error) {
    console.error('❌ Error fetching reasons:', error)
  }
}

onMounted(() => {
  getReasonVisitList()
})

// Form state
const form = ref({
  selectedUser: '',
  reason: '',
  allergies: '',
  isHighPriority: true,
  isFollowup: false,
  isConditionImproved: false,
  isConsultationHelpful: false,
})

function openPatientTransferModal() {
  isModalVisible.value = true
}

// Called when modal confirms transfer
const handlePatientTransferConfirm = async (isConfirmChecked) => {
  const payload = {
    other_user_id: form.value.selectedUser,
    whatsapp_user_id: props.whatsapp_user_id,
    reason: form.value.reason,
    allergies: form.value.allergies,
    is_high_priority: form.value.isHighPriority ? 1 : 0,
    is_followup_visit: form.value.isFollowup ? 1 : 0,
    has_the_condition_improved: form.value.isConditionImproved ? 1 : 0,
    was_the_last_consultation_helpful: form.value.isConsultationHelpful ? 1 : 0,
    is_confirm: isConfirmChecked ? 1 : 0,
  }
  try {
    await assignToOtherUser(payload)
    isModalVisible.value = false
  } catch (error) {
    console.error('Transfer API error:', error)
  }
}

// 👇 Extract users list with type
const usersList = computed(() => {
  return (
    transfertodr.transferData?.users?.map((user) => ({
      label: user.name,
      value: user.id,
      type: user.user_type,
    })) || []
  )
})

// 👇 Get heading based on first user_type
const userTypeHeading = computed(() => {
  if (!usersList.value.length) return ''
  return usersList.value[0].type === 'agent' ? 'Agents' : 'Doctors'
})
</script>

<style scoped>
.reasonBoxes {
  position: relative;
  margin-bottom: 10px;
}

.reasonBoxes label {
  padding-left: 27px;
}

.reasonBoxes input {
  position: absolute;
  left: 0;
  width: 100%;
  z-index: 999;
  opacity: 0;
  height: 100%;
  top: 0;
}

.reasonBoxes input + label {
  color: #000;
  font-family: 'Satoshi-Regular';
  font-size: 14px !important;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.reasonBoxes input + label:before {
  content: '';

  width: 24px;
  height: 24px;
  position: absolute;
  left: 0;
  top: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_247_6941)'%3E%3Cpath d='M19 5V19H5V5H19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z' fill='%2397A9BD'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_247_6941'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E");
}

.reasonBoxes input:checked + label:before {
  content: '';
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_224_18718)'%3E%3Cpath d='M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z' fill='%2319B3B5'/%3E%3Cpath d='M16.5802 7.58008L17.9902 9.00008L9.99023 17.0001L5.99023 13.0101L7.41023 11.6001L9.99023 14.1701L16.5802 7.58008Z' fill='white'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_224_18718'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E");
}

.boxtd {
  padding: 20px;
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
  border: 1px solid #19b3b5;
  width: 0100%;
}

.userProfile .uImg {
  width: 60px;
  height: 60px;
  aspect-ratio: 1/1;
}

.userProfile .uImg img {
  width: 100%;
  height: 100%;
  border-radius: 100px;
}

.userProfile .userD {
  width: 176px;
}

h4.viewtext {
  color: #758ea9;
  font-family: 'Satoshi-Regular';

  font-size: 12px;
  font-style: italic;
  font-weight: 400;
  line-height: normal;
}

.userProfile .userD h6 {
  color: #0f345a;
  font-family: 'Satoshi-Medium';
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
  /* 120% */
  margin-bottom: 2px;
}

.userProfile .userD p {
  color: #758ea9;
  font-family: 'Satoshi-Regular';
  font-size: 12px;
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
  outline: none;
}

.boxtd form select:focus {
    outline: none;
    box-shadow: none;
}

.boxtd form textarea:focus {
    outline: none;
    box-shadow: none;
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

.bottomBtn button {
  display: flex;
  width: 319px;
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
  /* 137.143% */
  margin-top: 10px;
  margin-left: auto;
  margin-right: auto;
}
</style>
