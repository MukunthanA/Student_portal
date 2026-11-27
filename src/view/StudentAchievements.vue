<template>
  <div class="achievements-wrapper">

    <!-- ================= Mobile Top Bar ================= -->
    

    <div class="achievements-page">

      <!-- ================= Header Section ================= -->
      <div class="header-section">
        <div class="header-left">
          <div class="header-icon">
          <i class="bi bi-award-fill"></i>
        </div>
        <div class="header-text">
          <h1 class="main-title">Student Achievements</h1>
          <p class="sub-title">Celebrating your child's hard work and success.</p>
        </div>

        </div>
        <div>
          <img src="../assets/images/achievements.png" alt="achievement" class="top-image">
        </div>
        
      </div>

      <!-- ================= Loading ================= -->
      <div v-if="loading" class="skeleton-card"></div>

      <!-- ================= Latest Achievement ================= -->
      <template v-else-if="achievements.length">

        <h2 class="section-title">Latest Achievement</h2>

        <div class="achievement-card featured">
          <div class="achievement-main">
            <div class="achievement-body">
              <span class="category-chip">
              <i :class="['bi', getCategoryIcon(achievements[0].category)]"></i>
              {{ achievements[0].category }}
            </span>

            <h3 class="achievement-title">{{ achievements[0].title }}</h3>
            </div>
            
            <p class="achievement-desc">{{ achievements[0].description }}</p>

            <hr class="achievement-divider" />

            <div class="achievement-date">
              <i class="bi bi-calendar-event"></i>
              Awarded on {{ formatDate(achievements[0].date) }}
            </div>
          </div>

          <div class="achievement-illustration">
            <i class="bi bi-trophy"></i>
          </div>
        </div>

        <!-- ================= Previous Achievements ================= -->
        <template v-if="achievements.length > 1">
          <h2 class="section-title previous-title">Previous Achievements</h2>

          <div class="previous-list">
            <div
              class="achievement-card compact"
              v-for="item in achievements.slice(1)"
              :key="item.id"
            >
              <div class="compact-icon">
                <i :class="['bi', getCategoryIcon(item.category)]"></i>
              </div>

              <div class="achievement-main">
                <span class="category-chip small">{{ item.category }}</span>
                <h4 class="achievement-title small">{{ item.title }}</h4>
                <p class="achievement-desc">{{ item.description }}</p>
                <div class="achievement-date">
                  <i class="bi bi-calendar-event"></i>
                  Awarded on {{ formatDate(item.date) }}
                </div>
              </div>
            </div>
          </div>
        </template>

      </template>

      <!-- ================= Empty State ================= -->
      <div v-else class="empty-state">
        <i class="bi bi-award empty-icon"></i>
        <h3>No Achievements Yet</h3>
        <p>Achievements earned will show up here.</p>
      </div>

      <!-- ================= Note Section ================= -->
      <div class="note-section">
        <div class="note-icon">
          <i class="bi bi-info-circle"></i>
        </div>
        <div class="note-text-wrap">
          <h3 class="note-title">Keep it up!</h3>
          <p class="note-text">Keep working hard and achieve many more milestones.</p>
        </div>
        <div class="note-illustration">
          <i class="bi bi-flag-fill"></i>
        </div>
      </div>

    </div>

   

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import apiFetch from "../config/apiClient";

const achievements = ref([]);
const loading = ref(false);


// The `students` table stores achievements as a JSON column (see the
// `achievements` field on the `students` table). The endpoint below is
// expected to read that column for the given student_id and return it
// already decoded as an array of { id, category, title, description, date }.
// If the backend instead returns it as a raw JSON string, it's parsed here
// defensively so the UI still works either way.
const loadAchievements = async () => {

    loading.value = true;

    try {

        const response = await apiFetch(
            "student/get_achievements.php",
            {
                method: "GET"
            }
        );

        const result = await response.json();

        console.log("API JSON", result);

        if (!result.success) {
            achievements.value = [];
            return;
        }

        let data = result.achievements || [];

        // API may return JSON string
        if (typeof data === "string") {
            try {
                data = JSON.parse(data);
            } catch {
                data = [];
            }
        }

        if (!Array.isArray(data)) {
            data = [];
        }

        achievements.value = data.map((item, index) => ({
            id: item.id || index + 1,
            title: item.title || "",
            description: item.description || item.desc || "",
            date: item.date || "",
            category: item.category || item.type || "Achievement"
        }));

        console.log("Achievements", achievements.value);

    } catch (err) {

        console.error(err);
        achievements.value = [];

    } finally {

        loading.value = false;

    }

};

// UI-only: maps an achievement category to an icon.
const categoryIconMap = [
  { keywords: ["academic"], icon: "bi-star-fill" },
  { keywords: ["sport", "athletic"], icon: "bi-trophy-fill" },
  { keywords: ["art", "music", "creative"], icon: "bi-palette-fill" },
  { keywords: ["leadership"], icon: "bi-flag-fill" },
  { keywords: ["attendance", "discipline"], icon: "bi-patch-check-fill" },
  { keywords: ["community", "service"], icon: "bi-people-fill" },
];

