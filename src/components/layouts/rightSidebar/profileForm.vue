<template>
    <div class="boxShowProfile">
        <div class="header_profiel">
            <button @click="handleClose" class="closeBtn">
                <!-- Close Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                        d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z"
                        fill="black" />
                </svg>
            </button>
            <h5 class="headingTop">{{ isEdit ? 'Edit Profile' : 'Create Profile' }}</h5>
        </div>
        <form @submit.prevent="onSubmit" class="formProfile">

            <div class="text-center pimgBox">
                <img :src="imagePreview || profile" alt="profile image" class="img-fluid profile-img"
                    @click="triggerFileSelect" />
                <input ref="fileInput" type="file" accept="image/*" @change="onImageChange" style="display: none;" />
            </div>

            <div class="formScroll">
                <h4>Personal Information</h4>
                <div class="mb-3">
                    <label>Full Name*</label>
                    <input type="text" v-model="form.name" class="profile-form-control" required
                        placeholder="Enter full name" />
                </div>
                <div class="d-flex justify-content-between align-items-center gap-2">
                    <div class="mb-3 w-100">
                        <label>Gender</label>
                        <select v-model="form.gender" class="profile-form-control">
                            <option value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>
                    <div class="mb-3 w-100">
                        <label>Date of Birth</label>
                        <a-date-picker v-model:value="form.birth_date" class="datePicker w-100" />
                    </div>
                </div>

                <h4>Contact Information</h4>
                <div class="mb-3">
                    <label>Phone Number</label>
                    <input type="tel" v-model="form.phone" class="profile-form-control" maxlength="11"
                        placeholder="Enter phone number" />
                </div>
                <div class="mb-3">
                    <label>Email</label>
                    <input type="email" v-model="form.email" class="profile-form-control" required
                        placeholder="Enter email address" />
                </div>
                <div class="mb-3" v-if="profileData?.name">
                    <label>Relation</label>
                    <select v-model="form.relation_id" :disabled="isEdit && form.relation_id == 8" class="profile-form-control">
                        <option value="">Select Relation</option>
                        <option v-for="r in relations" :key="r.id" :value="r.id">{{ r.name }}</option>
                    </select>
                </div>
                <div class="mb-3">
                    <label>State</label>
                    <select v-model="form.state_id" class="profile-form-control">
                        <option value="">Select state</option>
                        <option v-for="s in states" :key="s.id" :value="s.id">{{ s.name }}</option>
                    </select>
                </div>
                <div class="mb-3">
                    <label>City</label>
                    <select v-model="form.city_id" class="profile-form-control">
                        <option value="">Select city</option>
                        <option v-for="c in cities" :key="c.id" :value="c.id">{{ c.name }}</option>
                    </select>
                </div>
                <div class="mb-3">
                    <label>Country</label>
                    <select v-model="form.country_id" class="profile-form-control">
                        <option value="">Select country</option>
                        <option v-for="country in countries" :key="country.id" :value="country.id">{{
                            country.country_name }}
                        </option>
                    </select>
                </div>
            </div>

            <div class="formBtns">
                <button type="button" class="btn btn-cancel" @click="handleClose">Cancel</button>
                <button type="submit" class="btn btn-save">{{ isEdit ? 'Update' : 'Save' }}</button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { reactive, ref, onMounted, watch } from 'vue'
import dayjs from 'dayjs'
import profile from '@/assets/images/profile.png'
import { getStates, getCities, getCountries } from '@/services/locationApi'
import { createProfile, getProfile } from '@/services/profileApi'
import { getRelations } from '@/services/generalApis'
import { useToast } from 'vue-toast-notification';

// Props and emits
const props = defineProps(['profileData', 'whatsAppNumber', 'whatsapp_user_id'])
const emit = defineEmits(['close-form', 'saved'])
const toast = useToast();
let isEdit = ref(false)
const states = ref([])
const cities = ref([])
const countries = ref([])
const relations = ref([])

const fetchRelations = async () => {
    try {
        const res = await getRelations()
        relations.value = res.data
    } catch (err) {
        console.error('Error fetching relations:', err)
    }
}
const fetchStates = async () => {
    try {
        const res = await getStates()
        states.value = res.data
    } catch (err) {
        console.error('Error fetching states:', err)
    }
}

