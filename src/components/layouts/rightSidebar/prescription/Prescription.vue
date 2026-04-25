<template>
    <div class="prescription">
        <div class="header-prescription">
            <span @click="handleClick">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                        d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z"
                        fill="white" />
                </svg>
            </span>
            <p>Prescription </p>
        </div>
        <nav class="tabs-prescripion" role="tablist">
            <button v-for="tab in prescriptiontabs" :key="tab.value" style="width: 179px;"
                :class="['tab-btn-prescription', { active: activeTab === tab.value }]" @click="activeTab = tab.value"
                :aria-selected="activeTab === tab.value" :tabindex="activeTab === tab.value ? 0 : -1" role="tab">
                {{ tab.label }}
            </button>
        </nav>

        <section class="tab-content-prescripion p-0">
            <div v-if="activeTab === 'medicines'" role="tabpanel">
                <div class="medicine-card">
                    <p class="medicine-title">Hydralazine</p>
                    <div class="d-flex align-items-center justify-content-between ">
                        <p class="medicine-description">10mg, 1+0+1, After Meal</p>
                        <div class="d-flex align-items-center gap-3">
                            <span class="delete-icon"></span>
                            <span class="edit-icon"></span>
                        </div>
                    </div>
                    <span class="medicine-button">6 Days</span>
                </div>
                <div class="medicine-card">
                    <p class="medicine-title">Hydralazine</p>
                    <div class="d-flex align-items-center justify-content-between ">
                        <p class="medicine-description">10mg, 1+0+1, After Meal</p>
                        <div class="d-flex align-items-center gap-3">
                            <span class="delete-icon"></span>
                            <span class="edit-icon"></span>
                        </div>
                    </div>
                    <span class="medicine-button">3 Days</span>
                </div>

                <div class="AddMedication">
                    <button @click="showAddMedication = true">Add Medication</button>
                </div>
            </div>

            <div v-if="activeTab === 'labs'" role="tabpanel">
                <div class="medicine-card">
                    <p class="medicine-title">Dr. Amin Ahmed</p>
                    <p class="medicine-description">Jun 3, 2025</p>
                    <div class="lab-content">
                        <div class="d-flex align-items-center gap-2">
                            <span class="info-icon"></span>
                            <span class="labs-title">Vitamin D Test</span>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <span class="info-icon"></span>
                            <span class="labs-title">Glucose Tolerance Test</span>
                        </div>
                    </div>
                </div>

                <div class="AddMedication">
                    <button @click="showAddLab = true">Add Lab</button>
                </div>
            </div>
        </section>

        <div class="bottomButtonsPrescription">
            <button>Share</button>
        </div>

    </div>
    <AddLabs v-if="showAddLab" @close="showAddLab = false" />
    <AddMedication v-if="showAddMedication" @close="showAddMedication = false" />
</template>
<script setup>
import { ref } from 'vue'
import AddLabs from './AddLabs/AddLabs.vue'
import AddMedication from './AddMedication/AddMedication.vue'
import { usePrescription } from '@/stores/aiResponse'
const activeTab = ref('medicines')
const showAddLab = ref(false)
const showAddMedication = ref(false)
const prescriptiontabs = [
    { label: 'Medicines', value: 'medicines' },
    { label: 'Labs', value: 'labs' },
]
const prescription = usePrescription()
const handleClick = () => {
    prescription.closePrescription()
}

</script>
<style scoped>
.prescription {
    position: absolute;
    width: 100%;
    height: 100%;
    background: #fff;
}

.header-prescription {
    padding: 0 20px;
    height: 60px;
    background: #0F345A;
    display: flex;
    align-items: center;
    gap: 16px;
    color: #fff;
}

.header-prescription p {
    color: #FFF;
    font-family: "Satoshi-Bold";
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 19.2px;
    margin: 0;
}

.header-prescription span {
    cursor: pointer;
}

.tabs-prescripion {
    display: flex;
    padding-bottom: 0.5rem;
}

