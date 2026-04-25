<template>
    <div class="profile-container">
        <!--  Loading State -->
        <div v-if="loading" class="text-center py-4">
            <!-- You can swap this for your favorite spinner component -->
            <p>Loading profile…</p>
        </div>

       <!--  No Profile State -->
             <div class="empty-state" v-else-if="!profile.name">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
            <g clip-path="url(#clip0_67_475)">
              <path
                d="M53.4978 49.86C56.3693 46.4042 58.3663 42.3078 59.3198 37.9171C60.2734 33.5264 60.1555 28.9706 58.9762 24.6351C57.7968 20.2996 55.5906 16.3119 52.5443 13.0093C49.498 9.70665 45.701 7.18627 41.4747 5.6613C37.2484 4.13633 32.7169 3.65164 28.2636 4.24822C23.8104 4.84481 19.5663 6.50511 15.8903 9.0887C12.2144 11.6723 9.21474 15.1032 7.14509 19.0912C5.07543 23.0791 3.99666 27.5069 4.00001 32C4.00157 38.5324 6.30363 44.8556 10.5022 49.86L10.4622 49.8932C10.6022 50.0622 10.7622 50.2066 10.9066 50.3716C11.0866 50.5788 11.2794 50.7716 11.4666 50.9732C12.0266 51.5798 12.6014 52.1636 13.2066 52.7132C13.3896 52.8794 13.5794 53.0356 13.7666 53.1966C14.4066 53.7484 15.0634 54.271 15.7466 54.7592C15.8348 54.8216 15.913 54.8978 16.0018 54.9604V54.935C20.686 58.2313 26.274 60.0004 32.0018 60.0004C37.7296 60.0004 43.3176 58.2313 48.0018 54.935V54.96C48.0906 54.8974 48.1688 54.8212 48.257 54.7588C48.9394 54.2706 49.597 53.748 50.237 53.1962C50.4242 53.0362 50.614 52.879 50.797 52.7128C51.402 52.163 51.977 51.5792 52.537 50.9728C52.7236 50.7716 52.9158 50.5784 53.097 50.3712C53.2408 50.2062 53.4014 50.0618 53.5414 49.8928L53.4978 49.86ZM32 16C33.78 16 35.5201 16.5278 37.0001 17.5167C38.4802 18.5057 39.6337 19.9113 40.3149 21.5558C40.9961 23.2004 41.1743 25.01 40.8271 26.7558C40.4798 28.5016 39.6226 30.1053 38.364 31.3639C37.1053 32.6226 35.5016 33.4798 33.7558 33.827C32.01 34.1743 30.2004 33.9961 28.5559 33.3149C26.9113 32.6337 25.5057 31.4801 24.5168 30.0001C23.5278 28.5201 23 26.78 23 25C23 22.613 23.9482 20.3238 25.636 18.636C27.3239 16.9482 29.6131 16 32 16ZM16.0142 49.86C16.0487 47.2339 17.1159 44.727 18.9847 42.8817C20.8535 41.0365 23.3737 40.0012 26 40H38C40.6263 40.0013 43.1465 41.0365 45.0153 42.8818C46.8841 44.7271 47.9512 47.2339 47.9858 49.86C43.5995 53.8125 37.9044 55.9999 32 55.9999C26.0956 55.9999 20.4005 53.8125 16.0142 49.86Z"
                fill="#0F345A" fill-opacity="0.2" />
            </g>
            <defs>
              <clipPath id="clip0_67_475">
                <rect width="64" height="64" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <p class="empty-text">Contact Details not found</p>
          <p class="empty-text-click"> Click below to create new</p>
          <button class="primary-btn" @click="emit('open-profile-form')">Create New</button>
          </div>

        <!--  Profile Exists -->
        <div v-else>
            <!-- if only 1 profile  -->
            <div v-if="!profile?.family_members?.length > 0">
                <div class="profileBox01">
                    <div class="userImg">
                        <img :src="profile?.image" alt="profile image" class="img-fluid" />
                    </div>
                    <div class="contentBox">
                        <h2>{{ capitalize(profile?.name) }}</h2>
                        <p>{{ capitalize(profile?.gender) }} | {{ dayjs(profile?.birth_date).format('Do MMM, YYYY') }}
                        </p>
                    </div>
                    <div>
                        <button class="editButton" @click="onEditClick(profile)">Edit</button>
                    </div>
                </div>

                <div class="infoBox mb-3 mt-4">
                    <h6>Contact Information</h6>
                    <ul>
                        <li>
                            <span class="call-icon"></span>
                            <p>{{ profile?.phone }}</p>
                        </li>
                        <li>
                            <span class="email-icon"></span>
                            <p>{{ profile?.email }}</p>
                        </li>
                    </ul>
                </div>

                <div class="infoBox">
                    <h6>Address Information</h6>
                    <ul>
                        <li>
                            <span class="map-icon"></span>
                            <p>{{ profile.city }}, {{ profile.state }}, {{ profile.country }}</p>
                        </li>
                    </ul>
                </div>
            </div>
            <!-- if multiple profiles -->
            <div v-if="profile?.family_members?.length > 0">
                <div class="profiles mb-3" >
                    <div class="iconBox" >
                        <img :src="profile?.image" alt="profile image" class="img-fluid" />
                    </div>
                    <div class="details">
                        <h4>{{ capitalize(profile?.name) }}</h4>
                        <p>{{ capitalize(profile?.gender) }} | {{ dayjs(profile?.birth_date).format('Do MMM, YYYY') }}
                        </p>
                    </div>
                      <div>
                        <button class="editButton" @click="onEditClick(profile)">Edit</button>
                    </div>
                </div>

                <div class="profiles mb-3" v-for="childs in profile?.family_members" :key="childs.id">
                    <div class="iconBox">
                        <img :src="childs?.image" alt="profile image" class="img-fluid" />
                    </div>
                    <div class="details">
                        <h4>{{ capitalize(childs?.name) }}</h4>
                        <p>{{ capitalize(childs?.gender) }} | {{ dayjs(childs?.birth_date).format('Do MMM, YYYY') }}</p>
                    </div>
                    <div>
                        <button class="editButton" @click="onEditClick(childs)">Edit</button>
                    </div>
                </div>
            </div>
            <div class="bottomButton">
                <button @click="emit('open-profile-form')">Add</button>
            </div>
        </div>
    </div>
    
