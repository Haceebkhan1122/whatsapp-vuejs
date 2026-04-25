// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Layouts
import DefaultLayout from '@/layouts/DefaultLayout.vue'

// Pages (views)
const HomeView = () => import('@/pages/dashboard/Home.vue')
const KnowledgeBased = () => import('@/pages/dashboard/KnowledgeBased.vue')
const CampaignList = () => import('@/pages/dashboard/CampaignList.vue')
const Contact = () => import('@/pages/dashboard/Contact.vue')
const WorkFlowManagement = () => import('@/pages/dashboard/WorkFlowManagement.vue')
const Reports = () => import('@/pages/reports/reports.vue')
const Login = () => import('@/pages/auth/login.vue')

const routes = [
  {
    path: '/login',
    name: 'login',
    component: Login,
  },
  {
    path: '/', // base path for all dashboard routes
    component: DefaultLayout, // header/sidebar/footer wrapper
    children: [
      {
        path: '', // empty path for "/"
        redirect: { name: 'home' }, // <-- Add this line
      },
      {
        path: 'chat',
        name: 'home',
        component: HomeView,
      },
      {
        path: 'knowledge',
        name: 'knowledge',
        component: KnowledgeBased,
      },
      {
        path: 'campaigns',
        name: 'campaigns',
        component: CampaignList,
      },
      {
        path: 'contact',
        name: 'contact',
        component: Contact,
      },
      {
        path: 'workflow',
        name: 'workflow',
        component: WorkFlowManagement,
      },
      {
        path: 'reports',
        name: 'reports',
        component: Reports,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
