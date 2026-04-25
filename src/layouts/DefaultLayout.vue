<template>
  <b-container fluid>
    <div class="app-layout" id="app-layout">
      <Header />
      <div class="main-wrapper pb-0">
        <SideMenu />
          <div class="page-content">
            <router-view />
          </div>
      </div>
      <Footer />
    </div>
  </b-container>
</template>

<script setup>
import Header from '@/components/layouts/header/Header.vue'
import Footer from '@/components/layouts/footer/Footer.vue'
import SideMenu from '@/components/layouts/sidebar/SideMenu.vue'

</script>

<style scoped>
.app-layout {
  width: 100%;
}

.main-wrapper {
  display: flex;
}

.main-content {
  display: flex;
  flex: 1;
}

.page-content {
  flex: 1;
}

</style>