</template>

<script setup>
import { ref, onMounted, reactive, watch, onBeforeUnmount } from 'vue';
import { getProfile } from '@/services/profileApi';
import { dayjs } from 'element-plus';
import Cookies from 'js-cookie';

const emit = defineEmits(['open-profile-form', 'update:selectedProfile'])

const props = defineProps({
    profile: {
        type: Object,
        required: true
    },
     selectedProfile: Object,
    whatsapp_user_id:  { type: Number,  default: '' },
})

function onEditClick(profile) {
  emit('open-profile-form')
  emit('update:selectedProfile', profile) // ✅ correct way
}

const initialForm = reactive({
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

const profile = reactive({ ...initialForm })

const clearProfile = () => {
  Object.assign(profile, initialForm)
}
const loading = ref(false)
const error = ref(null)


async function loadProfile() {
     clearProfile()
    loading.value = true
    error.value = null
   let foundCookie = Cookies.get('emptysidebar')
    try {
        const response = await getProfile(foundCookie == "1" ? null : props.whatsapp_user_id)
        if (response.status === 200 && response.data?.data) {
            // Merge all top‑level fields into the reactive `profile`
            Object.assign(profile, response?.data?.data)
        } else {
            Cookies.remove('emptysidebar')
            throw new Error(`Unexpected status ${response?.status}`)
        }
    } catch (err) {
            Cookies.remove('emptysidebar')
         clearProfile()
        // err will be either server payload or raw Error
        error.value = (err.message || JSON.stringify(err))
    } finally {
        loading.value = false
    }
}

let cookieCheckInterval = null

onMounted(() => {
    cookieCheckInterval = setInterval(() => {
        if (Cookies.get('emptysidebar')) {
            clearInterval(cookieCheckInterval) // stop checking once found
            loadProfile()
        }
    }, 1000) // checks every 1 second
})

onBeforeUnmount(() => {
    if (cookieCheckInterval) {
        clearInterval(cookieCheckInterval)
    }
})

if(props.whatsapp_user_id) {
    onMounted(loadProfile)
}

watch(
  () => props.whatsapp_user_id,
  (newId, oldId) => {
    if (newId && newId !== oldId) {
      loadProfile()
    }
  }
)

const capitalize = (s = '') =>
    s.charAt(0).toUpperCase() + s.slice(1)

</script>

<style scoped>
.profiles {
    display: flex;
    border-radius: 16px;
    border: 1px solid #e1ebf4;
    padding: 18px;
    gap: 12px;
    align-items: center;
}

.profiles .iconBox {
    width: 60px;
    height: 60px;
    aspect-ratio: 1/1;
    border-radius: 50%;
}

.profiles .details h4 {
    color: #0f345a;
    font-family: 'Satoshi-Medium';
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
}

.profiles .details p {
    color: #758ea9;
    font-family: 'Satoshi-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    margin-bottom: 0;
}

.profileBox01 {
    display: flex;
    gap: 12px;
    align-items: center;
}

.contentBox {
    width: 168px;
}

.profileBox01 .userImg {
    width: 60px;
    height: 60px;
    aspect-ratio: 1/1;
}

.profileBox01 .userImg img {
    width: 100%;
    height: 100%;
    border-radius: 50px;
    object-fit: cover;
}

.img-fluid {
    max-width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}
.profileBox01 h2 {
    color: #0f345a;
    font-family: 'Satoshi-Medium';
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
}

.profileBox01 p {
    color: #758ea9;
    font-family: 'Satoshi-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    margin: 0;
}

 .editButton {
    color: #0f345a;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
    border-radius: 82.873px;
    display: flex;
    width: 57px;
    padding: 0;
    justify-content: center;
    align-items: center;
    gap: 8px;
    border: 1px solid #0f345a;
}
.profileBox {
    border-top: 1px solid #ebeef3;
    padding-top: 20px;
}

.infoBox {
    border-radius: 16px;
    border: 1px solid #e1ebf4;
    padding: 16px;
}

.infoBox h6 {
    color: #0f345a;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
    margin-bottom: 14px;
}

.infoBox ul {
    padding: 0;
    margin: 0;
}

.infoBox ul li {
    list-style: none;
    display: flex;
    align-items: start;
    gap: 8px;
    margin-bottom: 10px;
}

.infoBox ul li p {
    width: 218px;
    color: #0f345a;
    font-family: 'Satoshi-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 19.2px;
    margin: 0;
}

.infoBox ul li svg {
    width: 18px;
    height: 18px;
}

.bottomButton {
    width: 100%;
    position: absolute;
    bottom: 0;
    left: 0;
    height: 50px;
    flex-shrink: 0;
    background: #fff;
    box-shadow: 0px -4px 20px 0px rgba(195, 204, 216, 0.3);
}

.bottomButton button {
    margin-left: auto;
    top: 5px;
    position: relative;
    right: 10px;
    color: #fff;
    text-align: center;
    font-family: 'Satoshi-Bold';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%;
    text-transform: uppercase;
    display: flex;
    width: 98px;
    height: 40px;
    padding: 16px 50px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    border-radius: 82.873px;
    background:
        linear-gradient(270deg, rgba(24, 162, 165, 0.5) 0%, rgba(155, 249, 218, 0.5) 100%), #19b3b5;
    border: 0;
}



.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 146px;
  gap: 0;
}

.empty-icon {
  opacity: 0.5;
}

.empty-text {
  color: #0F345A;
  text-align: center;
  font-family: "Satoshi-Medium";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
  margin-bottom: 0.5rem;
  margin-top: 20px;
}

.empty-text-click {
  color: #97A9BD;
  text-align: center;
  font-family: "Satoshi-Medium";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
}

.primary-btn {
  width: 224px;
  margin: 0 auto;
  display: flex;
  height: 40px;
  padding: 16px 50px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  aspect-ratio: 28/5;
  border-radius: 82.873px;
  background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
  color: #FFF;
  text-align: center;
  font-family: "Satoshi-Bold";
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 120%;
  text-transform: uppercase;
  border: 0px;
}

.map-icon {
    width: 18px;
    height: 18px;
    display: inline-block;
    background-repeat: no-repeat;
    background-size: contain;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18' fill='none'%3E%3Cpath d='M9.35451 8.88258C9.77324 8.88258 10.1312 8.73347 10.4285 8.43523C10.7259 8.13699 10.8746 7.77851 10.8746 7.35977C10.8746 6.94103 10.7255 6.58296 10.4272 6.28557C10.129 5.98831 9.77044 5.83969 9.35156 5.83969C8.93282 5.83969 8.57483 5.9888 8.27757 6.28704C7.98018 6.58528 7.83148 6.94384 7.83148 7.36271C7.83148 7.78145 7.9806 8.13945 8.27883 8.4367C8.57707 8.73396 8.93563 8.88258 9.35451 8.88258ZM9.35303 15.32C10.9996 13.8459 12.2597 12.432 13.1332 11.0783C14.0068 9.72462 14.4435 8.53897 14.4435 7.52137C14.4435 5.98698 13.9561 4.72558 12.9811 3.73716C12.0062 2.74874 10.7968 2.25453 9.35303 2.25453C7.90926 2.25453 6.6999 2.74874 5.72495 3.73716C4.75 4.72558 4.26253 5.98698 4.26253 7.52137C4.26253 8.53897 4.69929 9.72462 5.57282 11.0783C6.44635 12.432 7.70642 13.8459 9.35303 15.32ZM9.35303 17C7.23479 15.1646 5.6464 13.4564 4.58784 11.8756C3.52928 10.2947 3 8.84324 3 7.52137C3 5.57904 3.62825 4.00657 4.88474 2.80394C6.14138 1.60131 7.63081 1 9.35303 1C11.0753 1 12.5647 1.60131 13.8213 2.80394C15.0778 4.00657 15.7061 5.57904 15.7061 7.52137C15.7061 8.84324 15.1768 10.2947 14.1182 11.8756C13.0597 13.4564 11.4713 15.1646 9.35303 17Z' fill='%2319B3B5'/%3E%3C/svg%3E");
}

.email-icon {
    display: inline-block;
    width: 16px;
    height: 12px;
    margin-top: 5px;
    background-repeat: no-repeat;
    background-size: contain;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='12' viewBox='0 0 16 12' fill='none'%3E%3Cpath d='M2.23081 11.625C1.85194 11.625 1.53125 11.4938 1.26875 11.2313C1.00625 10.9688 0.875 10.6481 0.875 10.2692V1.73081C0.875 1.35194 1.00625 1.03125 1.26875 0.76875C1.53125 0.50625 1.85194 0.375 2.23081 0.375H13.7692C14.1481 0.375 14.4688 0.50625 14.7313 0.76875C14.9938 1.03125 15.125 1.35194 15.125 1.73081V10.2692C15.125 10.6481 14.9938 10.9688 14.7313 11.2313C14.4688 11.4938 14.1481 11.625 13.7692 11.625H2.23081ZM8 6.41831L2 2.58169V10.2692C2 10.3366 2.02163 10.3919 2.06488 10.4351C2.10813 10.4784 2.16344 10.5 2.23081 10.5H13.7692C13.8366 10.5 13.8919 10.4784 13.9351 10.4351C13.9784 10.3919 14 10.3366 14 10.2692V2.58169L8 6.41831ZM8 5.25L13.8847 1.5H2.11531L8 5.25ZM2 2.58169V1.5V10.2692C2 10.3366 2.02163 10.3919 2.06488 10.4351C2.10813 10.4784 2.16344 10.5 2.23081 10.5H2V2.58169Z' fill='%2319B3B5'/%3E%3C/svg%3E");
}

.call-icon {
    display: inline-block;
    width: 18px;
    height: 18px;
    background-repeat: no-repeat;
    background-size: contain;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18' fill='none'%3E%3Cpath d='M14.5802 15.375C13.1668 15.375 11.7469 15.0464 10.3204 14.3891C8.894 13.7319 7.58344 12.8048 6.38869 11.6077C5.19406 10.4106 4.26813 9.1 3.61088 7.67588C2.95363 6.25188 2.625 4.83319 2.625 3.41981C2.625 3.19269 2.7 3.00344 2.85 2.85206C3 2.70069 3.1875 2.625 3.4125 2.625H5.85862C6.048 2.625 6.21506 2.68681 6.35981 2.81044C6.50456 2.93394 6.59663 3.08656 6.636 3.26831L7.06594 5.475C7.09569 5.67975 7.08944 5.85569 7.04719 6.00281C7.00481 6.14994 6.92881 6.2735 6.81919 6.3735L5.08706 8.05969C5.36581 8.57019 5.68431 9.05313 6.04256 9.5085C6.40069 9.96375 6.78844 10.3986 7.20581 10.8129C7.61731 11.2246 8.05481 11.6068 8.51831 11.9597C8.98181 12.3126 9.48231 12.6409 10.0198 12.9448L11.7028 11.2472C11.8202 11.1251 11.9623 11.0394 12.1292 10.9903C12.2959 10.9413 12.4693 10.9293 12.6491 10.9543L14.7317 11.3784C14.9211 11.4284 15.0756 11.5251 15.1954 11.6683C15.3151 11.8116 15.375 11.9741 15.375 12.1558V14.5875C15.375 14.8125 15.2993 15 15.1479 15.15C14.9966 15.3 14.8073 15.375 14.5802 15.375ZM4.55475 6.99525L5.89331 5.71444C5.91731 5.69519 5.93294 5.66875 5.94019 5.63512C5.94744 5.6015 5.94625 5.57025 5.93663 5.54137L5.61056 3.86531C5.60094 3.82694 5.58413 3.79812 5.56013 3.77887C5.53613 3.75962 5.50488 3.75 5.46638 3.75H3.8625C3.83363 3.75 3.80956 3.75962 3.79031 3.77887C3.77119 3.79812 3.76162 3.82219 3.76162 3.85106C3.8 4.36356 3.88387 4.88419 4.01325 5.41294C4.1425 5.94181 4.323 6.46925 4.55475 6.99525ZM11.0798 13.4769C11.5769 13.7087 12.0954 13.8859 12.6353 14.0085C13.1753 14.131 13.6798 14.2038 14.1489 14.2269C14.1778 14.2269 14.2019 14.2173 14.2211 14.1981C14.2404 14.1788 14.25 14.1548 14.25 14.1259V12.5481C14.25 12.5096 14.2404 12.4783 14.2211 12.4543C14.2019 12.4303 14.1731 12.4135 14.1347 12.4039L12.5597 12.0836C12.5308 12.074 12.5056 12.0728 12.4839 12.0801C12.4623 12.0873 12.4394 12.1029 12.4153 12.1269L11.0798 13.4769Z' fill='%2319B3B5'/%3E%3C/svg%3E");
}
</style>
