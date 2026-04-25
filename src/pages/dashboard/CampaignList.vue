<template>
    <div class="campaign-container">
        <div class="header-container">

            <div class="d-flex align-items-center gap-2">
                <span class="campaignIcon"></span>
                <h1 class="campaign-title">Campaign List</h1>
            </div>
            <!-- Toolbar -->
            <div class="campaign-toolbar">
                <div class="input-icon-wrapper">
                    <span class="search-icon">
                        <span class="search-icon-svg"></span>
                    </span>
                    <input type="text" placeholder="Search here" v-model="searchText" />
                </div>
                <div class="actions">
                    <span class="whatsApp-icon-group">
                        <span class="whatsApp-icon"></span>
                    </span>
                    <span class="mailIcon"></span>
                    <span class="chaticon"></span>
                </div>
            </div>
        </div>

        <!-- Table -->
        <div class="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Dialer Name</th>
                        <th>Status</th>
                        <th>Dialer Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Created By</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="row in pagedData" :key="row.id">
                        <td>{{ row.dialerName }}</td>
                        <td>
                            <span v-if="row.status === 'Running'" class="status">
                                {{ row.status }}
                            </span>
                            <span v-else class="stopped">
                                {{ row.status }}
                            </span>
                        </td>
                        <td>{{ row.dialerType }}</td>
                        <td>{{ row.startDate }}</td>
                        <td>{{ row.endDate }}</td>
                        <td>{{ row.createdBy }}</td>
                        <td>
                            <span class="dotIcon"></span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- Pagination and Create -->
        <div class="campaign-footer">
            <div class="pagination">
                <span>{{ start }}-{{ end }} of {{ filteredData.length }}</span>
                <span @click="prevPage" :disabled="currentPage === 1" class="arrowIcon arrowIcon--left"></span>
                <span @click="nextPage" :disabled="end >= filteredData.length" class="arrowIcon"></span>
            </div>
            <button class="btn create-btn">CREATE CAMPAIGN</button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchText = ref('')
const currentPage = ref(1)
const pageSize = 5

const tableData = ref(Array.from({ length: 600 }, (_, i) => ({
    id: i + 1,
    dialerName: 'Noman',
    status: i == 4 ? 'Stopped' : "Running",
    dialerType: 'Progressive',
    startDate: '12/05/2025',
    endDate: '12/05/2025',
    createdBy: 'MS Administrator',
})))

const filteredData = computed(() => {
    const txt = searchText.value.toLowerCase()
    return tableData.value.filter(
        (r) =>
            r.dialerName.toLowerCase().includes(txt) ||
            r.status.toLowerCase().includes(txt) ||
            r.createdBy.toLowerCase().includes(txt)
    )
})

const pagedData = computed(() => {
    const startIdx = (currentPage.value - 1) * pageSize
    return filteredData.value.slice(startIdx, startIdx + pageSize)
})

const start = computed(() => (currentPage.value - 1) * pageSize + 1)
const end = computed(() => Math.min(currentPage.value * pageSize, filteredData.value.length))

function prevPage() {
    if (currentPage.value > 1) currentPage.value--
}

function nextPage() {
    if (end.value < filteredData.value.length) currentPage.value++
}
</script>

<style scoped>
.campaign-container {
    height: 100%;
    width: 100%;
    background: #fff;
    box-shadow: 0px 3px 15px 0px rgba(0, 40, 85, 0.10);
    position: relative;
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 20px;
    border-bottom: 1px solid #D9D9D9;
}

