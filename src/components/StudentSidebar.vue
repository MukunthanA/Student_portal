<template>
  <div>
    <!-- Overlay (mobile only) -->
    <div
      v-if="isOpen"
      class="overlay"
      @click="$emit('close')"
    ></div>

    <!-- Sidebar -->
    <aside
      class="sidebar"
      :class="{ active: isOpen }"
    >

      <!-- Logo -->
      <div class="logo-area">
        <div class="logo-icon">
          <i class="bi bi-shield-fill-check"></i>
        </div>

        <div class="logo-text">
  <h2>{{ schoolName }}</h2>
  <p>Learn • Grow • Excel</p>
</div>

        <!-- Close button (mobile only) -->
        <button class="close-btn" @click="$emit('close')">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <!-- Menu -->
      <div class="menu">

        <div
  v-for="item in menuItems"
  :key="item.path"
  class="menu-item"
  :class="{ active: isActive(item.path) }"
  :style="{
    '--item-bg': item.bg,
    '--item-color': item.color
  }"
  @click="go(item.path)"
>
  <span class="icon">
    <i :class="item.icon"></i>
  </span>

  <span class="menu-label">
    {{ item.label }}
  </span>

  <!-- Unseen Count -->
  <span
    v-if="getUnreadCount(item.path) > 0"
    class="unread-badge"
  >
    {{ getUnreadCount(item.path) > 99 ? "99+" : getUnreadCount(item.path) }}
  </span>
</div>

        <hr>

        <div
          v-for="item in secondaryItems"
          :key="item.path"
          class="menu-item"
          :class="{ active: isActive(item.path) }"
          @click="go(item.path)"
        >
          <span class="icon"><i :class="item.icon"></i></span>
          <span>{{ item.label }}</span>
        </div>

      </div>

      <!-- Bottom -->
      <div class="bottom-menu">

       

        <div
  class="menu-item logout-item"
  @click="logout"
>
          <span class="icon"><i class="bi bi-box-arrow-right"></i></span>
          <span>Logout</span>
        </div>

      </div>

    </aside>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter, useRoute } from "vue-router";

import BASE_API from "../config/api.js";

defineProps({
  isOpen: Boolean
});

const emit = defineEmits(["close"]);

const router = useRouter();
const route = useRoute();
const schoolName = ref("School Portal");
const unreadCounts = ref({
  homework: 0,
  classTest: 0,
  complaints: 0
});

let unreadInterval = null;
const menuItems = [
  { path: "/dashboard", icon: "bi bi-house-fill", label: "Home", bg: "#e0ecff", color: "#2563eb" },
  { path: "/attendance", icon: "bi bi-calendar-check-fill", label: "Attendance", bg: "#dcfce7", color: "#16a34a" },
  { path: "/StudentTimetable", icon: "bi bi-clock-fill", label: "Time Table", bg: "#f3e8ff", color: "#9333ea" },
  { path: "/StudentFees", icon: "bi bi-currency-rupee", label: "Fee Details", bg: "#fef3c7", color: "#d97706" },
  {
    path: "/StudentHomework",
    icon: "bi bi-book-fill",
    label: "Homework",
    badge: "homework",
    bg: "#e0f2fe",
    color: "#0284c7"
  },
  {
    path: "/ClassTest",
    icon: "bi bi-clipboard2-check-fill",
    label: "Test",
    badge: "classTest",
    bg: "#e0e7ff",
    color: "#4f46e5"
  },
  {
    path: "/StudentComplaint",
    icon: "bi bi-file-earmark-text-fill",
    label: "Complaints",
    badge: "complaints",
    bg: "#ccfbf1",
    color: "#0d9488"
  },
  { path: "/StudentFeedback", icon: "bi bi-chat-square-heart-fill", label: "Feedback", bg: "#fce7f3", color: "#db2777" },
  { path: "/StudentNoticeboard", icon: "bi bi-megaphone-fill", label: "Notice Board", bg: "#ffedd5", color: "#ea580c" },
  { path: "/ExamTimetable", icon: "bi bi-calendar-event-fill", label: "Exam Time Table", bg: "#ede9fe", color: "#7c3aed" },
  { path: "/ExamResult", icon: "bi bi-file-pdf-fill", label: "Exam Result", bg: "#fee2e2", color: "#dc2626" },
  { path: "/StudentAchievements", icon: "bi bi-trophy-fill", label: "Achievements", bg: "#fef9c3", color: "#ca8a04" },
  { path: "/StudentTransport", icon: "bi bi-bus-front-fill", label: "Transport", bg: "#cffafe", color: "#0891b2" },
  { path: "/StudentProfile", icon: "bi bi-person-circle", label: "Profile", bg: "#e2e8f0", color: "#475569" }
];

