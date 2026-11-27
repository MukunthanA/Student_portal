<template>
  <div class="class-tests-wrapper">

    <div class="class-tests-page">

      <!-- ================= Header Section ================= -->
      <div class="header-section">
        <div class="header-left">
           <div class="header-icon">
          <i class="bi bi-pencil-square"></i>
        </div>
        <div class="header-text">
          <h1 class="main-title">Class Tests</h1>
          <p class="sub-title">Upcoming and completed tests for your child.</p>
        </div>

        </div>
       
        <div>
          <img src="../assets/images/testpage.png" alt="class test" class="top-image">
        </div>
      </div>

      <!-- ================= Loading ================= -->
      <div v-if="loading" class="skeleton-card"></div>

      <template v-else>

        <!-- ================= Next Upcoming Test (featured) ================= -->
        <template v-if="nextTest">
          <h2 class="section-title">Next Test</h2>

          <div class="test-card featured">
            <div class="test-main">
              <div class="test-body">
                <span class="subject-chip">
                  <i :class="['bi', getSubjectIcon(nextTest.subject)]"></i>
                  {{ nextTest.subject }}
                </span>
                <span class="status-chip" :class="getStatusClass(nextTest.status)">
                  {{ nextTest.status }}
                </span>
              </div>

              <h3 class="test-title">{{ nextTest.test_name }}</h3>

              <p class="test-desc" v-if="nextTest.syllabus">
                <strong>Syllabus:</strong> {{ nextTest.syllabus }}
              </p>
              <p class="test-desc" v-if="nextTest.instructions">
                <strong>Instructions:</strong> {{ nextTest.instructions }}
              </p>

              <hr class="test-divider" />

              <div class="meta-grid">
                <div class="meta-item">
                  <i class="bi bi-calendar-event"></i>
                  {{ formatDate(nextTest.exam_date) }}
                </div>
                <div class="meta-item">
                  <i class="bi bi-clock"></i>
                  {{ formatTime(nextTest.start_time) }}
                </div>
                <div class="meta-item">
                  <i class="bi bi-hourglass-split"></i>
                  {{ formatDuration(nextTest.duration) }}
                </div>
                <div class="meta-item">
                  <i class="bi bi-award"></i>
                  {{ nextTest.total_marks }} marks
                </div>
              </div>
            </div>

            <div class="test-illustration">
              <i class="bi bi-clipboard-check"></i>
            </div>
          </div>
        </template>

        <!-- ================= Other Upcoming Tests ================= -->
        <template v-if="otherUpcoming.length">
          <h2 class="section-title previous-title">Other Upcoming Tests</h2>

          <div class="previous-list">
            <div class="test-card compact" v-for="item in otherUpcoming" :key="'up-' + item.id">
              <div class="compact-icon">
                <i :class="['bi', getSubjectIcon(item.subject)]"></i>
              </div>

              <div class="test-main">
                <div class="test-body">
                  <span class="subject-chip small">{{ item.subject }}</span>
                  
                  <span class="status-chip small" :class="getStatusClass(item.status)">
                    {{ item.status }}
                  </span>
                </div>

                <h4 class="test-title small">{{ item.test_name }}</h4>

                <p class="test-desc" v-if="item.syllabus">
                <strong>Syllabus:</strong> {{ item.syllabus }}
              </p>
              <p class="test-desc" v-if="nextTest.instructions">
                <strong>Instructions:</strong> {{ item.instructions }}
              </p>

                <div class="meta-grid">
                  <div class="meta-item">
                    <i class="bi bi-calendar-event"></i>
                    {{ formatDate(item.exam_date) }}
                  </div>
                  <div class="meta-item">
                    <i class="bi bi-clock"></i>
                    {{ formatTime(item.start_time) }}
                  </div>
                  <div class="meta-item">
                    <i class="bi bi-hourglass-split"></i>
                    {{ formatDuration(item.duration) }}
                  </div>
                  <div class="meta-item">
                    <i class="bi bi-award"></i>
                    {{ item.total_marks }} marks
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- ================= Completed Tests ================= -->
        <template v-if="completedTests.length">
          <h2 class="section-title previous-title">Completed Tests</h2>

          <div class="previous-list">
            <div class="test-card compact" v-for="item in completedTests" :key="'done-' + item.id">
              <div class="compact-icon">
                <i :class="['bi', getSubjectIcon(item.subject)]"></i>
              </div>

              <div class="test-main">
                <div class="test-body">
                  <span class="subject-chip small">{{ item.subject }}</span>
                  <span class="status-chip small" :class="getStatusClass(item.status)">
                    {{ item.status }}
                  </span>
                </div>

                <h4 class="test-title small">{{ item.test_name }}</h4>

                <template v-if="item.marks_obtained !== null">
                  <div class="score-row">
                    <div class="score-track">
                      <div
                        class="score-fill"
                        :class="getScoreClass(item)"
                        :style="{ width: getPercent(item) + '%' }"
                      ></div>
                    </div>
                    <span class="score-value small" :class="getScoreClass(item)">
                      {{ item.marks_obtained }}/{{ item.total_marks }}
                    </span>
                  </div>
                  <div class="test-footer">
                    <div class="test-date">
                      <i class="bi bi-calendar-event"></i>
                      Taken on {{ formatDate(item.exam_date) }}
                    </div>
                    <span class="grade-badge small" :class="getScoreClass(item)">
                      {{ getPercent(item) }}% · {{ getGradeLabel(item) }}
                    </span>
                  </div>
                </template>

                <template v-else>
                  <div class="test-footer">
                    <div class="test-date">
                      <i class="bi bi-calendar-event"></i>
                      Taken on {{ formatDate(item.exam_date) }}
                    </div>
                    <span class="grade-badge small awaiting">Result awaited</span>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </template>

        <!-- ================= Empty State ================= -->
        <div v-if="!nextTest && !otherUpcoming.length && !completedTests.length" class="empty-state">
          <i class="bi bi-clipboard-x empty-icon"></i>
          <h3>No Class Tests Yet</h3>
          <p>Class tests will show up here once they're scheduled.</p>
        </div>

      </template>

      <!-- ================= Note Section ================= -->
      <div class="note-section">
        <div class="note-icon">
          <i class="bi bi-info-circle"></i>
        </div>
        <div class="note-text-wrap">
          <h3 class="note-title">Stay prepared!</h3>
          <p class="note-text">Check the syllabus for each upcoming test and revise a little every day.</p>
        </div>
        <div class="note-illustration">
          <i class="bi bi-graph-up-arrow"></i>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import apiFetch from "../config/apiClient";