.campaignIcon {
    display: inline-block;
    width: 24px;
    height: 24px;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'><path d='M17.9616 12.75V11.25H21.5771V12.75H17.9616ZM19.1038 19.4807L16.2116 17.3115L17.1231 16.1155L20.0153 18.2845L19.1038 19.4807ZM17.0846 7.84621L16.1731 6.64996L19.0653 4.48071L19.9771 5.67696L17.0846 7.84621ZM5.2501 18.4807V14.577H4.23085C3.73218 14.577 3.30626 14.4003 2.9531 14.047C2.59976 13.6938 2.4231 13.2679 2.4231 12.7692V11.2307C2.4231 10.732 2.59976 10.3061 2.9531 9.95296C3.30626 9.59963 3.73218 9.42296 4.23085 9.42296H8.09635L12.5771 6.74996V17.25L8.09635 14.577H6.7501V18.4807H5.2501ZM11.0771 14.5847V9.41521L8.5116 10.923H4.23085C4.15401 10.923 4.08351 10.955 4.01935 11.0192C3.95518 11.0834 3.9231 11.1539 3.9231 11.2307V12.7692C3.9231 12.846 3.95518 12.9165 4.01935 12.9807C4.08351 13.0449 4.15401 13.077 4.23085 13.077H8.5116L11.0771 14.5847ZM13.9616 15.1192V8.88071C14.3539 9.23588 14.6699 9.6833 14.9096 10.223C15.1494 10.7628 15.2693 11.3551 15.2693 12C15.2693 12.6448 15.1494 13.2371 14.9096 13.777C14.6699 14.3166 14.3539 14.764 13.9616 15.1192Z' fill='%230F345A'/></svg>");
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
}


.campaign-title {
    color: #0F345A;
    font-family: 'Satoshi-Medium';
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
    margin: 0;
}

.campaign-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 18px;
}

