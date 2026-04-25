<template>
    <div class="contact-container">
        <div class="d-flex justify-content-between">

            <!-- Tabs -->
            <div class="contact-tabs">
                <button :class="['tab', activeTab === 'contact' ? 'active' : '']" @click="activeTab = 'contact'">
                    Contact
                </button>
                <button :class="['tab', activeTab === 'account' ? 'active' : '']" @click="activeTab = 'account'">
                    Account
                </button>
            </div>

            <!-- Toolbar -->
            <div class="kb-toolbar">
                <div class="input-icon-wrapper">
                    <span class="search-icon">
                        <span class="search-icon-svg"></span>
                    </span>
                    <input type="text" placeholder="Search here" v-model="searchText" />
                </div>
                <div class="actions">
                    <button class="export-btn">
                        EXPORT
                    </button>
                    <span class="downloadIcon"></span>
                </div>
            </div>
        </div>

        <!-- Table -->
        <div class="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>
                            <div className="customTickCheck">
                                <label>
                                    <input type="checkbox" v-model="selectAll" @change="toggleSelectAll" />
                                    <span></span>
                                </label>
                            </div>
                        </th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Gender</th>
                        <th>Date of Birth</th>
                        <th>Salutation</th>
                        <th>Material Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="row in pagedData" :key="row.id">
                        <td>
                            <div className="customTickCheck">
                                <label>
                                    <input type="checkbox" :value="row.id" v-model="selectedRows" />
                                    <span></span>
                                </label>
                            </div>
                        </td>
                        <td>{{ row.firstName }}</td>
                        <td>{{ row.lastName }}</td>
                        <td>{{ row.gender }}</td>
                        <td>{{ row.dob }}</td>
                        <td>{{ row.salutation }}</td>
                        <td>{{ row.materialStatus }}</td>
                        <td>
                            <span class="view-link">View</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- Pagination and Create -->
        <div class="contact-footer">
            <div class="pagination">
                <span>{{ start }}-{{ end }} of {{ filteredData.length }}</span>
                <span @click="prevPage" :disabled="currentPage === 1" class="arrowIcon arrowIcon--left"></span>
                <span @click="nextPage" :disabled="end >= filteredData.length" class="arrowIcon"></span>
            </div>
            <button class="btn create-btn">CREATE CONTACT</button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('contact')
const searchText = ref('')
const selectedRows = ref([])
const selectAll = ref(false)
const currentPage = ref(1)
const pageSize = 5

const tableData = ref(Array.from({ length: 600 }, (_, i) => ({
    id: i + 1,
    firstName: 'Noman',
    lastName: 'Arsalan',
    gender: 'Male',
    dob: '12/4/2009',
    salutation: 'Mrs.',
    materialStatus: 'Quality Assurance',
})))

const filteredData = computed(() => {
    const txt = searchText.value.toLowerCase()
    return tableData.value.filter(
        (r) =>
            r.firstName.toLowerCase().includes(txt) ||
            r.lastName.toLowerCase().includes(txt) ||
            r.materialStatus.toLowerCase().includes(txt)
    )
})

const pagedData = computed(() => {
    const startIdx = (currentPage.value - 1) * pageSize
    return filteredData.value.slice(startIdx, startIdx + pageSize)
})

const start = computed(() => (currentPage.value - 1) * pageSize + 1)
const end = computed(() => Math.min(currentPage.value * pageSize, filteredData.value.length))

function toggleSelectAll() {
    if (selectAll.value) {
        selectedRows.value = pagedData.value.map((r) => r.id)
    } else {
        selectedRows.value = []
    }
}

function prevPage() {
    if (currentPage.value > 1) currentPage.value--
}

function nextPage() {
    if (end.value < filteredData.value.length) currentPage.value++
}
</script>

<style scoped>
.contact-container {
    height: 100%;
    width: 100%;
    background: #fff;
    box-shadow: 0px 3px 15px 0px rgba(0, 40, 85, 0.10);
    position: relative;
}

.contact-tabs {
    display: flex;
    border-bottom: 1px solid #eaeaea;
}

.tab {
    padding: 12px 24px;
    background: transparent;
    border: 1px solid #EBEEF3;
    border-bottom: none;
    cursor: pointer;
    font-weight: 500;
    color: #7a7a7a;
    width: 179px;
}

.tab.active {
    color: #19B3B5;
    background: #EBFEF7;
}

.kb-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 16px 0;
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

.icon {
    position: absolute;
    right: 8px;
    top: 50%;
    width: 16px;
    height: 16px;
    background-size: contain;
    background-repeat: no-repeat;
    transform: translateY(-50%);
}

.search-icon {
    background-image: url('/path/to/search.svg');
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

.contact-footer {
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
    /* 19.2px */
    text-transform: uppercase;
    border: none;
}
</style>