const classTests = ref([]);
const loading = ref(false);

// The `class_tests` table holds scheduled tests for a grade/section
// (test_name, subject, exam_date, start_time, duration, total_marks,
// syllabus, instructions, status). The endpoint below joins in the
// student's own result (marks_obtained) where one exists, so completed
// tests can show a score and upcoming ones show schedule details instead.
const loadClassTests = async () => {

    loading.value = true;

    try {

        const response = await apiFetch(
            "student/get_class_tests.php",
            {
                method: "GET"
            }
        );

        const result = await response.json();

        console.log("API JSON", result);

        if (!result.success) {
            classTests.value = [];
            return;
        }

        let data = result.class_tests || [];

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

        classTests.value = data.map((item, index) => ({
            id: item.id || index + 1,
            subject: item.subject || "General",
            test_name: item.test_name || "Class Test",
            exam_date: item.exam_date || "",
            start_time: item.start_time || "",
            duration: Number(item.duration ?? 0),
            total_marks: Number(item.total_marks ?? 0),
            syllabus: item.syllabus || "",
            instructions: item.instructions || "",
            status: item.status || "Upcoming",
            marks_obtained:
                item.marks_obtained === null || item.marks_obtained === undefined || item.marks_obtained === ""
                    ? null
                    : Number(item.marks_obtained)
        }));

        console.log("Class Tests", classTests.value);

    } catch (err) {

        console.error(err);
        classTests.value = [];

    } finally {

        loading.value = false;

    }

};