function getUnreadCount(path) {
  if (path === "/StudentHomework") {
    return unreadCounts.value.homework;
  }

  if (path === "/ClassTest") {
    return unreadCounts.value.classTest;
  }

  if (path === "/StudentComplaint") {
    return unreadCounts.value.complaints;
  }

  return 0;
}

async function fetchUnreadCounts() {
  try {
    const token = localStorage.getItem("student_token");
    const studentId = localStorage.getItem("student_id");

    if (!token || !studentId) {
      return;
    }

    const response = await fetch(
      `${BASE_API}student/get_unseen_counts.php`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Student-Id": studentId
        }
      }
    );

    const data = await response.json();

    console.log("Sidebar unseen counts:", data);

    if (data.success) {
      unreadCounts.value = {
        homework: Number(data.homework || 0),
        classTest: Number(data.class_test || 0),
        complaints: Number(data.complaints || 0)
      };
    }
  } catch (error) {
    console.error("Failed to load unseen counts:", error);
  }
}
async function fetchSchoolName() {

  try {

    const token = localStorage.getItem("student_token");
    const studentId = localStorage.getItem("student_id");

    const response = await fetch(`${BASE_API}settings/get.php`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Student-Id": studentId
      }
    });

    const data = await response.json();

    if (data.success && data.settings) {

      const name = data.settings.school_name;

      if (name && name.trim() !== "") {
        schoolName.value = name;
      }

    }

  } catch (error) {

    console.error("Failed to load school name:", error);

  }

}
onMounted(() => {
  fetchSchoolName();
  fetchUnreadCounts();

  // Optional: refresh badge counts every 30 seconds
  unreadInterval = setInterval(() => {
    fetchUnreadCounts();
  }, 30000);
});

onBeforeUnmount(() => {
  if (unreadInterval) {
    clearInterval(unreadInterval);
  }
});
// Highlights the menu item matching the current route.
// startsWith so nested routes (e.g. /homework/1) still light up "Homework".
function isActive(path) {
  return route.path === path || route.path.startsWith(path + "/");
}

async function go(path) {

  // Mark section as seen
  if (
    path === "/StudentHomework" ||
    path === "/ClassTest" ||
    path === "/StudentComplaint"
  ) {
    await markAsSeen(path);
  }

  router.push(path);
  emit("close");
}
async function markAsSeen(path) {
  let type = "";

  if (path === "/StudentHomework") {
    type = "homework";
  } else if (path === "/ClassTest") {
    type = "class_test";
  } else if (path === "/StudentComplaint") {
    type = "complaints";
  }

  if (!type) return;

  try {
    const token = localStorage.getItem("student_token");
    const studentId = localStorage.getItem("student_id");

    const response = await fetch(
      `${BASE_API}student/mark_sidebar_seen.php`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "Student-Id": studentId
        },

        body: JSON.stringify({
          type: type
        })
      }
    );

    const data = await response.json();

    if (data.success) {

      if (type === "homework") {
        unreadCounts.value.homework = 0;
      }

      if (type === "class_test") {
        unreadCounts.value.classTest = 0;
      }

      if (type === "complaints") {
        unreadCounts.value.complaints = 0;
      }
    }

  } catch (error) {
    console.error("Mark sidebar seen error:", error);
  }
}