.input-icon-wrapper {
    display: flex;
    align-items: center;
    position: relative;
    width: 320px;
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

.actions {
    display: flex;
    align-items: center;
    gap: 11px;
}

.export-btn {
    display: flex;
    width: 76px;
    height: 40px;
    padding: 6px 7px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 50px;
    border: 1px solid #19B3B5;
    background: #FFF;
    color: #19B3B5;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.14px;
}

.downloadIcon {
    display: inline-block;
    width: 30px;
    height: 30px;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none'><path d='M15 19.7356L9.66344 14.3991L10.9809 13.0434L14.0625 16.125V5.625H15.9375V16.125L19.0191 13.0434L20.3366 14.3991L15 19.7356ZM7.88469 24.375C7.25323 24.375 6.71875 24.1562 6.28125 23.7188C5.84375 23.2812 5.625 22.7468 5.625 22.1153V18.7259H7.5V22.1153C7.5 22.2116 7.5401 22.2997 7.62031 22.3797C7.70031 22.4599 7.78844 22.5 7.88469 22.5H22.1153C22.2116 22.5 22.2997 22.4599 22.3797 22.3797C22.4599 22.2997 22.5 22.2116 22.5 22.1153V18.7259H24.375V22.1153C24.375 22.7468 24.1562 23.2812 23.7188 23.7188C23.2812 24.1562 22.7468 24.375 22.1153 24.375H7.88469Z' fill='%2319B3B5'/></svg>");
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
}

.chaticon {
    display: inline-block;
    width: 30px;
    height: 30px;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none'><path d='M7.8125 17.1875H17.1875V15.3125H7.8125V17.1875ZM7.8125 13.4375H22.1875V11.5625H7.8125V13.4375ZM7.8125 9.6875H22.1875V7.8125H7.8125V9.6875ZM3.125 26.2981V5.38469C3.125 4.75323 3.34375 4.21875 3.78125 3.78125C4.21875 3.34375 4.75323 3.125 5.38469 3.125H24.6153C25.2468 3.125 25.7812 3.34375 26.2188 3.78125C26.6562 4.21875 26.875 4.75323 26.875 5.38469V19.6153C26.875 20.2468 26.6562 20.7812 26.2188 21.2188C25.7812 21.6562 25.2468 21.875 24.6153 21.875H7.54812L3.125 26.2981ZM6.75 20H24.6153C24.7116 20 24.7997 19.9599 24.8797 19.8797C24.9599 19.7997 25 19.7116 25 19.6153V5.38469C25 5.28844 24.9599 5.20031 24.8797 5.12031C24.7997 5.0401 24.7116 5 24.6153 5H5.38469C5.28844 5 5.20031 5.0401 5.12031 5.12031C5.0401 5.20031 5 5.28844 5 5.38469V21.7309L6.75 20Z' fill='%2319B3B5'/></svg>");
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
}

.mailIcon {
    display: inline-block;
    width: 30px;
    height: 30px;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none'><path d='M13.666 13.1972L3.66602 6.80281V19.6153C3.66602 19.7276 3.70206 19.8198 3.77414 19.8919C3.84622 19.964 3.93841 20 4.0507 20H16.6226V21.875H4.0507C3.41924 21.875 2.88477 21.6562 2.44727 21.2188C2.00977 20.7812 1.79102 20.2468 1.79102 19.6153V5.38469C1.79102 4.75323 2.00977 4.21875 2.44727 3.78125C2.88477 3.34375 3.41924 3.125 4.0507 3.125H23.2813C23.9128 3.125 24.4473 3.34375 24.8848 3.78125C25.3223 4.21875 25.541 4.75323 25.541 5.38469V11.4903H23.666V6.80281L13.666 13.1972ZM13.666 11.25L23.4735 5H3.8582L13.666 11.25ZM23.666 26.8509C22.4112 26.8509 21.3403 26.4074 20.4532 25.5203C19.5661 24.6334 19.1226 23.5626 19.1226 22.3078V16.6828C19.1226 15.912 19.3866 15.2625 19.9148 14.7344C20.4429 14.2063 21.0924 13.9422 21.8632 13.9422C22.6338 13.9422 23.2832 14.2063 23.8113 14.7344C24.3395 15.2625 24.6035 15.912 24.6035 16.6828V22.3078H22.7285V16.6828C22.7285 16.4439 22.6439 16.2399 22.4748 16.0709C22.3058 15.9018 22.102 15.8172 21.8632 15.8172C21.6242 15.8172 21.4203 15.9018 21.2513 16.0709C21.0822 16.2399 20.9976 16.4439 20.9976 16.6828V22.3078C20.9976 23.0432 21.2584 23.6718 21.7801 24.1934C22.3017 24.7151 22.9304 24.9759 23.666 24.9759C24.4016 24.9759 25.0302 24.7151 25.5516 24.1934C26.0733 23.6718 26.3341 23.0432 26.3341 22.3078V17.3078H28.2091V22.3078C28.2091 23.5626 27.7656 24.6334 26.8785 25.5203C25.9916 26.4074 24.9208 26.8509 23.666 26.8509ZM3.66602 6.80281V5V20V6.80281Z' fill='%2319B3B5'/></svg>");
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
}

.dotIcon {
    display: inline-block;
    width: 24px;
    height: 24px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cg clip-path='url(%23clip0_67_380)'%3E%3Cpath d='M12 8C13.1 8 14 7.1 14 6C14 4.9 13.1 4 12 4C10.9 4 10 4.9 10 6C10 7.1 10.9 8 12 8ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10ZM12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18C14 16.9 13.1 16 12 16Z' fill='%2319B3B5'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='clip0_67_380'%3E%3Crect width='24' height='24' fill='white'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    cursor: pointer;
}

.whatsApp-icon-group {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    border-radius: 50%;
    background: #1BA710;
}

.whatsApp-icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23FFFFFF'><g clip-path='url(%23clip0_171_3589)'><path fill-rule='evenodd' clip-rule='evenodd' d='M8.14488 0C3.80735 0 0.290664 3.48948 0.290664 7.79437C0.290664 9.26672 0.702439 10.6438 1.41744 11.8188L0 16L4.3483 14.6184C5.47328 15.2353 6.76782 15.5878 8.14488 15.5878C12.4833 15.5878 16 12.0984 16 7.79348C16 3.48859 12.4833 0 8.14488 0ZM8.14488 14.282C6.81716 14.282 5.58004 13.8867 4.54746 13.2093L2.03465 14.0078L2.85102 11.5981C2.06784 10.5281 1.60583 9.2142 1.60583 7.79348C1.60673 4.21587 4.53939 1.305 8.14488 1.305C11.7504 1.305 14.6839 4.21587 14.6839 7.79348C14.6839 11.3711 11.7504 14.282 8.14488 14.282ZM11.8275 9.56493C11.6302 9.45811 10.6631 8.94002 10.4819 8.86703C10.3006 8.79404 10.1679 8.75576 10.027 8.94982C9.88618 9.14387 9.48427 9.57739 9.36316 9.70557C9.24116 9.83376 9.12363 9.84622 8.92627 9.73851C8.7298 9.63169 8.09195 9.39757 7.35094 8.69167C6.77499 8.14243 6.39731 7.47569 6.28786 7.27273C6.17841 7.06888 6.28786 6.96562 6.39103 6.87037C6.48433 6.78402 6.60006 6.64515 6.70502 6.53299C6.80908 6.42083 6.84586 6.33893 6.91763 6.20897C6.9894 6.079 6.9607 5.9615 6.91405 5.86002C6.8674 5.75854 6.50317 4.7651 6.35156 4.36008C6.19994 3.95594 6.03039 4.01558 5.91287 4.01113C5.79624 4.00757 5.66257 3.98531 5.5289 3.98086C5.39523 3.97552 5.17634 4.01736 4.98525 4.20964C4.79417 4.40191 4.2577 4.86391 4.22091 5.84311C4.18413 6.82141 4.86684 7.79437 4.96193 7.93057C5.05702 8.06676 6.26543 10.1889 8.27317 11.0613C10.2818 11.9337 10.2917 11.6675 10.6604 11.6479C11.0291 11.6284 11.8643 11.2109 12.0491 10.7524C12.2339 10.294 12.2483 9.89607 12.2016 9.81151C12.155 9.72694 12.0231 9.67175 11.8266 9.56493Z' fill='%23FFFFFF'/></g><defs><clipPath id='clip0_171_3589'><rect width='16' height='16' fill='white'/></clipPath></defs></svg>") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.table-wrapper {
    flex: 1;
    overflow: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
}