const getCategoryIcon = (category) => {
  const text = (category || "").toLowerCase();
  const found = categoryIconMap.find((c) => c.keywords.some((k) => text.includes(k)));
  return found ? found.icon : "bi-star-fill";
};

// UI-only: formats a date string into "06 Jul 2026".
const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr || "";
  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleDateString("en", { month: "short" });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
};

onMounted(() => {
  loadAchievements();
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    sans-serif;
}

.achievements-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

/* ============================================================
   MOBILE TOP BAR
   ============================================================ */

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
.achievement-body{

    display:flex;
    align-items:center;
    flex-wrap:wrap;
    gap:10px;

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
.achievements-page {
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
  background: #e7e9fd;
  border-radius: 14px;
  padding: 0 20px;
  margin-bottom: 28px;
}

.header-icon {
  flex-shrink: 0;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: #dce8fb;
  color: #3b6fe0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}

.header-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.main-title {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: -0.3px;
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
  margin-bottom: 16px;
  letter-spacing: -0.2px;
}

.previous-title {
  margin-top: 30px;
}

/* ----- Skeleton ----- */
.skeleton-card {
  height: 180px;
  border-radius: 16px;
  background: linear-gradient(90deg, #ececec, #f8f8f8, #ececec);
  background-size: 300%;
  animation: skeleton 1.2s infinite;
}

@keyframes skeleton {
  0% {
    background-position: 100%;
  }
  100% {
    background-position: -100%;
  }
}

/* ----- Achievement Card (featured) ----- */
.achievement-card {
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #eef0f2;
  box-shadow: 0 2px 8px rgba(16, 24, 40, 0.05);
  padding: 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 14px;
}

.achievement-main {
  flex: 1;
  min-width: 0;
}

.category-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #eaf1ff;
  color: #2f6fe4;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
  margin-bottom: 14px;
}

.category-chip.small {
  font-size: 12px;
  padding: 5px 10px;
  margin-bottom: 8px;
}

.achievement-title {
  font-size: 19px;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: -0.2px;
  margin-bottom: 10px;
}

.achievement-title.small {
  font-size: 15px;
  margin-bottom: 6px;
}

.achievement-desc {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.65;
  margin-bottom: 14px;
}

.achievement-divider {
  border: none;
  border-top: 1px solid #eef0f2;
  margin-bottom: 14px;
}

.achievement-date {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: #6b7280;
}

.achievement-date i {
  color: #3b6fe0;
}

.achievement-illustration {
  flex-shrink: 0;
  font-size: 76px;
  color: #cfe0fb;
}

/* ----- Previous Achievements (compact) ----- */
.previous-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 8px;
}

.achievement-card.compact {
  align-items: flex-start;
  padding: 16px 18px;
  gap: 14px;
}

.compact-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #eaf1ff;
  color: #2f6fe4;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
}

/* ----- Empty State ----- */
.empty-state {
  text-align: center;
  padding: 50px 20px;
  color: #9ca3af;
}

.empty-icon {
  font-size: 48px;
  color: #c7d2fe;
  margin-bottom: 14px;
  display: block;
}

.empty-state h3 {
  font-size: 18px;
  color: #374151;
  margin-bottom: 6px;
}

.empty-state p {
  font-size: 14px;
}

/* ----- Note Section ----- */
.note-section {
  margin-top: 30px;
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
  font-size: 17px;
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
   RESPONSIVE
   ============================================================ */
@media (max-width: 768px) {
  

  

  .achievements-page {
    padding: 20px 16px 24px;
    max-width: 100%;
  }

  .header-section {
    border-radius: 12px;
    padding: 16px 18px;
  }
  .top-image{
    width: 35vw!important;
  }

  .main-title {
    font-size: 17px;
  }

  .sub-title {
    font-size: 13px;
  }

  .section-title {
    font-size: 16px;
  }

  .achievement-card {
    padding: 18px;
    border-radius: 14px;
  }

  .achievement-illustration {
    display: none;
  }

  .achievement-title {
    font-size: 17px;
  }

  .note-section {
    margin-top: 24px;
    padding: 16px 16px;
  }

  .note-illustration {
    display: none;
  }

  .note-title {
    font-size: 16px;
  }

  .note-text {
    font-size: 13px;
  }
}

@media (max-width: 420px) {
  .achievements-page {
    padding: 16px 12px 20px;
  }

  .main-title {
    font-size: 16px;
  }
  .top-image{
    width: 35vw;
  }

  .header-icon {
    width: 40px;
    height: 40px;
    font-size: 19px;
  }

  .achievement-card.compact {
    flex-direction: column;
  }
}

.top-image{
  width: 25vw;
}
.header-section{
  justify-content: space-between;

}
.header-left{
  display: flex;
  gap: 1vw;
}
</style>