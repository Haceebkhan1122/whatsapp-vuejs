<template>
  <aside class="right-sidebar">
    <nav class="tabs" role="tablist">
      <button v-for="tab in tabs" :key="tab.value" :class="['tab-btn', { active: activeTab === tab.value }]"
        @click="activeTab = tab.value" :aria-selected="activeTab === tab.value"
        :tabindex="activeTab === tab.value ? 0 : -1" role="tab">
        {{ tab.label }}
      </button>
    </nav>

    <section class="tab-content scrollable">
      <div v-if="activeTab === 'profile'" class="profile-tab spacing1" role="tabpanel">
        <div class="search-bar">
          <input v-model="searchProfile" type="text" placeholder="Search profile" class="input"
            aria-label="Search profile" />
        </div>
        <div class="profileBox">
          <Profiles v-model:selectedProfile="selectedProfile" @open-profile-form="onCreateNew" :whatsapp_user_id="whatsapp_user_id" />
        </div>
      </div>

      <div v-if="activeTab === 'history'" class="history-tab " role="tabpanel">
        <div class="historyTabs">
          <History :whatsapp_user_id="whatsapp_user_id"/>
        </div>
      </div>

      <div v-if="activeTab === 'files'" class="files-tab" role="tabpanel">
        <div class="placeholder1">
          <Files />
        </div>
      </div>
    </section>
    <ProfileForm v-if="createProfile" :profile-data="selectedProfile" @close-form="onCloseForm" :whatsAppNumber="props.whatsAppNumber" :whatsapp_user_id="whatsapp_user_id" />
    <RightsideMenuContent :selectedIndex="selectedIndex" @close-tab01="selectedIndex = false" />
    <TransferToDr v-if="transfertodr.showTransferToDr" :whatsapp_user_id="whatsapp_user_id" />
    <Prescription v-if="prescription.showPrescription" />
    <AddMedicalHistory v-if="addMedicalHistoryS.showAddMedicalHistory" />
    <AiResponse v-if="aiReponse.showAiResponse" :messages="messages" :askToAiMessage="askToAiMessage" :loading="props.loading" />
  </aside>
  <RightsideMenu :selected-index="selectedIndex" @update:selected-index="selectedIndex = $event" />
</template>

<script setup>
import { ref, watch } from 'vue'
import SideMenu from '../sidebar/SideMenu.vue'
import ProfileForm from './profileForm.vue'
import Profiles from './profiles.vue'
import Files from './files.vue'
import History from './history.vue'
import RightsideMenu from './rightsideMenu.vue'
import RightsideMenuContent from './rightsideMenuContent.vue'
import { useAiResponseStore, useTransferToDr, usePrescription, useAddMedicalHistory } from '@/stores/aiResponse'
import TransferToDr from './transfertodr/transferToDr.vue'
import Prescription from './prescription/Prescription.vue'
import AddMedicalHistory from './addMedicaleHistory.vue'
import AiResponse from './aiReponse.vue'

const selectedProfile = ref({})

const props = defineProps({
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
  },
  whatsAppNumber:  { type: Number,  default: '' },
  whatsapp_user_id:  { type: Number,  default: '' },
})

// whenever the user clicks “Create New”
function onCreateNew() {
  selectedProfile.value = {}           // clear any old data
  createProfile.value   = true
}

// handle the child’s close-form event
function onCloseForm() {
  createProfile.value   = false        // hide the form
  selectedProfile.value = {}           // reset the payload
}

watch(selectedProfile, (val) => {
  console.log("✅ Parent selectedProfile updated:", val)
})

const addMedicalHis = useAddMedicalHistory()

const showAddMedicalHist = () => {
  addMedicalHis.openAddMedicalHistory()
}

const aiReponse = useAiResponseStore()
const transfertodr = useTransferToDr()
const prescription = usePrescription()
const addMedicalHistoryS = useAddMedicalHistory()

const createProfile = ref(false)
const selectedIndex = ref(null)

const selectIcon = (index) => {
  selectedIndex.value = index
}

const tabs = [
  { label: 'Profile', value: 'profile' },
  { label: 'History', value: 'history' },
  { label: 'Files', value: 'files' }
]

const activeTab = ref('profile')
const searchProfile = ref('')

</script>

<style scoped>
.spacing1 {
  padding: 0px 20px;
}

.profileBox {
  border-top: 1px solid #EBEEF3;
  padding-top: 20px;
  padding-bottom: 50px;
}

.right-sidebar {
  display: flex;
  flex-direction: column;
  width: 358px;
  height: 100vh;
  border-left: 1px solid #e2e8f0;
  background: #FFF;
  box-shadow: 0px 3px 15px 0px rgba(0, 40, 85, 0.10);
  padding: 0;
  position: relative;
}

.tabs {
  display: flex;

  padding-bottom: 0.5rem;
}

.tab-btn {
  color: #758EA9;
  text-align: center;
  font-family: "Satoshi-Regular";
  font-size: 14px;
  font-style: normal;
  font-weight: 300;
  line-height: 19.2px;
  padding: 20px 38px;
  border: 1px solid #EBEEF3;
  background: #FFF;
  margin-left: -1px;
}

.tab-btn.active {
  color: #19B3B5;
  background: #fff;
  font-weight: 600;
  box-shadow: 0px -3.096px 0px 0px #19B3B5 inset;
  background: #EBFEF7;
}

.tab-btn:focus {
  outline: 0px solid #2563eb !important;
}

.tab-btn:focus {
  outline: 2px solid #2563eb;
}

.tab-content {
  padding: 0px;
  flex: 1;
  overflow-y: auto;
  padding-top: 1rem;
}

.search-bar {
  margin-bottom: 1.5rem;
}

.input {
  width: 100%;
  display: flex;
  height: 40px;
  padding: 10px 15px;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
  border-radius: 40px;
  border: 1px solid #E1EBF4;
  background: #F5F7F9;
  color: #758EA9;
  font-family: "Satoshi-Regular";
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

.placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 3rem;
  gap: 1.25rem;
}
</style>
