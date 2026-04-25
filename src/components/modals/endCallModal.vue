<template>
    <a-modal :visible="isModalVisible" :width="657" :footer="null" @ok="handleOk" @cancel="handleCancel" ok-text="Save"
        cancel-text="Cancel" class="create-task-modal newModal"
        style="border-radius: 20px; overflow: hidden; padding-bottom: 0; width: 470pxn">
        <div class="modalBox">
            <h4>End Call</h4>
            <div class="headerModal">
                <h4>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="5" fill="white" />
                        <rect width="24" height="24" rx="5" fill="#1BA710" fill-opacity="0.15" />
                        <g clip-path="url(#clip0_212_16839)">
                            <path fill-rule="evenodd" clip-rule="evenodd"
                                d="M12.1449 4C7.80735 4 4.29066 7.48948 4.29066 11.7944C4.29066 13.2667 4.70244 14.6438 5.41744 15.8188L4 20L8.3483 18.6184C9.47328 19.2353 10.7678 19.5878 12.1449 19.5878C16.4833 19.5878 20 16.0984 20 11.7935C20 7.48859 16.4833 4 12.1449 4ZM12.1449 18.282C10.8172 18.282 9.58004 17.8867 8.54746 17.2093L6.03465 18.0078L6.85102 15.5981C6.06784 14.5281 5.60583 13.2142 5.60583 11.7935C5.60673 8.21587 8.53939 5.305 12.1449 5.305C15.7504 5.305 18.6839 8.21587 18.6839 11.7935C18.6839 15.3711 15.7504 18.282 12.1449 18.282ZM15.8275 13.5649C15.6302 13.4581 14.6631 12.94 14.4819 12.867C14.3006 12.794 14.1679 12.7558 14.027 12.9498C13.8862 13.1439 13.4843 13.5774 13.3632 13.7056C13.2412 13.8338 13.1236 13.8462 12.9263 13.7385C12.7298 13.6317 12.092 13.3976 11.3509 12.6917C10.775 12.1424 10.3973 11.4757 10.2879 11.2727C10.1784 11.0689 10.2879 10.9656 10.391 10.8704C10.4843 10.784 10.6001 10.6452 10.705 10.533C10.8091 10.4208 10.8459 10.3389 10.9176 10.209C10.9894 10.079 10.9607 9.9615 10.914 9.86002C10.8674 9.75854 10.5032 8.7651 10.3516 8.36008C10.1999 7.95594 10.0304 8.01558 9.91287 8.01113C9.79624 8.00757 9.66257 7.98531 9.5289 7.98086C9.39523 7.97552 9.17634 8.01736 8.98525 8.20964C8.79417 8.40191 8.2577 8.86391 8.22091 9.84311C8.18413 10.8214 8.86684 11.7944 8.96193 11.9306C9.05702 12.0668 10.2654 14.1889 12.2732 15.0613C14.2818 15.9337 14.2917 15.6675 14.6604 15.6479C15.0291 15.6284 15.8643 15.2109 16.0491 14.7524C16.2339 14.294 16.2483 13.8961 16.2016 13.8115C16.155 13.7269 16.0231 13.6717 15.8266 13.5649H15.8275Z"
                                fill="#1BA710" />
                        </g>
                        <defs>
                            <clipPath id="clip0_212_16839">
                                <rect width="16" height="16" fill="white" transform="translate(4 4)" />
                            </clipPath>
                        </defs>
                    </svg>

                    {{props.userName}}
                </h4>
                <span>High Priority</span>
            </div>
            <div class="boxContent">

                <!-- ←— NEW: Reason for Visit dropdown —→ -->
                <a-form layout="vertical" :model="form" ref="formRef" class="reasonForm">
                   <a-form-item label="Reason for Visit*" name="reason" :rules="[{ required: true, message: 'Please select a reason' }]">
                    <a-select
                        v-model:value="form.reason"
                        placeholder="Select Reason"
                        style="width: 100%; height: 40px;"
                        dropdownClassName="reason-dropdown"
                    >
                        <a-select-option
                        v-for="opt in reasons"
                        :key="opt.title"
                        :value="opt.title"
                        >
                        {{ opt.title }}
                        </a-select-option>
                    </a-select>
                    </a-form-item>


                    <!-- conditional “specify” field when user picks “other” -->
                    <a-form-item v-if="form.reason === 'other'" label="Specify" name="specify"
                       :rules="[{ required: true, message: 'Please specify reason' }]">
                        <a-input v-model:value="form.specify" placeholder="Specify" />
                    </a-form-item>
                </a-form>
               <div class="customTickCheck">
                <label>
                    <input type="checkbox" v-model="form.isClosed" />
                    <span></span>
                </label>
                <span class="label-text">
                    Complaint closed. The customer is satisfied, and no further assistance is required at this time
                </span>
                </div>
                <button class="buttonDone" @click="handleProceed">Proceed</button>
            </div>
        </div>
    </a-modal>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useChatStore } from '@/stores/chatStore';
