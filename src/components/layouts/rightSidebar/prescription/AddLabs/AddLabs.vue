<template>
    <div class="addlabs">
        <div class="headerLabs">
            <span @click="$emit('close')">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M20 11H7.8L13.4 5.4L12 4L4 12L12 20L13.4 18.6L7.8 13H20V11Z" fill="white" />
                </svg>
            </span>
            <p>Add Labs</p>
        </div>
        <div class="input-icon-wrapper-labs">
            <span class="search-icon">
                <span class="search-icon-svg"></span>
            </span>
            <input type="text" placeholder="Search interactions" />
            <span class="filter-icon ms-3"></span>
        </div>

        <nav class="add-lab-tabs" role="tablist">
            <button v-for="tab in prescriptiontabs" :key="tab.value" style="width: 179px;"
                :class="['tab-btn-labs', { active: activeTab === tab.value }]" @click="activeTab = tab.value"
                :aria-selected="activeTab === tab.value" :tabindex="activeTab === tab.value ? 0 : -1" role="tab">
                {{ tab.label }}
            </button>
        </nav>

        <section class="tab-content-labs scrollable">
            <div v-if="activeTab === 'home-sempling'" role="tabpanel">
                <div v-for="item in filteredHome" :key="item.id" class="customTickRadio">
                    <label>
                        <input type="checkbox" />
                        <span></span>
                    </label>
                    <span class="item-name">{{ item.name }}</span>
                </div>
            </div>

            <div v-if="activeTab === 'packages'" role="tabpanel">
                <div v-for="item in filteredPackages" :key="item.id" class="customTickRadio">
                    <label>
                        <input type="checkbox" />
                        <span></span>
                    </label>
                    <span class="item-name">{{ item.name }}</span>
                </div>
            </div>
        </section>

        <div class="bottomButtonsPrescription">
            <button>Done</button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
const emit = defineEmits(['close'])
const activeTab = ref('home-sempling')
const search = ref('')

const prescriptiontabs = [
    { label: 'Home Sampling', value: 'home-sempling' },
    { label: 'Packages', value: 'packages' },
]

const homeSamples = [
    { id: 1, name: 'Complete blood count (CBC)' },
    { id: 2, name: 'Vitamin D Deficiency Test' },
    { id: 3, name: 'Glucose Tolerance Test' },
    { id: 4, name: 'Erythrocyte Sedimentation Rate (ESR)' },
    { id: 5, name: 'C-Reactive Protein (CRP)' },
    { id: 6, name: 'Liver Function Test (LFT)' },
    { id: 7, name: 'Renal Function Test (RFT)' },
    { id: 8, name: 'Lipid Profile (Cholesterol, HDL, LDL)' },
    { id: 9, name: 'Lipid Profile (Cholesterol, HDL, LDL)' },
    { id: 10, name: 'Lipid Profile (Cholesterol, HDL, LDL)' },
    { id: 11, name: 'Lipid Profile (Cholesterol, HDL, LDL)' },
]

const packages = [
    { id: 'A', name: 'Basic Health Package' },
    { id: 'B', name: 'Comprehensive Cardiac Package' },
    { id: 'C', name: 'Thyroid Panel Package' },
    { id: 'D', name: 'Diabetes Screening Package' }
]

const selectedHome = ref([])
const selectedPkg = ref([])

function toggleSelection(id, mode) {
    const list = mode === 'home' ? selectedHome : selectedPkg
    const idx = list.value.indexOf(id)
    if (idx > -1) list.value.splice(idx, 1)
    else list.value.push(id)
}

const filteredHome = computed(() => {
    return homeSamples.filter(item =>
        item.name.toLowerCase().includes(search.value.toLowerCase())
    )
})

const filteredPackages = computed(() => {
    return packages.filter(pkg =>
        pkg.name.toLowerCase().includes(search.value.toLowerCase())
    )
})

</script>

<style scoped>
.addlabs {
    position: absolute;
    width: 100%;
    height: 100%;
    background: #fff;
}

.headerLabs {
    padding: 0 20px;
    height: 60px;
    background: #0F345A;
    display: flex;
    align-items: center;
    gap: 16px;
    color: #fff;
}

.headerLabs p {
    color: #FFF;
    font-family: "Satoshi-Bold";
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 19.2px;
    margin: 0;
}

.headerLabs span {
    cursor: pointer;
}

.filter-icon {
    display: inline-block;
    width: 24px;
    height: 24px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 25 24' fill='none'%3E%3Cpath d='M11.5 21V15H13.5V17H21.5V19H13.5V21H11.5ZM3.5 19V17H9.5V19H3.5ZM7.5 15V13H3.5V11H7.5V9H9.5V15H7.5ZM11.5 13V11H21.5V13H11.5ZM15.5 9V3H17.5V5H21.5V7H17.5V9H15.5ZM3.5 7V5H13.5V7H3.5Z' fill='%2319B3B5'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.input-icon-wrapper-labs {
    display: flex;
    align-items: center;
    position: relative;
    width: 100%;
    padding: 20px;
}

.search-icon {
    position: absolute;
    left: 30px;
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

.input-icon-wrapper-labs input {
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

.add-lab-tabs {
    display: flex;
    padding-inline: 20px;
}

.tab-btn-labs {
    color: #758EA9;
    text-align: center;
    font-family: "Satoshi-Regular";
    font-size: 14px;
    font-style: normal;
    font-weight: 300;
    line-height: 19.2px;
    border: 1px solid #EBEEF3;
    background: #FFF;
    margin-left: -1px;
    width: 100%;
    height: 40px;
}

.tab-btn-labs.active {
    color: #19B3B5;
    background: #fff;
    font-weight: 600;
    box-shadow: 0px -3.096px 0px 0px #19B3B5 inset;
    background: #EBFEF7;
}

.tab-btn-labs:focus {
    outline: 0px solid #2563eb !important;
}

.tab-btn-labs:focus {
    outline: 2px solid #2563eb;
}

.tab-content-labs {
    padding-inline: 20px !important;
    overflow-y: auto;
    height: 68%;
}

.item-name {
    color: #0F345A;
    font-family: 'Satoshi-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.customTickRadio {
    display: flex;
    align-items: center;
    padding-block: 20px;
    border-bottom: 0.5px solid #E5E3E3;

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
            width: 22px;
            height: 22px;
            border: 2px solid #C4D0DE;
            border-radius: 50%;
            position: relative;
            margin-right: 8px;
        }

        /* checked state */
        input:checked+span {
            background: #0F345A;
            border-color: #0F345A;

            &::after {
                content: "";
                position: absolute;
                top: 50%;
                left: 50%;
                width: 25px;
                height: 22px;
                transform: translate(-50%, -50%);
                background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 25 24'%3E%3Cpath d='M6 12.2015L11 17L20 8.36276L18.59 7L11 14.2841L7.41 10.8484L6 12.2015Z' fill='%23FFFFFF'/%3E%3C/svg%3E");
                background-size: contain;
                background-repeat: no-repeat;
            }
        }
    }
}


.bottomButtonsPrescription {
    height: 60px;
    background: #FFF;
    box-shadow: 0px -4px 20px 0px rgba(195, 204, 216, 0.30);
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    text-align: center;
}

.bottomButtonsPrescription button {
    display: flex;
    width: 319px;
    height: 40px;
    padding: 16px 10px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    border-radius: 82.873px;
    background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
    color: #FFF;
    text-align: center;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    border: 0;
    line-height: 19.2px;
    margin-top: 10px;
    margin-left: auto;
    margin-right: auto;
}
</style>