const fetchCities = async () => {
    try {
        const res = await getCities()
        cities.value = res.data
    } catch (err) {
        console.error('Error fetching cities:', err)
    }
}

const fetchCountries = async () => {
    try {
        const res = await getCountries()
        countries.value = res.data
    } catch (err) {
        console.error('Error fetching countries:', err)
    }
}


const profileData = reactive({
    name: '',
    phone: '',
    image: '',
    birth_date: '',
    gender: '',
    email: '',
    city: '',
    state: '',
    country: '',
    family_members: []
})
const loading = ref(false)
const error = ref(null)

async function loadProfile() {
    loading.value = true
    error.value = null
    try {
        const response = await getProfile(props.whatsapp_user_id)
        if (response.status === 200 && response.data?.data) {
            // Merge all top‑level fields into the reactive `profile`
            Object.assign(profileData, response?.data?.data)
        } else {
            throw new Error(`Unexpected status ${response?.status}`)
        }
    } catch (err) {
        // err will be either server payload or raw Error
        error.value = (err.message || JSON.stringify(err))
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchStates()
    fetchCountries()
    fetchCities()
    fetchRelations()
    loadProfile()
})

// Reactive form state with default fields
const initialForm = {
    name: '',
    gender: '',
    birth_date: null,
    phone: props.whatsAppNumber,
    email: '',
    state_id: '',
    city_id: '',
    country_id: '',
    relation_id: (profileData?.name ? '' : '8'),
}

const form = reactive({ ...initialForm })
const fileInput = ref(null)
const imageFile = ref(null)
const imagePreview = ref(null)

// Trigger file input
function triggerFileSelect() {
    fileInput.value?.click()
}

// Handle image change
function onImageChange(e) {
    const file = e.target.files[0]
    if (file) {
        imageFile.value = file
        const reader = new FileReader()
        reader.onload = () => {
            imagePreview.value = reader.result
        }
        reader.readAsDataURL(file)
    }
}


function resetForm() {
    Object.assign(form, initialForm)
    imageFile.value = null
    imagePreview.value = null
}

function handleClose() {
    resetForm()
    isEdit.value = false
    emit('close-form')
}

// Submit handler
const onSubmit = async () => {
    try {
        const payload = {}

        // Build payload from form object
        for (const [key, value] of Object.entries(form)) {
            if (value !== undefined && value !== null && key !== 'family_member_id') {
                // Format birth_date to 'YYYY-MM-DD'
                if (key === 'birth_date') {
                    payload[key] = dayjs(value).format('YYYY-MM-DD')
                } else if (key === 'phone') {
                    let raw = String(value).replace(/^\+/, '')
                    if (raw.startsWith('92')) {
                        raw = raw.slice(2)
                    }
                    if (!raw.startsWith('0')) {
                        raw = '0' + raw
                    }
                    payload.phone = raw
                } else {
                    payload[key] = value
                }
            }
        }

        if (isEdit.value && form.family_member_id) {
            payload.family_member_id = form.family_member_id;
        }

        if (props.whatsapp_user_id) {
            payload['whatsapp_user_id'] = props.whatsapp_user_id
        }

        if (imageFile.value) {
            payload['image'] = imageFile.value // Must match backend field
        }
        const response = await createProfile(payload)

        if (response && (response.status === 201 || response.status === 200)) {
            resetForm()
            emit('saved')
            emit('close-form')
            // Show success toast using response data
            const successMessage = response.data?.message || 'Profile created successfully!'
            toast.success(successMessage, { position: 'top-right' })

        } else {
            const errorMessage = response.data?.message || 'Something went wrong!'
            toast.error(errorMessage, { position: 'top-right' })
            console.warn('⚠️ Unexpected response:', response)
        }

    } catch (err) {
        console.error('Error creating profile:', err)
    }
}

