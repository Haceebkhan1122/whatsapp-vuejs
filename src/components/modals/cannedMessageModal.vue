<template>
  
  <a-modal :open="isModalVisibleCanned" :width="657" :footer="null"   @cancel="handleCancel"
       class="create-task-modal1"
    style="border-radius: 20px; overflow: hidden; padding-bottom: 0;">
    <a-form layout="vertical" :model="formData" ref="formRef" style="padding: 10px 6px;">
      <div class="">
        <h4 class="modal-title">Canned Messages</h4>
       <div v-for="(section, index) in cannedSections" :key="index">
      <h5>{{ section.title }}</h5>
      <ol class="cannedMsgList">
        <li v-for="(msg, idx) in section.messages" :key="idx">
          <div class="boxList">
            <p>{{ msg }}</p>
            <svg
              @click="selectMessage(msg)"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="19"
              viewBox="0 0 18 19"
              fill="none"
              style="cursor: pointer;"
            >
              <path
                d="M7.03135 14.4868L6.2251 13.6806L9.9376 9.96809L6.2251 6.25559L7.03135 5.44934L11.5501 9.96809L7.03135 14.4868Z"
                fill="#0F345A"
              />
            </svg>
          </div>
        </li>
      </ol>
      <hr class="hr" />
    </div>
         
      </div>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref } from 'vue'

defineProps([
  'isModalVisibleCanned',
   
  'handleCancel',
    
])

const formRef = ref(null)
const emit = defineEmits(['message-selected'])

const cannedSections = [
  {
    title: 'General Welcome & Greeting',
    messages: [
      "Hi there! 👋 Welcome to MeriSehat Support. My Name is Ali Haider, how can I assist you today?",
      "Hello! 😊 Thanks for reaching out to us. I’m here to help you with anything related to your health."
    ]
  },
  {
    title: 'Appointment Booking Help',
    messages: [
      "I can help you book an appointment. May I know which doctor or specialty you’re looking for?",
      "To proceed with booking, could you please share your preferred time and day?",
      "Thanks! Your appointment has been confirmed. You'll receive a reminder shortly before it begins."
    ]
  },
  {
    title: 'Vitals & Health Scan Help',
    messages: [
      "I can help you book an appointment. May I know which doctor or specialty you’re looking for?",
      "To proceed with booking, could you please share your preferred time and day?",
      "Thanks! Your appointment has been confirmed. You'll receive a reminder shortly before it begins."
    ]
  }
]

function selectMessage(msg) {
  emit('message-selected', msg)
}
</script>
<style scoped>
.create-task-modal1 h5 {
  color: #97A9BD;
font-family: "Satoshi-Medium";
font-size: 12px;
font-style: normal;
font-weight: 500;
line-height: 19.2px; /* 160% */
margin: 0;
}

.create-task-modal1 ol.cannedMsgList {
      padding-left: 15px;
}

.create-task-modal1 ol.cannedMsgList .boxList {
    display: flex;
    color: #000;
    font-family: "Satoshi-Regular";
    font-size: 12px;
    font-style: normal;
    font-weight: 300;
    line-height: 250%; /* 30px */
    justify-content: space-between;
}
.hr{border-top: 1px solid #E0E5EB; margin: 10px 0;}

.create-task-modal1 ol.cannedMsgList li p {
    margin: 0;
}

.create-task-modal1 ol.cannedMsgList li svg {}
.buttonsTask {
  display: flex;
  gap: 10px;
  justify-content: end;
  position: absolute;
  bottom: 0;
  right: 0;
}

.buttonsTask .btn01 {
  color: #0F345A;
  text-align: center;
  font-family: "Satoshi-Medium";
  background: #fff;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
  /* 137.143% */
  border-radius: 82.873px;
  border: 1px solid #0F345A;
  display: flex;
  width: 80px;
  height: 32px;
  padding: 16px 10px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.buttonsTask .btn02 {
  border: 0px;
  color: #FFF;
  text-align: center;
  font-family: "Satoshi-Medium";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
  /* 137.143% */
  border-radius: 82.873px;
  background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
  display: flex;
  height: 32px;
  padding: 16px 10px;
  justify-content: center;
  align-items: center;
  gap: 8px;
}

.create-task-modal .ant-modal-content {
  border-radius: 20px !important;
}
.ant-modal-content{padding: 10px!important;}
.create-task-modal {
  border-radius: 20px !important;

}

.form-control-modal.textarea {
  height: 90px !important;
  resize: none;
  padding: 12px;
}

.modal-title {
  color: #0F345A;
  font-family: 'Satoshi-Medium';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

.ant-form {
  max-width: 100%;
}

.field-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.borderRight {
  border-right: 1px solid #E1EBF4;
  padding-right: 20px;
}

.field-label {
  color: #0F345A;
  font-family: 'Satoshi-Regular';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  margin-bottom: 4px;
}

.form-control-modal::placeholder {
  color: #758EA9;
  font-family: "Satoshi-Regular";
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.form-control-modal {
  width: 100% !important;
  height: 40px !important;
  flex-shrink: 0 !important;
  border-radius: 8px !important;
  border: 1px solid #E1EBF4 !important;
  color: #758EA9 !important;
  font-family: "Satoshi-Regular" !important;
  font-size: 14px !important;
  font-style: normal !important;
  font-weight: 400 !important;
  line-height: normal;
}
</style>