// The single soonest upcoming test, shown as the featured card.
const nextTest = computed(() => {
  const upcoming = classTests.value
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => new Date(a.exam_date) - new Date(b.exam_date));
  return upcoming.length ? upcoming[0] : null;
});

// Remaining upcoming tests (excluding the featured one).
const otherUpcoming = computed(() => {
  const upcoming = classTests.value
    .filter((t) => t.status !== "Completed")
    .sort((a, b) => new Date(a.exam_date) - new Date(b.exam_date));
  return upcoming.slice(1);
});

// Completed tests, most recent first.
const completedTests = computed(() => {
  return classTests.value
    .filter((t) => t.status === "Completed")
    .sort((a, b) => new Date(b.exam_date) - new Date(a.exam_date));
});

// UI-only: maps a subject to an icon.
const subjectIconMap = [
  { keywords: ["math", "maths", "algebra", "geometry"], icon: "bi-calculator-fill" },
  { keywords: ["science", "physics", "chemistry", "biology"], icon: "bi-flask-fill" },
  { keywords: ["english", "language", "literature"], icon: "bi-journal-text" },
  { keywords: ["history", "social", "geography"], icon: "bi-globe-americas" },
  { keywords: ["computer", "coding", "ict"], icon: "bi-laptop-fill" },
  { keywords: ["art", "music", "creative"], icon: "bi-palette-fill" },
];

const getSubjectIcon = (subject) => {
  const text = (subject || "").toLowerCase();
  const found = subjectIconMap.find((c) => c.keywords.some((k) => text.includes(k)));
  return found ? found.icon : "bi-book-half";
};

// UI-only: status badge color.
const getStatusClass = (status) => {
  const s = (status || "").toLowerCase();
  if (s === "completed") return "status-completed";
  if (s === "ongoing") return "status-ongoing";
  return "status-upcoming";
};

// UI-only: percentage score for a completed test.
const getPercent = (item) => {
  if (!item.total_marks) return 0;
  return Math.round((item.marks_obtained / item.total_marks) * 100);
};

const getScoreClass = (item) => {
  const pct = getPercent(item);
  if (pct >= 80) return "score-excellent";
  if (pct >= 60) return "score-good";
  if (pct >= 40) return "score-average";
  return "score-low";
};

const getGradeLabel = (item) => {
  const pct = getPercent(item);
  if (pct >= 80) return "Excellent";
  if (pct >= 60) return "Good";
  if (pct >= 40) return "Average";
  return "Needs Work";
};

// UI-only: formats a date string into "22 Jul 2026".
const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr || "";
  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleDateString("en", { month: "short" });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
};

