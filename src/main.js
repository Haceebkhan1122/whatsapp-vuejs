import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/styles/global.css'
import VueApexCharts from 'vue3-apexcharts'

// Import Bootstrap and BootstrapVue3 CSS files
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-3/dist/bootstrap-vue-3.css'

// Import BootstrapVue3 plugin
import BootstrapVue3 from 'bootstrap-vue-3'
import '@fortawesome/fontawesome-free/css/all.css'

import 'vue3-emoji-picker/css' // 🔹 Required CSS
import EmojiPicker from 'vue3-emoji-picker'

// import antd
import Antd from 'ant-design-vue'
// import 'ant-design-vue/dist/antd.css'

// import element plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// import vue toast 
import VueToast from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';



const app = createApp(App)
app.use(VueToast);
app.use(VueApexCharts)
app.component('apexchart', VueApexCharts)
app.use(createPinia())
app.component('EmojiPicker', EmojiPicker) // 🔹 Register globally
app.use(router)
app.use(BootstrapVue3)
app.use(Antd)
app.use(ElementPlus)
app.mount('#app')
