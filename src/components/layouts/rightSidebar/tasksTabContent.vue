<template>
    <div class="tasksTabContainer">
        <div class="input-icon-wrapper">
            <span class="search-icon">
                <span class="search-icon-svg"></span>
            </span>
            <input type="text" placeholder="Search here" v-model="searchText" />
        </div>
    </div>

    <div class="task-card">
        <div class="card-header">
            <span class="bageclass" :class="status.toLowerCase().replace(' ', '-')">
                {{ status }}
            </span>
            <span class="dot-icon-horizontal"></span>
        </div>

        <!-- Title -->
        <h3 class="title">{{ title }}</h3>

        <!-- Timestamp -->
        <p class="timestamp">{{ timestamp }}</p>

        <!-- Description -->
        <p class="description">{{ description }}</p>

        <!-- Footer: avatars + names -->
        <div class="card-footer">
            <span class="user-icon"></span>
            <span class="assignees">
                {{ assignees.join(', ') }}
            </span>
        </div>
    </div>

    <div class="bottomButtonTask">
        <div class="transfer-container">
            <span class="calender-icon"></span>
            <span class="transfer-text">Calendar View</span>
        </div>
        <button @click="showModal">Create Task</button>
    </div>

    <!-- Modal with Form -->

    <CreateTaskModal :isModalVisible="isModalVisible" :handleOk="handleOk" :handleCancel="handleCancel"
        :confirmLoading="confirmLoading" :formData="formData" />

</template>
<script setup>
import { ref, reactive } from 'vue'
import {
    Button as AButton,
    Modal as AModal,
    Form as AForm,
    Input as AInput,
    DatePicker as ADatePicker,
    Select as ASelect
} from 'ant-design-vue'
import CreateTaskModal from '../../modals/createTaskModal.vue'
const isModalVisible = ref(false)
const confirmLoading = ref(false)
const formRef = ref(null)
const formData = reactive({
    title: '',
    description: '',
    dueDate: null,
    status: null,
    assignees: []
})

function showModal() {
    isModalVisible.value = true
}

function handleOk() {
    formRef.value
        .validateFields()
        .then(() => {
            confirmLoading.value = true
            // simulate API call
            setTimeout(() => {
                console.log('New Task:', { ...formData })
                confirmLoading.value = false
                isModalVisible.value = false
                formRef.value.resetFields()
            }, 800)
        })
        .catch(info => {
            console.log('Validation Failed:', info)
        })
}

function handleCancel() {
    isModalVisible.value = false
}
const searchText = ref('')
defineProps({
    /** task status */
    status: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    /** formatted date/time string */
    timestamp: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    /** array of assignee names */
    assignees: {
        type: Array,
        default: () => []
    }
})

</script>
<style scoped>
.tasksTabContainer {
    border-bottom: 1px solid #E1EBF4;
    margin-bottom: 14px;
    padding-bottom: 14px;
    padding-inline: 20px;
}

.input-icon-wrapper {
    display: flex;
    align-items: center;
    position: relative;
    width: 100%;
}

.search-icon {
    position: absolute;
    left: 12px;
    top: 55%;
    transform: translateY(-50%);
}

