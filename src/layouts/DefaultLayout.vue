<template>
  <div class="layout">

    <!-- Desktop Sidebar -->
    <StudentSidebar
      class="desktop-sidebar"
      :isOpen="isSidebarOpen"
      @close="closeSidebar"
    />

    <div class="main-wrapper">

      <!-- Header -->
      <StudentHeader
        :student="student"
        @toggle-sidebar="toggleSidebar"
      />

      <!-- Page -->
      <main class="content">
        <router-view />
      </main>

      <!-- Mobile Bottom Navigation -->
      <BottomTabs class="mobile-tabs" />

    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

import StudentSidebar from "@/components/StudentSidebar.vue";
import StudentHeader from "@/components/StudentHeader.vue";
import BottomTabs from "@/components/StudentBottomTabs.vue";

const isSidebarOpen = ref(false);

const student = ref({
  name: "",
  grade: "",
  section: "",
  image: ""
});

onMounted(() => {
  const data = JSON.parse(localStorage.getItem("student"));

  if (data) {
    student.value = data;
  }
});

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value;
}

function closeSidebar() {
  isSidebarOpen.value = false;
}
</script>

<style scoped>

.layout{
    display:flex;
    min-height:100vh;
    background:#f5f7fb;
}

/* Desktop Sidebar */

.desktop-sidebar{
    display:block;
}

/* Main */

.main-wrapper{
    flex:1;
    margin-left:260px;
    min-height:100vh;
    display:flex;
    flex-direction:column;
}

/* Page */

.content{
    flex:1;
    padding:24px;
    overflow-y:auto;
    padding-bottom:120px;
}

/* Scroll */

.content::-webkit-scrollbar{
    width:7px;
}

.content::-webkit-scrollbar-thumb{
    background:#d8deea;
    border-radius:20px;
}

/* Bottom Tabs */

.mobile-tabs{
    display:none;
}

/* ======================== */
/* Mobile */
/* ======================== */

@media (max-width:992px){

/* .desktop-sidebar{
    display:none;
} */

.main-wrapper{
    margin-left:0;
}

.content{
    padding:4%;
    padding-bottom:95px;
}

.mobile-tabs{
    display:flex;
    z-index: 1;
}

}

</style>