// UI-only: formats "00:12:00" into "12:00 AM".
const formatTime = (timeStr) => {
  if (!timeStr) return "";
  const [h, m] = timeStr.split(":");
  const hour = parseInt(h, 10);
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${m} ${period}`;
};

// UI-only: formats minutes into "55 min" or "1 hr 15 min".
const formatDuration = (mins) => {
  if (!mins) return "";
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem ? `${hrs} hr ${rem} min` : `${hrs} hr`;
};
const markClassTestSeen = async () => {
    try {
        const response = await apiFetch(
            "student/mark_sidebar_seen.php",
            {
                method: "POST",
                body: JSON.stringify({
                    type: "class_test"
                })
            }
        );

        const result = await response.json();

        console.log("Class test marked seen:", result);

    } catch (error) {
        console.error("Mark class test seen error:", error);
    }
};
onMounted(() => {
  loadClassTests();
  markClassTestSeen();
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

.class-tests-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

/* ============================================================
   PAGE CONTAINER
   ============================================================ */
.class-tests-page {
  width: 100%;
  margin: 0 auto;
  padding: 32px 28px 48px;
  background: #ffffff;
}

/* ----- Header Section ----- */
.header-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: #e7e8fb;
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
  font-size: 18px;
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

/* ----- Test Card (featured) ----- */
.test-card {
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

.test-main {
  flex: 1;
  min-width: 0;
}

.test-body {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.subject-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #eaf1ff;
  color: #2f6fe4;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
}

.subject-chip.small {
  font-size: 12px;
  padding: 5px 10px;
}

.status-chip {
  display: inline-flex;
  align-items: center;
  font-size: 12.5px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
}

.status-chip.small {
  font-size: 11.5px;
  padding: 5px 10px;
}

.status-upcoming {
  background: #eaf1ff;
  color: #2f6fe4;
}

.status-ongoing {
  background: #fef3c7;
  color: #d97706;
}

.status-completed {
  background: #dcfce7;
  color: #16a34a;
}

.test-title {
  font-size: 19px;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: -0.2px;
  margin-bottom: 10px;
}

.test-title.small {
  font-size: 15px;
  margin-bottom: 10px;
}
.test-desc {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.65;
  margin-bottom: 10px;
}
.test-desc strong {
  color: #374151;
  font-weight: 600;
}

/* ----- Meta grid (date / time / duration / marks) ----- */
.meta-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: #6b7280;
}

.meta-item i {
  color: #3b6fe0;
}

/* ----- Score bar ----- */
.score-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.score-track {
  flex: 1;
  height: 8px;
  border-radius: 999px;
  background: #eef0f2;
  overflow: hidden;
}

.score-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.4s ease;
}

.score-value {
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
}

.score-value.small {
  font-size: 13px;
}

.score-excellent {
  background: #16a34a;
  color: #16a34a;
}
.score-good {
  background: #3b6fe0;
  color: #3b6fe0;
}
.score-average {
  background: #d97706;
  color: #d97706;
}
.score-low {
  background: #dc2626;
  color: #dc2626;
}

.test-divider {
  border: none;
  border-top: 1px solid #eef0f2;
  margin-bottom: 14px;
}

.test-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.test-date {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: #6b7280;
}

.test-date i {
  color: #3b6fe0;
}

.grade-badge {
  font-size: 12.5px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 8px;
  background: #eaf1ff;
}

.grade-badge.small {
  font-size: 11.5px;
  padding: 4px 9px;
}

.grade-badge.score-excellent {
  background: #dcfce7;
  color: #16a34a;
}
.grade-badge.score-good {
  background: #eaf1ff;
  color: #3b6fe0;
}
.grade-badge.score-average {
  background: #fef3c7;
  color: #d97706;
}
.grade-badge.score-low {
  background: #fee2e2;
  color: #dc2626;
}

.grade-badge.awaiting {
  background: #f3f4f6;
  color: #6b7280;
}

.test-illustration {
  flex-shrink: 0;
  font-size: 76px;
  color: #cfe0fb;
}

/* ----- Previous Tests (compact) ----- */
.previous-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 8px;
}

.test-card.compact {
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

  .class-tests-page {
    padding: 20px 16px 24px;
    max-width: 100%;
  }

  .header-section {
    border-radius: 12px;
    padding: 16px 18px;
  }

  .main-title {
    font-size: 17px;
  }

  .sub-title {
    font-size: 13px;
  }

  .section-title {
    font-size:18px;
  }

  .test-card {
    padding: 18px;
    border-radius: 14px;
  }

  .test-illustration {
    display: none;
  }

  .test-title {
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
    font-size:18px;
  }

  .note-text {
    font-size: 13px;
  }
  .top-image{
    width: 35vw!important;
  }
}

@media (max-width: 420px) {
  .class-tests-page {
    padding: 16px 12px 20px;
  }

  .main-title {
    font-size:18px;
  }
  .top-image{
    width: 35vw;
  }

  .header-icon {
    width: 40px;
    height: 40px;
    font-size: 19px;
  }

  .test-card.compact {
    flex-direction: column;
  }

  .test-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
.top-image{
  width: 25vw;
}
.header-left{
  display: flex;
  gap: 1vw;
}
</style>