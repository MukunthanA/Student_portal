<template>
  <div class="complaints-wrapper">
    

    <div class="complaints-page">
      <!-- Header Section -->
      <div class="header-section">
        <div class="header-left">
          <div class="header-icon">
          <i class="bi bi-calendar-check"></i>
        </div>
        <div class="header-text">
          <h1 class="main-title">Complaints </h1>
          <p class="sub-title">List of complaints reported by teachers.</p>
        </div>
        </div>
        <div>
          <img src="../assets/images/compliant.png" alt="compliant" class="top-image">
        </div>
        
      </div>

      <!-- Section Title -->
      <h2 class="section-title">Complaints List</h2>

      <!-- Complaint Cards -->
      <div
        class="complaint-card"
        v-for="(item, index) in complaints"
        :key="item.id"
      >
        <div class="card-icon" :class="getComplaintStyle(item, index).bgClass">
          <i :class="['bi', getComplaintStyle(item, index).icon]" :style="{ color: getComplaintStyle(item, index).color }"></i>
        </div>

        <div class="card-body">
          <div class="card-top-row">
            <h3 class="complaint-title">{{ item.title }}</h3>
            <!-- <i class="bi bi-chevron-right card-chevron"></i> -->
          </div>
          <p class="complaint-desc">{{ item.description }}</p>
          <hr class="card-divider" />
          <div class="complaint-date">
            <i class="bi bi-calendar-event"></i> {{ item.date }}
          </div>
        </div>
      </div>

      <div v-if="!complaints.length" class="empty-state">
        <p>No complaints found.</p>
      </div>

      <!-- Note Section -->
      <div class="note-section">
        <div class="note-icon">
          <i class="bi bi-info-circle"></i>
        </div>
        <div class="note-text-wrap">
          <h3 class="note-title">Note</h3>
          <p class="note-text">Please talk to your child and help them improve.</p>
          <p class="note-text">Contact the class teacher if you need any clarification.</p>
        </div>
        <div class="note-illustration">
          <i class="bi bi-clipboard2-check"></i>
        </div>
      </div>
    </div>

   
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import apiFetch from "../config/apiClient";

const complaints = ref([]);




const loadComplaints = async () => {

    try {

        const response = await apiFetch("student/get_complaints.php");

        const result = await response.json();

        console.log("Complaint API", result);

        if (!result.success) {
            complaints.value = [];
            return;
        }

        let data = result.complaints || [];

        // Handle JSON string
        if (typeof data === "string") {
            try {
                data = JSON.parse(data);
            } catch (e) {
                data = [];
            }
        }

        if (!Array.isArray(data)) {
            data = [];
        }

        complaints.value = data.map((item, index) => ({

            id: item.id || index + 1,

            title:
                item.title ||
                item.subject ||
                item.complaint_title ||
                "Complaint",

            description:
                item.description ||
                item.desc ||
                item.complaint ||
                item.message ||
                "",

            date:
                item.date ||
                item.created_at ||
                "",

            type:
                item.type ||
                item.category ||
                "General"

        }));

        console.log("Complaints", complaints.value);

    } catch (error) {

        console.error(error);
        complaints.value = [];

    }

};

// Assigns an icon + color style per complaint.
// Falls back to alternating styles if no matching keyword found.
const styleMap = [
  { keywords: ["homework", "assignment", "study"], icon: "bi-book", bgClass: "bg-blue", color: "#3b6fe0" },
  { keywords: ["discipline", "behaviour", "behavior", "talking", "disturb"], icon: "bi-megaphone", bgClass: "bg-orange", color: "#e8862e" },
  { keywords: ["attendance", "absent", "late"], icon: "bi-calendar-x", bgClass: "bg-purple", color: "#8b5cf6" },
  { keywords: ["uniform", "dress"], icon: "bi-person-badge", bgClass: "bg-green", color: "#22a06b" },
];

const fallbackStyles = [
  { icon: "bi-book", bgClass: "bg-blue", color: "#3b6fe0" },
  { icon: "bi-megaphone", bgClass: "bg-orange", color: "#e8862e" },
  { icon: "bi-calendar-x", bgClass: "bg-purple", color: "#8b5cf6" },
];

const getComplaintStyle = (item, index) => {
  const text = `${item.title || ""} ${item.description || ""}`.toLowerCase();
  const matched = styleMap.find((s) => s.keywords.some((k) => text.includes(k)));
  if (matched) return matched;
  return fallbackStyles[index % fallbackStyles.length];
};
const markComplaintsSeen = async () => {
    try {
        const response = await apiFetch(
            "student/mark_sidebar_seen.php",
            {
                method: "POST",
                body: JSON.stringify({
                    type: "complaints"
                })
            }
        );

        const result = await response.json();

        console.log("Complaints marked seen:", result);

    } catch (error) {
        console.error("Mark complaints seen error:", error);
    }
};
onMounted(() => {
  loadComplaints();
  markComplaintsSeen();
});
</script>

<style scoped>
/* ----- Reset & Base ----- */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    sans-serif;
}

.complaints-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

/* ============================================================
   MOBILE TOP BAR — hidden on desktop, shown on mobile
   ============================================================ */
