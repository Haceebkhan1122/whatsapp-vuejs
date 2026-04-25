<template>
  <div class="sidebar">
    <div v-for="(item, idx) in icons" :key="idx" class="icon-button" :class="{ selected: selectedIndex === idx }"
      @click="selectIcon(idx)">
      <!-- inline SVG preserved -->
      <component :is="item.svgComponent" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'

// Each item has a path and a component wrapping the inline SVG
import ChatSvg from '@/components/icons/chatSvg.vue'
import KnowledgeSvg from '@/components/icons/knowledgeSvg.vue'
import CampaignSvg from '@/components/icons/campaignSvg.vue'
import WorkflowSvg from '@/components/icons/workflowSvg.vue'
import ReportsSvg from '@/components/icons/reportSvg.vue'
import ContactSvg from '@/components/icons/contactSvg.vue'

const icons = [
  { path: '/chat', svgComponent: ChatSvg },
  { path: '/contact', svgComponent: ContactSvg },
  { path: '/knowledge', svgComponent: KnowledgeSvg },
  { path: '/reports', svgComponent: ReportsSvg },
  { path: '/campaigns', svgComponent: CampaignSvg },
  { path: '/workflow', svgComponent: WorkflowSvg },
]

const router = useRouter()
const route = useRoute()

// Highlight based on current route
const selectedIndex = ref(icons.findIndex(i => i.path === route.path))

// Update highlight if user navigates via browser controls
watch(() => route.path, newPath => {
  selectedIndex.value = icons.findIndex(i => i.path === newPath)
})

function selectIcon(idx) {
  selectedIndex.value = idx
  router.push(icons[idx].path)
}
</script>

<style scoped>
.sidebar {
  width: 80px;
  background-color: #f5f6fa;
  padding: 10px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.05);
}

.icon-button {
  width: 60px;
  height: 60px;
  margin: 10px 0;
  background: #F5F7F9;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6c757d;
  cursor: pointer;
  border: 0.2px solid rgba(15, 52, 90, 0.50);
  transition: background .2s, color .2s;
}

.icon-button:hover {
  background: rgba(25, 179, 181, 0.10);
}

.icon-button.selected {
  background: rgba(25, 179, 181, 0.20);
  color: #19B3B5;
  border: none;
}

.icon-button.selected svg {
  fill: #19B3B5 !important;
  stroke: #19B3B5 !important;
}
</style>
