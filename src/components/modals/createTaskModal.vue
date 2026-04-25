<template>
  <a-modal :open="isModalVisible" :width="657" :footer="null" @ok="handleOk" @cancel="handleCancel"
    :confirmLoading="confirmLoading" ok-text="Save" cancel-text="Cancel" class="create-task-modal"
    style="border-radius: 20px; overflow: hidden; padding-bottom: 0;">
    <a-form layout="vertical" :model="formData" ref="formRef" style="padding: 10px 6px;">
      <div class="mb-3">
        <h4 class="modal-title">Create Task</h4>
        <div class="d-flex justify-content-between gap-4 mt-4">
          <div class="field-container w-100 borderRight">
            <div>
              <label class="field-label">Task Title*</label>
              <input type="text" class="form-control-modal" v-model="formData.title" required
                placeholder="Enter task title" />
            </div>
            <b-row>
              <b-col cols="6">
                <div>
                  <label class="field-label">Date*</label>
                  <a-date-picker class="datePicker" v-model="formData.date" />
                </div>
              </b-col>
              <b-col cols="6">
                <div>
                  <label class="field-label">Time*</label>
                  <select class="form-control-modal" v-model="formData.time">
                    <option>Select Time</option>
                    <option>9</option>
                    <option>10</option>
                  </select>
                </div>
              </b-col>
            </b-row>
            <div>
              <label class="field-label">Task Details</label>
              <textarea class="form-control-modal textarea" v-model="formData.details" rows="3"
                placeholder="Enter details"></textarea>
            </div>
          </div>
          <div class="w-100 position-relative">
            <label class="field-label">Guests</label>
            <select class="form-control-modal" v-model="formData.guests">
              <option selected disabled>Add guests</option>
              <option>Ahmed Siddiqui</option>
              <option>Ibrahim Ali</option>
              <option>Sara Mustafa</option>
            </select>
            <div class="buttonsTask">
              <button class="btn01">Cancel</button>
              <button class="btn02">Create Task</button>
            </div>
          </div>
        </div>
      </div>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref } from 'vue'

defineProps([
  'isModalVisible',
  'handleOk',
  'handleCancel',
  'confirmLoading',
  'formData',
])
const formRef = ref(null)
</script>
<style scoped>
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
  font-size: 20px;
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