.search-icon-svg {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='16' viewBox='0 0 15 16' fill='none'%3E%3Cpath d='M14.7583 14.0726L11.925 11.2476C12.8392 10.0829 13.3352 8.64477 13.3333 7.16423C13.3333 5.84569 12.9423 4.55675 12.2098 3.46043C11.4773 2.3641 10.4361 1.50962 9.21789 1.00503C7.99972 0.500447 6.65927 0.368425 5.36607 0.62566C4.07286 0.882895 2.88497 1.51783 1.95262 2.45018C1.02027 3.38253 0.385336 4.57042 0.128101 5.86363C-0.129134 7.15683 0.00288854 8.49728 0.507473 9.71545C1.01206 10.9336 1.86654 11.9748 2.96287 12.7074C4.0592 13.4399 5.34813 13.8309 6.66667 13.8309C8.14722 13.8327 9.58538 13.3367 10.75 12.4226L13.575 15.2559C13.6525 15.334 13.7446 15.396 13.8462 15.4383C13.9477 15.4806 14.0567 15.5024 14.1667 15.5024C14.2767 15.5024 14.3856 15.4806 14.4872 15.4383C14.5887 15.396 14.6809 15.334 14.7583 15.2559C14.8364 15.1784 14.8984 15.0863 14.9407 14.9847C14.9831 14.8832 15.0048 14.7742 15.0048 14.6642C15.0048 14.5542 14.9831 14.4453 14.9407 14.3437C14.8984 14.2422 14.8364 14.15 14.7583 14.0726ZM1.66667 7.16423C1.66667 6.17532 1.95991 5.20862 2.50932 4.38638C3.05873 3.56413 3.83962 2.92327 4.75325 2.54483C5.66688 2.16639 6.67222 2.06738 7.64212 2.2603C8.61203 2.45323 9.50294 2.92943 10.2022 3.62869C10.9015 4.32796 11.3777 5.21887 11.5706 6.18878C11.7635 7.15868 11.6645 8.16401 11.2861 9.07765C10.9076 9.99128 10.2668 10.7722 9.44452 11.3216C8.62228 11.871 7.65558 12.1642 6.66667 12.1642C5.34059 12.1642 4.06882 11.6374 3.13114 10.6998C2.19345 9.76208 1.66667 8.49031 1.66667 7.16423Z' fill='%230F345A'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;
    display: inline-block;
    width: 15px;
    height: 16px;
}

.input-icon-wrapper input {
    width: 100%;
    height: 40px;
    padding: 10px 15px 10px 38px;
    border-radius: 40px;
    border: 1px solid #E1EBF4;
    background: #F5F7F9;
    outline: none;
    color: #758EA9;
    font-family: "Satoshi-Regular";
    font-size: 14px;
    font-weight: 400;
    line-height: 19.2px;
}