thead th {
    text-align: left;
    padding: 14px 19px;
    border-bottom: 1px solid #eaeaea;
    background: #F5F7F9;
    color: #000;
    font-feature-settings: 'liga' off, 'clig' off;
    font-family: 'Satoshi-Light';
    font-size: 14px;
    font-style: normal;
    font-weight: 300;
    line-height: 21px;
}

tbody td {
    padding: 20px 19px;
    border-bottom: 1px solid #f0f0f0;
    color: #000;
    font-feature-settings: 'liga' off, 'clig' off;
    font-family: 'Satoshi-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 21px;
}

.status {
    width: 70px;
    display: flex;
    padding: 4px 8px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 20px;
    background: rgba(27, 167, 16, 0.15);
    color: #1BA710;
    font-family: 'Satoshi-Medium';
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-transform: capitalize;
}

.stopped {
    width: 70px;
    display: flex;
    padding: 4px 8px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 20px;
    background: #9DA3A7;
    color: #FFFFFF;
    font-family: 'Satoshi-Medium';
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-transform: capitalize;
}

.customTickCheck {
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
            border: 2px solid #19B3B5;
            border-radius: 5px;
            position: relative;
            margin-right: 8px;
        }

        /* checked state */
        input:checked+span {
            background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
            border-color: #19B3B5;

            &::after {
                content: "";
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
}

.view-link {
    color: #19B3B5;
    font-feature-settings: 'liga' off, 'clig' off;
    font-family: 'Satoshi-Medium';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 21px;
    text-decoration-line: underline;
    text-decoration-style: solid;
    text-decoration-skip-ink: none;
    text-decoration-thickness: auto;
    text-underline-offset: auto;
    text-underline-position: from-font;
    cursor: pointer;
}

.campaign-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    position: absolute;
    bottom: 0;
    width: 100%;
    border-top: 1px solid #D9D9D9;
}

.pagination {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #000;
    font-feature-settings: 'liga' off, 'clig' off;
    font-family: 'Satoshi-Light';
    font-size: 16px;
    font-style: normal;
    font-weight: 300;
    line-height: 21px;
}

.arrowIcon {
    display: inline-block;
    width: 24px;
    height: 24px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M9.3748 18L8.2998 16.925L13.2498 11.975L8.2998 7.02495L9.3748 5.94995L15.3998 11.975L9.3748 18Z' fill='%230F345A'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    cursor: pointer;
}

.arrowIcon--left {
    transform: scaleX(-1);
}

.pagination button {
    background: none;
    border: none;
    font-size: 16px;
    cursor: pointer;
    color: #0f345a;
}

.create-btn {
    display: flex;
    width: 280px;
    height: 50px;
    padding: 16px 50px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    aspect-ratio: 28/5;
    border-radius: 82.873px;
    background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
    color: #FFF;
    text-align: center;
    font-family: 'Satoshi-Bold';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%;
    text-transform: uppercase;
    border: none;
}
</style>