function logout() {
  localStorage.removeItem("student");
  localStorage.removeItem("student_token");
  router.push("/");
}
</script>

<style scoped>

* {
  box-sizing: border-box;
  font-family: Inter, sans-serif;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, .35);
  z-index: 999;
}

.sidebar {
  width: 260px;
  height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  box-shadow: 6px 0 20px rgba(0, 0, 0, .08);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  overflow: hidden;

  /* Mobile default: hidden off-canvas */
  transform: translateX(-100%);
  transition: transform .28s ease;
}

.sidebar.active {
  transform: translateX(0);
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 24px 18px 18px;
  position: relative;
}

.logo-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #fff;
}

.logo-text h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #2563eb;
}

.logo-text p {
  margin-top: 3px;
  font-size: 11px;
  color: #8b8b8b;
}

.close-btn {
  margin-left: auto;
  width: 32px;
  height: 32px;
  border: none;
  background: #f3f5f9;
  color: #5b6b85;
  border-radius: 10px;
  display: none;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
}

.menu {
  flex: 1;
  overflow: auto;
  padding: 5px 12px;
}

.menu::-webkit-scrollbar {
  display: none;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 13px;
  height: 50px;
  padding: 0 12px;
  border-radius: 14px;
  cursor: pointer;
  margin-bottom: 5px;
  font-size: 14.5px;
  font-weight: 500;
  color: #1e293b;
  transition: all 0.22s ease;
}

.menu-item:hover {
  background: var(--item-bg, #eef4ff);
  color: var(--item-color, #2563eb);
}

.menu-item.active {
  background: var(--item-bg, #eaf2ff);
  color: var(--item-color, #2563eb);
  font-weight: 700;
}

.icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 10px;
  background: var(--item-bg, #f1f5f9);
  color: var(--item-color, #475569);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 0.22s ease;
}

.menu-item.active .icon {
  background: var(--item-color, #2563eb);
  color: #ffffff;
  box-shadow: 0 4px 10px rgba(37, 99, 235, 0.22);
}

.menu-item:hover .icon {
  transform: scale(1.05);
}

hr {
  border: none;
  height: 1px;
  background: #ececec;
  margin: 14px 0;
}

.bottom-menu {
  padding: 10px 12px 18px;
  border-top: 1px solid #ececec;
}

.bottom-menu .menu-item {
  margin-bottom: 4px;
}

/* ================= DESKTOP: always visible, no overlay ================= */

@media (min-width: 901px) {
  .sidebar {
    transform: translateX(0) !important;
  }

  .overlay {
    display: none !important;
  }

  .close-btn {
    display: none !important;
  }
}

/* ================= MOBILE: hamburger-driven slide-in ================= */

@media (max-width: 900px) {
  .close-btn {
    display: flex;
  }
}

.logout-item {
  color: #dc2626;
  font-weight: 600;
  background-color: #fee2e2;
  border-radius: 14px;
}

.logout-item .icon {
  background: transparent;
  color: #dc2626;
}

.logout-item:hover {
  background: #fecaca;
  color: #b91c1c;
}

.logout-item:hover .icon {
  color: #b91c1c;
}
.menu-label {
  flex: 1;
}

.unread-badge {
  min-width: 21px;
  height: 21px;
  padding: 0 6px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  border-radius: 20px;

  background: #ef4444;
  color: #fff;

  font-size: 10px;
  font-weight: 700;
  line-height: 1;

  margin-left: auto;
  box-shadow: 0 2px 6px rgba(239, 68, 68, 0.25);
}

.menu-item.active .unread-badge {
  background: #2563eb;
}
</style>