.task-card {
    padding: 16px;
    max-width: 320px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-radius: 16px;
    border: 1px solid #E1EBF4;
    margin: 0 20px;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.bageclass {
    display: inline-flex;
    padding: 4px 10px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 20px;
    font-family: 'Satoshi-Medium';
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-transform: uppercase;

    &.open-task {
        background: rgba(247, 163, 91, 0.10);
        color: #EB8464;
    }

    &.closed-task {
        background: rgba(25, 179, 181, 0.10);
        color: #19B3B5;
    }

    &.cancelled-task {
        background: rgba(218, 73, 73, 0.10);
        color: #DA4949;
    }
}

.dot-icon-horizontal {
    display: inline-block;
    width: 24px;
    height: 24px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M19.269 12C19.269 12.4125 19.1221 12.7656 18.8282 13.0592C18.5346 13.3531 18.1815 13.5 17.769 13.5C17.3565 13.5 17.0033 13.3531 16.7095 13.0592C16.4158 12.7656 16.269 12.4125 16.269 12C16.269 11.5875 16.4158 11.2344 16.7095 10.9408C17.0033 10.6469 17.3565 10.5 17.769 10.5C18.1815 10.5 18.5346 10.6469 18.8282 10.9408C19.1221 11.2344 19.269 11.5875 19.269 12ZM13.4997 12C13.4997 12.4125 13.3528 12.7656 13.059 13.0592C12.7653 13.3531 12.4122 13.5 11.9997 13.5C11.5872 13.5 11.2341 13.3531 10.9405 13.0592C10.6466 12.7656 10.4997 12.4125 10.4997 12C10.4997 11.5875 10.6466 11.2344 10.9405 10.9408C11.2341 10.6469 11.5872 10.5 11.9997 10.5C12.4122 10.5 12.7653 10.6469 13.059 10.9408C13.3528 11.2344 13.4997 11.5875 13.4997 12ZM7.73047 12C7.73047 12.4125 7.58364 12.7656 7.28997 13.0592C6.99614 13.3531 6.64297 13.5 6.23047 13.5C5.81797 13.5 5.46489 13.3531 5.17122 13.0592C4.87739 12.7656 4.73047 12.4125 4.73047 12C4.73047 11.5875 4.87739 11.2344 5.17122 10.9408C5.46489 10.6469 5.81797 10.5 6.23047 10.5C6.64297 10.5 6.99614 10.6469 7.28997 10.9408C7.58364 11.2344 7.73047 11.5875 7.73047 12Z' fill='%230F345A'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;
    cursor: pointer;
}


.menu-btn {
    background: none;
    border: none;
    padding: 4px;
    cursor: pointer;
}

.title {
    margin: 0;
    color: #0F345A;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.timestamp {
    margin: 0;
    color: #758EA9;
    font-family: 'Satoshi-Regular';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.description {
    margin: 0;
    color: #0F345A;
    font-family: 'Satoshi-Regular';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.card-footer {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: auto;
}

.user-icon {
    flex-shrink: 0;
}

.assignees {
    color: #758EA9;
    font-family: 'Satoshi-Regular';
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.user-icon {
    display: inline-block;
    width: 22px;
    height: 22px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22' fill='none'%3E%3Cpath d='M1.64844 17.6986V15.6606C1.64844 15.1882 1.77035 14.7666 2.01419 14.3958C2.25802 14.025 2.58367 13.7366 2.99113 13.5305C3.86226 13.1044 4.73822 12.7758 5.61898 12.5448C6.4999 12.314 7.46797 12.1986 8.52321 12.1986C9.5786 12.1986 10.5467 12.314 11.4274 12.5448C12.3084 12.7758 13.1844 13.1044 14.0555 13.5305C14.463 13.7366 14.7886 14.025 15.0325 14.3958C15.2763 14.7666 15.3982 15.1882 15.3982 15.6606V17.6986H1.64844ZM17.2315 17.6986V15.5478C17.2315 14.9462 17.0843 14.3727 16.7897 13.8275C16.495 13.2824 16.077 12.8146 15.5357 12.4243C16.1503 12.516 16.7339 12.6578 17.2863 12.8499C17.8386 13.0421 18.3657 13.2692 18.8676 13.5312C19.3412 13.7839 19.7069 14.0817 19.9648 14.4247C20.2227 14.7675 20.3516 15.1419 20.3516 15.5478V17.6986H17.2315ZM8.52321 10.7177C7.64092 10.7177 6.88566 10.4036 6.25744 9.77536C5.62922 9.14698 5.3151 8.39165 5.3151 7.50936C5.3151 6.62707 5.62922 5.87181 6.25744 5.24359C6.88566 4.61521 7.64092 4.30103 8.52321 4.30103C9.4055 4.30103 10.1608 4.61521 10.7892 5.24359C11.4174 5.87181 11.7315 6.62707 11.7315 7.50936C11.7315 8.39165 11.4174 9.14698 10.7892 9.77536C10.1608 10.4036 9.4055 10.7177 8.52321 10.7177ZM16.4382 7.50936C16.4382 8.39165 16.1241 9.14698 15.4958 9.77536C14.8676 10.4036 14.1124 10.7177 13.2301 10.7177C13.1266 10.7177 12.995 10.7059 12.8352 10.6824C12.6753 10.6589 12.5436 10.6331 12.4404 10.6049C12.8018 10.1703 13.0797 9.68812 13.2738 9.15844C13.4679 8.62876 13.5649 8.07876 13.5649 7.50844C13.5649 6.93797 13.4659 6.39003 13.2679 5.86463C13.0699 5.33938 12.794 4.85584 12.4404 4.414C12.5719 4.36695 12.7035 4.33639 12.8352 4.32234C12.9668 4.30813 13.0984 4.30103 13.2301 4.30103C14.1124 4.30103 14.8676 4.61521 15.4958 5.24359C16.1241 5.87181 16.4382 6.62707 16.4382 7.50936ZM3.02321 16.3236H14.0232V15.6606C14.0232 15.4692 13.9753 15.2988 13.8795 15.1495C13.7839 15.0003 13.632 14.8698 13.4239 14.7581C12.6695 14.3692 11.8927 14.0744 11.0935 13.874C10.2944 13.6737 9.43758 13.5736 8.52321 13.5736C7.60899 13.5736 6.75228 13.6737 5.9531 13.874C5.15392 14.0744 4.37713 14.3692 3.62271 14.7581C3.41463 14.8698 3.26269 15.0003 3.1669 15.1495C3.0711 15.2988 3.02321 15.4692 3.02321 15.6606V16.3236ZM8.52321 9.34269C9.02738 9.34269 9.45897 9.16318 9.818 8.80415C10.177 8.44512 10.3565 8.01353 10.3565 7.50936C10.3565 7.00519 10.177 6.57359 9.818 6.21457C9.45897 5.85554 9.02738 5.67603 8.52321 5.67603C8.01904 5.67603 7.58745 5.85554 7.22842 6.21457C6.86939 6.57359 6.68988 7.00519 6.68988 7.50936C6.68988 8.01353 6.86939 8.44512 7.22842 8.80415C7.58745 9.16318 8.01904 9.34269 8.52321 9.34269Z' fill='%2319B3B5'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-size: contain;
    background-position: center;
}

.bottomButtonTask {
    width: 100%;
    position: absolute;
    bottom: 0;
    left: 0;
    height: 50px;
    flex-shrink: 0;
    background: #FFF;
    box-shadow: 0px -4px 20px 0px rgba(195, 204, 216, 0.30);
    display: flex;
    align-items: center;
}

.bottomButtonTask button {
    margin-inline: 10px;
    display: flex;
    border: 0;
    height: 32px;
    padding: 16px 10px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    border-radius: 82.873px;
    background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
    color: #FFF;
    text-align: center;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
}

.transfer-container {
    display: flex;
    height: 32px;
    padding: 16px 10px;
    justify-content: center;
    align-items: center;
    gap: 5px;
    border-radius: 82.873px;
    cursor: pointer;
    border: 1px solid #0F345A;
    margin-left: auto;
}

.transfer-text {
    color: #0F345A;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
}

.calender-icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 17 17' fill='none'%3E%3Cpath d='M4.51132 15.0731C4.17454 15.0731 3.88949 14.9564 3.65615 14.7231C3.42282 14.4898 3.30615 14.2047 3.30615 13.8679V4.94492C3.30615 4.60815 3.42282 4.32309 3.65615 4.08976C3.88949 3.85642 4.17454 3.73976 4.51132 3.73976H5.43432V2.32959H6.45999V3.73976H11.5113V2.32959H12.5113V3.73976H13.4343C13.7711 3.73976 14.0562 3.85642 14.2895 4.08976C14.5228 4.32309 14.6395 4.60815 14.6395 4.94492V13.8679C14.6395 14.2047 14.5228 14.4898 14.2895 14.7231C14.0562 14.9564 13.7711 15.0731 13.4343 15.0731H4.51132ZM4.51132 14.0731H13.4343C13.4857 14.0731 13.5327 14.0517 13.5753 14.0089C13.6181 13.9663 13.6395 13.9193 13.6395 13.8679V7.61159H4.30615V13.8679C4.30615 13.9193 4.32754 13.9663 4.37032 14.0089C4.41299 14.0517 4.45999 14.0731 4.51132 14.0731ZM4.30615 6.61159H13.6395V4.94492C13.6395 4.89359 13.6181 4.84659 13.5753 4.80392C13.5327 4.76114 13.4857 4.73976 13.4343 4.73976H4.51132C4.45999 4.73976 4.41299 4.76114 4.37032 4.80392C4.32754 4.84659 4.30615 4.89359 4.30615 4.94492V6.61159ZM8.97282 10.1244C8.8096 10.1244 8.67049 10.0669 8.55549 9.95192C8.4406 9.83703 8.38315 9.69792 8.38315 9.53459C8.38315 9.37137 8.4406 9.23226 8.55549 9.11726C8.67049 9.00237 8.8096 8.94492 8.97282 8.94492C9.13604 8.94492 9.27515 9.00237 9.39015 9.11726C9.50504 9.23226 9.56249 9.37137 9.56249 9.53459C9.56249 9.69792 9.50504 9.83703 9.39015 9.95192C9.27515 10.0669 9.13604 10.1244 8.97282 10.1244ZM6.30615 10.1244C6.14293 10.1244 6.00382 10.0669 5.88882 9.95192C5.77393 9.83703 5.71649 9.69792 5.71649 9.53459C5.71649 9.37137 5.77393 9.23226 5.88882 9.11726C6.00382 9.00237 6.14293 8.94492 6.30615 8.94492C6.46937 8.94492 6.60849 9.00237 6.72349 9.11726C6.83837 9.23226 6.89582 9.37137 6.89582 9.53459C6.89582 9.69792 6.83837 9.83703 6.72349 9.95192C6.60849 10.0669 6.46937 10.1244 6.30615 10.1244ZM11.6395 10.1244C11.4763 10.1244 11.3372 10.0669 11.2222 9.95192C11.1073 9.83703 11.0498 9.69792 11.0498 9.53459C11.0498 9.37137 11.1073 9.23226 11.2222 9.11726C11.3372 9.00237 11.4763 8.94492 11.6395 8.94492C11.8027 8.94492 11.9418 9.00237 12.0568 9.11726C12.1717 9.23226 12.2292 9.37137 12.2292 9.53459C12.2292 9.69792 12.1717 9.83703 12.0568 9.95192C11.9418 10.0669 11.8027 10.1244 11.6395 10.1244ZM8.97282 12.7398C8.8096 12.7398 8.67049 12.6823 8.55549 12.5673C8.4406 12.4524 8.38315 12.3133 8.38315 12.1501C8.38315 11.9868 8.4406 11.8476 8.55549 11.7328C8.67049 11.6178 8.8096 11.5603 8.97282 11.5603C9.13604 11.5603 9.27515 11.6178 9.39015 11.7328C9.50504 11.8476 9.56249 11.9868 9.56249 12.1501C9.56249 12.3133 9.50504 12.4524 9.39015 12.5673C9.27515 12.6823 9.13604 12.7398 8.97282 12.7398ZM6.30615 12.7398C6.14293 12.7398 6.00382 12.6823 5.88882 12.5673C5.77393 12.4524 5.71649 12.3133 5.71649 12.1501C5.71649 11.9868 5.77393 11.8476 5.88882 11.7328C6.00382 11.6178 6.14293 11.5603 6.30615 11.5603C6.46937 11.5603 6.60849 11.6178 6.72349 11.7328C6.83837 11.8476 6.89582 11.9868 6.89582 12.1501C6.89582 12.3133 6.83837 12.4524 6.72349 12.5673C6.60849 12.6823 6.46937 12.7398 6.30615 12.7398ZM11.6395 12.7398C11.4763 12.7398 11.3372 12.6823 11.2222 12.5673C11.1073 12.4524 11.0498 12.3133 11.0498 12.1501C11.0498 11.9868 11.1073 11.8476 11.2222 11.7328C11.3372 11.6178 11.4763 11.5603 11.6395 11.5603C11.8027 11.5603 11.9418 11.6178 12.0568 11.7328C12.1717 11.8476 12.2292 11.9868 12.2292 12.1501C12.2292 12.3133 12.1717 12.4524 12.0568 12.5673C11.9418 12.6823 11.8027 12.7398 11.6395 12.7398Z' fill='%230F345A'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
    cursor: pointer;
}
</style>