watch(
    () => props.profileData,
    (newVal) => {
        if (newVal && Object.keys(newVal).length > 0) {
            form.name = newVal.name || ''
            form.gender = newVal.gender || ''
            form.birth_date = newVal.birth_date ? dayjs(newVal.birth_date) : null
            form.phone = newVal.phone || ''
            form.email = newVal.email || ''
            form.state_id = newVal.state_id || ''
            form.city_id = newVal.city_id || ''
            form.country_id = newVal.country_id || ''
            form.relation_id = newVal.relation_id || '8'
            form.family_member_id = newVal.id || ''
            
            isEdit.value = true;
            imageFile.value = null
            imagePreview.value = newVal.image || null
        } else {
            // ——— CREATE MODE ———
            resetForm()
            isEdit.value = false
        }
    },
    { immediate: true, deep: true }
)

</script>

<style scoped>
.boxShowProfile {
    width: 100%;
    height: 100%;
    top: 0;
    position: absolute;
    z-index: 999;
    background: #FFF;
    box-shadow: 0px 3px 15px 0px rgba(0, 40, 85, 0.10);
    padding: 20px;
}

.header_profiel {
    display: flex;
    gap: 16px;
    align-items: center;
}

.headingTop {
    color: #0F345A;
    font-family: "Satoshi-Bold";
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 19.2px;
    margin-bottom: 0;
}

.closeBtn {
    background: #fff;
    padding: 0;
    border: 0;
    display: inline-flex;
}

form {
    max-width: 400px;
    margin: 0 auto;
}