import ENDPOINTS from '@/services/endpoints';
import API from '@/services/httpService';
import { getProfile } from '@/services/profileApi';
import { getInteractions } from '@/services/generalApis';
import { useProfileStore } from '@/stores/userStore'
const userProfileStore = useProfileStore();
import Cookies from 'js-cookie';

const props = defineProps(['isModalVisible', 'handleOk', 'handleCancel', 'markAsClosedFunc', 'whatsappUserId', 'chatMessages', 'userName'])
const formRef = ref(null)
const chatStore = useChatStore();
const emit = defineEmits(['clearChatMessages'])

const form = reactive({
  reason: null,
  specify: '',
  isClosed: false // new field for checkbox
})

async function handleProceed() {
  try {
    await formRef.value.validate();

    const payload = {
      reason: form.reason,
      is_successfully_closed: form.isClosed,
      whatsapp_user_id: props.whatsappUserId,
    };

    const url = `${ENDPOINTS.MARK_AS_CLOSED}`;

    const response = await props.markAsClosedFunc(url, payload); // ✅ get response

    if (response.status === 200) {
      Cookies.set('emptysidebar', "1")
      getInteractions(null)
       userProfileStore.fetchUserIntractionFiles(null)
      emit('clearChatMessages'); 
      chatStore.fetchAllMessages();
    } else {
      console.warn('Unexpected status:', response.status);
    }

    props.handleOk(payload);
  } catch (err) {
    console.error('Validation or API error:', err);
  }
}

const reasons = ref([]);

const getReasonVisitList = async () => {
  try {
    const response = await API.get(`${ENDPOINTS.GET_REASON_FOR_VISITS}`);
    if (response?.status == 200) {
      reasons.value = response.data?.reasons || [];
    }
  } catch (error) {
    console.error('❌ Error fetching reasons:', error);
  }
};

onMounted(() => {
  getReasonVisitList();
});

</script>
<style scoped>
.modalBox h4 {
    color: #0f345a;
    font-family: 'Satoshi-Medium';
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.headerModal {
    display: flex;
    justify-content: space-between;
}

.headerModal h4 {
    display: flex;
    align-items: center;
    margin: 0;
    gap: 12px;
}

.headerModal span {
    display: flex;
    padding: 4px 8px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 20px;
    background: rgba(254, 144, 116, 0.2);
    color: #fe9074;
    font-family: 'Satoshi-Medium';
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-transform: uppercase;
}

.boxContent {
    margin-top: 20px;
}

.boxContent h6 {
    color: #0f345a;
    font-family: 'Satoshi-Regular';
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    text-transform: uppercase;
    margin-bottom: 8px;
}

.boxContent p {
    color: #758ea9;
    font-family: 'Satoshi-Regular';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    margin-bottom: 24px;
}

.buttonDone {
    display: flex;
    width: 139px;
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
    margin-right: 0px;
    text-transform: uppercase;
}

.create-task-modal.newModal .ant-modal-content {
    border-radius: 20px !important;
}

.create-task-modal.newModal {
    border-radius: 20px !important;
    width: 470px !important;
}

.customTickCheck {
    display: flex;
    align-items: flex-start;

    label {
        display: inline-flex;
        align-items: center;
        position: relative;
        cursor: pointer;

        /* hide native checkbox */
        input {
            position: absolute;
            opacity: 0;
            width: 0;
            height: 0;
        }

        /* the visible box */
        span {
            display: inline-block;
            width: 24px;
            height: 24px;
            border: 2px solid #19b3b5;
            border-radius: 5px;
            position: relative;
            margin-right: 8px;
        }

        /* checked state */
        input:checked+span {
            background:
                linear-gradient(270deg, rgba(24, 162, 165, 0.5) 0%, rgba(155, 249, 218, 0.5) 100%), #19b3b5;
            border-color: #19b3b5;

            &::after {
                content: '';
                position: absolute;
                top: 50%;
                left: 50%;
                width: 24px;
                height: 24px;
                transform: translate(-50%, -50%);
                background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 25 24'%3E%3Cpath d='M6 12.2015L11 17L20 8.36276L18.59 7L11 14.2841L7.41 10.8484L6 12.2015Z' fill='%23FFFFFF'/%3E%3C/svg%3E");
                background-size: contain;
                background-repeat: no-repeat;
            }
        }
    }

    .label-text {
        color: #000;
        font-family: 'Satoshi-Regular';
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: normal;
        margin-top: -3px;
    }
}


.reasonForm {
    margin: 16px 0;
}

.reasonForm .ant-form-item-label>label {
    color: #0F345A;
    font-family: 'Satoshi-Regular';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.reasonRadios {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.reasonRadio {
    font-size: 14px;
    line-height: 1.5;
}

.reasonForm .ant-input {
    border-radius: 8px;
    height: 40px;
}
</style>
