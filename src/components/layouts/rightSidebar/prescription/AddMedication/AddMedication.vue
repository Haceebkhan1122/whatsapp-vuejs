<template>
    <div class="add-medication">
        <!-- Header -->
        <div class="header-medication">
            <span class="close-btn" @click="$emit('close')">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M20 11H7.8L13.4 5.4L12 4L4 12L12 20L13.4 18.6L7.8 13H20V11Z" fill="white" />
                </svg>
            </span>
            <h3>Add Medication</h3>
        </div>

        <!-- Form Fields -->
        <div class="form-container scrollable">
            <div class="form-group">
                <select v-model="form.medication" class="form-control-medication">
                    <option disabled value="">Medication</option>
                    <option>Aspirin</option>
                    <option>Paracetamol</option>
                </select>
            </div>

            <div class="form-group">
                <input v-model="form.dosage" type="text" class="form-control-medication" placeholder="Enter Dosage" />
            </div>

            <div class="form-group">
                <select v-model="form.duration" class="form-control-medication">
                    <option disabled value="">Duration</option>
                    <option>1 Week</option>
                    <option>2 Weeks</option>
                </select>
            </div>

            <div class="form-group">
                <label>Frequency</label>
                <div class="freq-group">
                    <button v-for="(freq, idx) in frequencies" :key="idx"
                        :class="['freq-btn', { active: form.frequency === freq.value }]"
                        @click="form.frequency = freq.value">
                        <span v-if="form.frequency === freq.value" class="check check-icon"></span>
                        {{ freq.label }}
                    </button>
                </div>
            </div>

            <div class="form-group">
                <select v-model="form.mealRelation" class="form-control-medication">
                    <option disabled value="">Before Meal</option>
                    <option>Before Meal</option>
                    <option>After Meal</option>
                </select>
            </div>

            <div class="form-group section-border">
                <textarea v-model="form.instructions" class="form-control-medication textarea" rows="4"
                    placeholder="Instructions"></textarea>
            </div>
        </div>

        <!-- Footer Button -->
        <div class="medication-bottom-button">
            <button>Done</button>
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue'
const emit = defineEmits(['close', 'done'])

const form = reactive({
    medication: '',
    dosage: '',
    duration: '',
    frequency: '',
    mealRelation: '',
    instructions: ''
})

const frequencies = [
    { label: 'Morning', value: 'morning' },
    { label: 'Noon', value: 'noon' },
    { label: 'Evening', value: 'evening' },
    { label: 'Night', value: 'night' }
]
</script>

<style scoped>
.add-medication {
    position: absolute;
    inset: 0;
    background: #fff;
    display: flex;
    flex-direction: column;
}

.header-medication {
    padding: 0 20px;
    height: 60px;
    background: #0F345A;
    display: flex;
    align-items: center;
    gap: 16px;
    color: #fff;
}

.header-medication h3 {
    color: #FFF;
    font-family: "Satoshi-Bold";
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 19.2px;
    margin: 0;
}

.close-btn {
    cursor: pointer;
}

.form-container {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
}

.section-border {
    border-top: 1px solid rgba(208, 217, 229, 0.50);
    padding-top: 20px;
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    margin-bottom: 16px;
    color: #000;
    font-family: 'Satoshi-Light';
    font-size: 16px;
    font-style: normal;
    font-weight: 300;
    line-height: normal;
}

.form-control-medication {
    width: 100%;
    height: 50px;
    padding: 0 20px;
    color: #0F345A;
    font-family: 'Satoshi-Medium';
    font-size: 16px;
    outline: none;
    border-radius: 10px;
    border: 0.5px solid #E5EBF7;
    background: #F2F5FB;

}

.form-control-medication::placeholder {
    color: #0F345A;
    font-family: 'Satoshi-Medium';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 110%;
    /* 17.6px */
}

.textarea {
    padding: 12px;
    height: 118px !important;
    resize: none;
}

.freq-group {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
}

.section-row {
    height: 1px;
    background: rgba(208, 217, 229, 0.50);
}

.freq-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    position: relative;
    cursor: pointer;
    border-radius: 10px;
    border: 0.5px solid #E5EBF7;
    background: #F2F5FB;
    color: #0F345A;
    text-align: center;
    font-style: normal;
    font-weight: 500;
    line-height: 110%;
}

.freq-btn .check {
    position: absolute;
    left: 12px;
    color: #19B3B5;
    font-size: 14px;
}

.freq-btn.active {
    border-color: #19B3B5;
    background: #EBFEF7;
    color: #19B3B5;
}

.check-icon {
    display: inline-block;
    width: 18px;
    height: 18px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18' fill='none'%3E%3Ccircle cx='9' cy='9' r='9' fill='%2329BCC1'/%3E%3Cpath d='M7.2001 10.431L13.1311 4.5L14.4001 5.778L7.2001 12.978L3.6001 9.378L4.8691 8.109L7.2001 10.431Z' fill='white'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.medication-bottom-button {
    height: 60px;
    background: #FFF;
    box-shadow: 0px -4px 20px 0px rgba(195, 204, 216, 0.30);
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    text-align: center;
}

.medication-bottom-button button {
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