.profile-form-control::placeholder {
    color: #758EA9;
    font-family: "Satoshi-Regular";
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.profile-form-control {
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
    outline: none;
    padding-left: 5px;
}

.formBtns {
    text-align: right;
    width: 100%;
    position: absolute;
    bottom: 0;
    background: #FFF;
    box-shadow: 0px -4px 20px 0px rgba(195, 204, 216, 0.30);
    flex-shrink: 0;
    left: 0;
    padding: 10px 20px;
    gap: 10px;
    display: flex;
    justify-content: end;
}

.formBtns .btn.btn-cancel {
    border-radius: 82.873px;
    border: 1px solid #0F345A;
    display: flex;
    width: 80px;
    height: 32px;
    padding: 16px 10px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    color: #0F345A;
    text-align: center;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
}

.formBtns .btn.btn-save {
    border-radius: 82.873px;
    background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
    display: flex;
    width: 80px;
    height: 32px;
    padding: 16px 10px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    color: #FFF;
    text-align: center;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
    padding: 0;
    border: 1px solid #fff0;
}

.datePicker {
    border-radius: 8px;
    border: 1px solid #E1EBF4;
    height: 40px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M5.30775 21.5C4.80258 21.5 4.375 21.325 4.025 20.975C3.675 20.625 3.5 20.1974 3.5 19.6923V6.30777C3.5 5.8026 3.675 5.37502 4.025 5.02502C4.375 4.67502 4.80258 4.50002 5.30775 4.50002H6.69225V2.38477H8.23075V4.50002H15.8077V2.38477H17.3077V4.50002H18.6923C19.1974 4.50002 19.625 4.67502 19.975 5.02502C20.325 5.37502 20.5 5.8026 20.5 6.30777V19.6923C20.5 20.1974 20.325 20.625 19.975 20.975C19.625 21.325 19.1974 21.5 18.6923 21.5H5.30775ZM5.30775 20H18.6923C18.7692 20 18.8398 19.9679 18.9038 19.9038C18.9679 19.8398 19 19.7693 19 19.6923V10.3078H5V19.6923C5 19.7693 5.03208 19.8398 5.09625 19.9038C5.16025 19.9679 5.23075 20 5.30775 20ZM5 8.80777H19V6.30777C19 6.23077 18.9679 6.16026 18.9038 6.09626C18.8398 6.0321 18.7692 6.00002 18.6923 6.00002H5.30775C5.23075 6.00002 5.16025 6.0321 5.09625 6.09626C5.03208 6.16026 5 6.23077 5 6.30777V8.80777ZM12 14.077C11.7552 14.077 11.5465 13.9908 11.374 13.8183C11.2017 13.6459 11.1155 13.4373 11.1155 13.1923C11.1155 12.9474 11.2017 12.7388 11.374 12.5663C11.5465 12.3939 11.7552 12.3078 12 12.3078C12.2448 12.3078 12.4535 12.3939 12.626 12.5663C12.7983 12.7388 12.8845 12.9474 12.8845 13.1923C12.8845 13.4373 12.7983 13.6459 12.626 13.8183C12.4535 13.9908 12.2448 14.077 12 14.077ZM8 14.077C7.75517 14.077 7.5465 13.9908 7.374 13.8183C7.20167 13.6459 7.1155 13.4373 7.1155 13.1923C7.1155 12.9474 7.20167 12.7388 7.374 12.5663C7.5465 12.3939 7.75517 12.3078 8 12.3078C8.24483 12.3078 8.4535 12.3939 8.626 12.5663C8.79833 12.7388 8.8845 12.9474 8.8845 13.1923C8.8845 13.4373 8.79833 13.6459 8.626 13.8183C8.4535 13.9908 8.24483 14.077 8 14.077ZM16 14.077C15.7552 14.077 15.5465 13.9908 15.374 13.8183C15.2017 13.6459 15.1155 13.4373 15.1155 13.1923C15.1155 12.9474 15.2017 12.7388 15.374 12.5663C15.5465 12.3939 15.7552 12.3078 16 12.3078C16.2448 12.3078 16.4535 12.3939 16.626 12.5663C16.7983 12.7388 16.8845 12.9474 16.8845 13.1923C16.8845 13.4373 16.7983 13.6459 16.626 13.8183C16.4535 13.9908 16.2448 14.077 16 14.077ZM12 18C11.7552 18 11.5465 17.9138 11.374 17.7413C11.2017 17.5689 11.1155 17.3603 11.1155 17.1155C11.1155 16.8705 11.2017 16.6618 11.374 16.4895C11.5465 16.317 11.7552 16.2308 12 16.2308C12.2448 16.2308 12.4535 16.317 12.626 16.4895C12.7983 16.6618 12.8845 16.8705 12.8845 17.1155C12.8845 17.3603 12.7983 17.5689 12.626 17.7413C12.4535 17.9138 12.2448 18 12 18ZM8 18C7.75517 18 7.5465 17.9138 7.374 17.7413C7.20167 17.5689 7.1155 17.3603 7.1155 17.1155C7.1155 16.8705 7.20167 16.6618 7.374 16.4895C7.5465 16.317 7.75517 16.2308 8 16.2308C8.24483 16.2308 8.4535 16.317 8.626 16.4895C8.79833 16.6618 8.8845 16.8705 8.8845 17.1155C8.8845 17.3603 8.79833 17.5689 8.626 17.7413C8.4535 17.9138 8.24483 18 8 18ZM16 18C15.7552 18 15.5465 17.9138 15.374 17.7413C15.2017 17.5689 15.1155 17.3603 15.1155 17.1155C15.1155 16.8705 15.2017 16.6618 15.374 16.4895C15.5465 16.317 15.7552 16.2308 16 16.2308C16.2448 16.2308 16.4535 16.317 16.626 16.4895C16.7983 16.6618 16.8845 16.8705 16.8845 17.1155C16.8845 17.3603 16.7983 17.5689 16.626 17.7413C16.4535 17.9138 16.2448 18 16 18Z' fill='%2319B3B5'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: center right 10px;
    background-size: 20px;

}

.datePicker input::placeholder {
    color: #758EA9;
    font-family: "Satoshi-Regular";
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.datePicker .ant-picker-suffix {
    display: none;
}

.formScroll {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
}

.pimgBox {
    width: 90px;
    height: 90px;
    margin: 20px auto;
}

.formProfile h4 {
    color: #0F345A;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid #E0E5EB;
}

.formProfile label {
    color: #0F345A;
    font-family: "Satoshi-Regular";
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.formScroll::-webkit-scrollbar {
    width: 0;
}


.profile-img {
    cursor: pointer;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 1px solid #ccc;
    transition: 0.3s;
    object-fit: contain;
}

.profile-img:hover {
    opacity: 0.9;
    background-color: black;
}
</style>