.tab-btn-prescription {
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

.tab-btn-prescription.active {
    color: #19B3B5;
    background: #fff;
    font-weight: 600;
    box-shadow: 0px -3.096px 0px 0px #19B3B5 inset;
    background: #EBFEF7;
}

.tab-btn-prescription:focus {
    outline: 0px solid #2563eb !important;
}

.tab-btn-prescription:focus {
    outline: 2px solid #2563eb;
}

.tab-content-prescripion {
    padding: 0px !important;
    flex: 1;
    overflow-y: auto;
    padding-top: 1rem;
}

.medicine-card {
    display: flex;
    flex-direction: column;
    padding: 16px 20px;
    gap: 5px;
    align-self: stretch;
    border-radius: 15px;
    background: #FFF;
    box-shadow: 0px 4px 20px 0px rgba(15, 52, 90, 0.08);
    margin: 20px;
}

.medicine-title {
    color: #000;
    font-family: 'Satoshi-Medium';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    margin: 0;
}

.medicine-description {
    color: #8799AC;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    margin: 0;
}

.lab-content {
    display: flex;
    flex-direction: column;
    border-top: 0.5px solid #F0F0F0;
    margin-top: 12px;
    padding-top: 12px;
    gap: 17px;
}

.delete-icon {
    display: inline-block;
    width: 16px;
    height: 17px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='17' viewBox='0 0 16 17' fill='none'%3E%3Cpath d='M3.30775 16.9421C2.80908 16.9421 2.38308 16.7655 2.02975 16.4124C1.67658 16.059 1.5 15.633 1.5 15.1344V2.44212H0.5V0.942117H5V0.0576172H11V0.942117H15.5V2.44212H14.5V15.1344C14.5 15.6395 14.325 16.0671 13.975 16.4171C13.625 16.7671 13.1974 16.9421 12.6923 16.9421H3.30775ZM13 2.44212H3V15.1344C3 15.2242 3.02883 15.298 3.0865 15.3556C3.14417 15.4133 3.21792 15.4421 3.30775 15.4421H12.6923C12.7692 15.4421 12.8398 15.41 12.9038 15.3459C12.9679 15.2819 13 15.2114 13 15.1344V2.44212ZM5.404 13.4421H6.90375V4.44212H5.404V13.4421ZM9.09625 13.4421H10.596V4.44212H9.09625V13.4421Z' fill='%23FB8462'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.edit-icon {
    display: inline-block;
    width: 24px;
    height: 25px;
    background: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='25'%20viewBox='0%200%2024%2025'%20fill='none'%3E%3Cpath%20d='M5%2019.5H6.2615L16.498%209.2635L15.2365%208.002L5%2018.2385V19.5ZM3.5%2021V17.6155L16.6905%204.43075C16.8417%204.29342%2017.0086%204.18733%2017.1913%204.1125C17.3741%204.0375%2017.5658%204%2017.7663%204C17.9668%204%2018.1609%204.03558%2018.3488%204.10675C18.5368%204.17792%2018.7032%204.29108%2018.848%204.44625L20.0693%205.68275C20.2244%205.82758%2020.335%205.99425%2020.401%206.18275C20.467%206.37125%2020.5%206.55975%2020.5%206.74825C20.5%206.94942%2020.4657%207.14133%2020.397%207.324C20.3283%207.50683%2020.2191%207.67383%2020.0693%207.825L6.8845%2021H3.5ZM15.8562%208.64375L15.2365%208.002L16.498%209.2635L15.8562%208.64375Z'%20fill='%230F345A'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.info-icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    background: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%3E%3Cg%20clip-path='url(%23clip0_277_10262)'%3E%3Cpath%20d='M7.33301%204.66683H8.66634V6.00016H7.33301V4.66683ZM7.33301%207.3335H8.66634V11.3335H7.33301V7.3335ZM7.99967%201.3335C4.31967%201.3335%201.33301%204.32016%201.33301%208.00016C1.33301%2011.6802%204.31967%2014.6668%207.99967%2014.6668C11.6797%2014.6668%2014.6663%2011.6802%2014.6663%208.00016C14.6663%204.32016%2011.6797%201.3335%207.99967%201.3335ZM7.99967%2013.3335C5.05967%2013.3335%202.66634%2010.9402%202.66634%208.00016C2.66634%205.06016%205.05967%202.66683%207.99967%202.66683C10.9397%202.66683%2013.333%205.06016%2013.333%208.00016C13.333%2010.9402%2010.9397%2013.3335%207.99967%2013.3335Z'%20fill='%23FE8D74'/%3E%3C/g%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.labs-title {
    color: #313131;
    font-family: 'Satoshi-Regular';
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.medicine-button {
    display: flex;
    width: 52px;
    padding: 2px 8px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 15px;
    background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
    color: #FFF;
    font-family: 'Satoshi-Bold';
    font-size: 10px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    text-transform: uppercase;
    margin-top: 16px;
}

.AddMedication button {
    display: flex;
    width: 319px;
    height: 40px;
    padding: 16px 10px;
    justify-content: center;
    align-items: center;
    background: #FFF;
    gap: 8px;
    border-radius: 82.873px;
    border: 1px solid #19B3B5 !important;
    color: #0F345A;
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