.mobile-topbar {
  display: none;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(180deg, #1f57e0 0%, #1b4fd6 100%);
  padding: 14px 18px calc(14px + env(safe-area-inset-top, 0px));
  padding-top: calc(env(safe-area-inset-top, 0px) + 14px);
  position: sticky;
  top: 0;
  z-index: 20;
}

.mobile-topbar-title {
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.2px;
}

.icon-btn {
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  position: relative;
  cursor: pointer;
}

.bell-btn {
  position: relative;
}

.badge-dot {
  position: absolute;
  top: -2px;
  right: -4px;
  background: #ef4444;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  min-width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
  border: 2px solid #1b4fd6;
}

/* ============================================================
   PAGE CONTAINER
   ============================================================ */
.complaints-page {
  width: 100%;
  /* max-width: 820px; */
  margin: 0 auto;
  padding: 32px 28px 48px;
  background: #ffffff;
}

/* ----- Header Section ----- */
.header-section {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #e6e9fc;
  border-radius: 14px;
  padding: 0 20px;
  margin-bottom: 32px;
}

.header-icon {
  flex-shrink: 0;
  width: 46px;
  height: 46px;
  border-radius: 10px;
  background: #3b6fe0;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.header-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.main-title {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: -0.4px;
}

.sub-title {
  font-size: 14px;
  color: #6b7280;
  font-weight: 400;
}

/* ----- Section Title ----- */
.section-title {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 18px;
  letter-spacing: -0.3px;
}

/* ----- Complaint Cards ----- */
.complaint-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  background: #ffffff;
  border-radius: 14px;
  padding: 18px 20px;
  margin-bottom: 14px;
  border: 1px solid #eef0f2;
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.04);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.complaint-card:hover {
  box-shadow: 0 4px 12px rgba(16, 24, 40, 0.08);
  transform: translateY(-1px);
}

.card-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
}

.bg-blue { background: #dce8fb; }
.bg-orange { background: #fde8d2; }
.bg-purple { background: #ece4fd; }
.bg-green { background: #d9f2e6; }

.card-body {
  flex: 1;
  min-width: 0;
}

.card-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.complaint-title {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: -0.2px;
}

.card-chevron {
  color: #b0b6c0;
  font-size: 15px;
  flex-shrink: 0;
}

.complaint-desc {
  font-size: 14.5px;
  color: #6b7280;
  line-height: 1.6;
  margin-top: 3px;
  margin-bottom: 10px;
}

.card-divider {
  border: none;
  border-top: 1px solid #f0f1f3;
  margin-bottom: 10px;
}

.complaint-date {
  font-size: 13.5px;
  font-weight: 500;
  color: #6b7280;
  display: flex;
  align-items: center;
  gap: 6px;
}

.complaint-date i {
  font-size: 14px;
  color: #9ca3af;
}

.empty-state {
  text-align: center;
  color: #9ca3af;
  padding: 24px 0;
  font-size: 14px;
}

/* ----- Note Section ----- */
.note-section {
  margin-top: 32px;
  background: #eef2fc;
  border-radius: 14px;
  padding: 20px 22px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.note-icon {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid #3b6fe0;
  color: #3b6fe0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}

.note-text-wrap {
  flex: 1;
}

.note-title {
  font-size: 18px;
  font-weight: 700;
  color: #2f6fe4;
  margin-bottom: 8px;
  letter-spacing: -0.2px;
}

.note-text {
  font-size: 14px;
  color: #4b5563;
  line-height: 1.75;
}

.note-illustration {
  flex-shrink: 0;
  font-size: 30px;
  color: #a9c0f2;
  align-self: center;
}

/* ============================================================
   MOBILE BOTTOM NAV — hidden on desktop, shown on mobile
   ============================================================ */
.mobile-bottom-nav {
  display: none;
  position: sticky;
  bottom: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  border-top: 1px solid #eef0f2;
  padding: 8px 6px calc(8px + env(safe-area-inset-bottom, 0px));
  align-items: center;
  justify-content: space-around;
}

.nav-item {
  background: transparent;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #9ca3af;
  font-size: 11px;
  padding: 4px 8px;
  cursor: pointer;
}

.nav-item i {
  font-size: 20px;
}

.nav-item.active {
  color: #1b4fd6;
}

/* ============================================================
   RESPONSIVE BREAKPOINTS
   ============================================================ */
@media (max-width: 768px) {
  .mobile-topbar {
    display: flex;
  }

  .mobile-bottom-nav {
    display: flex;
  }

  .complaints-page {
    padding: 20px 16px 24px;
    max-width: 100%;
  }

  .header-section {
    border-radius: 12px;
    padding: 16px 18px;
  }

  .main-title {
    font-size: 18px;
  }

  .sub-title {
    font-size: 13px;
  }

  .section-title {
    font-size: 18px;
    margin-bottom: 14px;
  }

  .complaint-card {
    padding: 16px 16px;
    border-radius: 12px;
    margin-bottom: 14px;
    box-shadow: 0 1px 4px rgba(16, 24, 40, 0.06);
  }

  .card-chevron {
    display: none;
  }

  .complaint-title {
    font-size: 16px;
  }

  .complaint-desc {
    font-size: 13.5px;
  }
  .top-image{
    width: 35vw!important;
  }

  .complaint-date {
    font-size: 12.5px;
  }

  .note-section {
    margin-top: 24px;
    padding: 16px 16px;
  }

  .note-illustration {
    display: none;
  }

  .note-title {
    font-size: 18px;
  }

  .note-text {
    font-size: 13px;
  }
  .header-left{
  gap: 10px!important;
}
}

/* Small phones */
@media (max-width: 420px) {
  .complaints-page {
    padding: 16px 12px 20px;
  }
  .top-image{
    width: 35vw;
  }

  .main-title {
    font-size: 18px;
  }

  .header-icon {
    width: 40px;
    height: 40px;
    font-size: 17px;
  }

  .complaint-card {
    padding: 14px 14px;
    gap: 12px;
  }

  .card-icon {
    width: 38px;
    height: 38px;
    font-size: 16px;
  }

  .complaint-title {
    font-size: 15px;
  }

  .complaint-desc {
    font-size: 13px;
  }
}
.top-image{
  width: 25vw;
}
.header-left{
  display: flex;
  gap: 1vw;
}
.header-section{
  justify-content: space-between;
  
}
</style>