<template>
  <div class="dashboard-page">

    <!-- ================= Hero / Greeting ================= -->
    <div class="hero-section">
      <div class="hero-shape shape-a"></div>
      <div class="hero-shape shape-b"></div>

      <div class="hero-content">
        <div class="greeting">
          <p class="greeting-eyebrow">Hello,</p>
          <h1 class="greeting-title">Welcome Back!</h1>
          <p class="greeting-subtitle">Here's what's happening today.</p>
        </div>
      </div>
    </div>

    <div class="page-inner">

      <!-- ================= Loading ================= -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Loading student data...</p>
      </div>

      <!-- ================= Error ================= -->
      <div v-else-if="!studentData" class="error-state">
        <p>⚠️ No student data found</p>
        <button @click="goToLogin" class="action-btn">Go to Login</button>
      </div>

      <!-- ================= Main Content ================= -->
      <template v-else>

        
<div class="attendance-summary-card">

    <div class="attendance-summary-main">

        <div class="attendance-summary-left">

            <!-- Header -->
            <div class="attendance-title-row">

                <div class="attendance-main-icon">
                    <i class="bi bi-calendar2-check"></i>
                </div>

                <div class="attendance-heading-content">

                    <h3>Attendance</h3>

                    <p>This Month</p>

                    <!-- TODAY STATUS -->
                    <div
                        class="today-attendance-status"
                        :class="{
                            'today-present':
                                todayAttendance?.marked &&
                                todayAttendance?.attendance?.status === 'Present',

                            'today-absent':
                                todayAttendance?.marked &&
                                todayAttendance?.attendance?.status === 'Absent',

                            'today-halfday':
                                todayAttendance?.marked &&
                                todayAttendance?.attendance?.status === 'Half Day',

                            'today-not-marked':
                                !todayAttendance?.marked
                        }"
                    >

                        <i
                            :class="[
                                'bi',

                                !todayAttendance?.marked
                                    ? 'bi-clock'
                                    : todayAttendance?.attendance?.status === 'Present'
                                    ? 'bi-check-circle-fill'
                                    : todayAttendance?.attendance?.status === 'Absent'
                                    ? 'bi-x-circle-fill'
                                    : 'bi-clock-fill'
                            ]"
                        ></i>

                        <span>
                            Today:
                            {{
                                todayAttendance?.marked
                                    ? todayAttendance?.attendance?.status
                                    : 'Not Marked'
                            }}
                        </span>

                    </div>

                </div>

            </div>


            <!-- Monthly Counts -->
            <div class="attendance-counts">

                <div class="attendance-count-item present-count">

                    <strong>
                        {{ todayAttendance?.monthly_summary?.present ?? 0 }}
                    </strong>

                    <span>Present</span>

                </div>


                <div class="attendance-count-item absent-count">

                    <strong>
                        {{ todayAttendance?.monthly_summary?.absent ?? 0 }}
                    </strong>

                    <span>Absent</span>

                </div>


                <div class="attendance-count-item halfday-count">

                    <strong>
                        {{ todayAttendance?.monthly_summary?.half_day ?? 0 }}
                    </strong>

                    <span>Half Day</span>

                </div>

            </div>

        </div>


        <!-- Monthly Percentage -->
        <div class="attendance-percentage-section">

            <div
                class="attendance-circle"
                :style="{
                    '--attendance-percent':
                        (todayAttendance?.monthly_summary?.attendance_percentage ?? 0)
                        * 3.6 + 'deg'
                }"
            >

                <div class="attendance-circle-inner">

                    <strong>
                        {{
                            Math.round(
                                todayAttendance?.monthly_summary
                                    ?.attendance_percentage ?? 0
                            )
                        }}%
                    </strong>

                </div>

            </div>

            <!-- DON'T call this Present -->
            <span>Attendance</span>

        </div>

    </div>


    <!-- History -->
    <router-link
        to="/attendance"
        class="attendance-history-link"
    >

        <div>
            <i class="bi bi-calendar2"></i>
            <span>View Attendance History</span>
        </div>

        <i class="bi bi-chevron-right"></i>

    </router-link>

</div>
        <div class="content-columns">

          <!-- ============ Main Column ============ -->
          <div class="main-column">
            <div class="desktop-onl">
              
            <h2 class="section-heading">Quick Access</h2>

            <div class="quick-access-grid">
              <router-link
                v-for="item in quickAccessItems"
                :key="item.path"
                :to="item.path"
                class="quick-item"
              >
                <div class="quick-icon" :style="{ background: item.bg }">
                  <i :class="['bi', item.icon]" :style="{ color: item.color }"></i>
                </div>
                <span>{{ item.label }}</span>
              </router-link>
            </div>
            </div>
            <!-- Banner (mobile: inline here / desktop: hidden, shown in sidebar) -->
            <div class="event-banner mobile-only" v-if="featuredEvent">
              <div class="banner-icon">
                <i class="bi bi-megaphone-fill"></i>
              </div>
              <div class="banner-body">

    <div class="banner-title">

    <h4>{{ featuredEvent.title }}</h4>

    <span
        v-if="isTodayNotice(featuredEvent.date)"
        class="today-badge"
    >
        <i class="bi bi-bell-fill"></i>
        TODAY
    </span>

</div>

    <p>{{ featuredEvent.description }}</p>

    <div class="banner-date">
        <i class="bi bi-calendar-event"></i>
        {{ featuredEvent.date }}
    </div>

</div>
              <router-link to="/StudentNoticeboard" class="view-all-pill">View All</router-link>
            </div>
            <!-- Mobile Calendar -->
<!-- ================= Upcoming Events ================= -->
<template v-if="upcomingEvents && upcomingEvents.length > 0">
    <div class="mini-dashboard-card upcoming-events-summary">
        <!-- Header -->
        <div class="mini-card-header">
            <div class="mini-card-heading">
                <!-- Event Icon -->
                <div class="mini-header-icon event-header-icon">
                    <i class="bi bi-calendar-event-fill"></i>
                </div>
                <div class="mini-heading-text">
                    <h3>Upcoming Events</h3>
                    <span class="event-count">
                        {{ upcomingEvents.length }} Upcoming
                    </span>
                </div>
            </div>
            <!-- View All -->
            <router-link
                to="/StudentNoticeboard"
                class="mini-view-all event-view-all"
            >
                View All
                <i class="bi bi-chevron-right"></i>
            </router-link>
        </div>
        <!-- ================= Event List ================= -->
        <div class="mini-card-list">
            <div
                v-for="ev in upcomingEvents.slice(0, 2)"
                :key="ev.id"
                class="mini-list-item event-list-item"
            >
                <!-- Date Calendar -->
                <div class="event-date-calendar">
                    <span>
                        {{ getMonthName(ev.date) }}
                    </span>
                    <strong>
                        {{ getDayNumber(ev.date) }}
                    </strong>
                </div>
                <!-- Event Information -->
                <div class="mini-item-info">
                    <h4>
                        {{ ev.title }}
                    </h4>
                    <div class="event-details">
                        <span v-if="ev.date">
                            <i class="bi bi-calendar3"></i>
                            {{ formatDashboardDate(ev.date) }}
                        </span>
                        <span
                            v-if="ev.content"
                            class="event-description"
                        >
                            {{ ev.content }}
                        </span>
                    </div>
                </div>
                <!-- Today -->
                <span v-if="isTodayNotice(ev.date)"  class="mini-status event-today">
                    Today
                </span>
                <!-- Upcoming -->
                <span v-else class="mini-status event-upcoming">Upcoming</span>
            </div>
        </div>
    </div>
</template>
<!-- ================= Homework ================= -->
<template v-if="currentHomework && currentHomework.length > 0">
    <div class="mini-dashboard-card homework-summary">
        <!-- Header -->
        <div class="mini-card-header">
            <div class="mini-card-heading">
                <div class="mini-header-icon homework-header-icon">
                    <i class="bi bi-journal-text"></i>
                </div>
                <div class="mini-heading-text">
                    <h3>Homework</h3>
                    <span class="homework-count">
                        {{ currentHomework.length }} Pending
                    </span>
                </div>
            </div>
            <router-link
                to="/StudentHomework"
                class="mini-view-all homework-view-all"
            >
                View All
                <i class="bi bi-chevron-right"></i>
            </router-link>

        </div>
        <!-- Homework List -->
        <div class="mini-card-list">
            <div
                v-for="hw in currentHomework.slice(0, 2)"
                :key="hw.id"
                class="mini-list-item homework-list-item"
            >
                <!-- Purple dot -->
                <div class="homework-list-dot"></div>
                <!-- Information -->
                <div class="mini-item-info">
                    <h4>{{ hw.subject || "General" }}<template v-if="hw.title">
                         – {{ hw.title }}
                        </template>
                    </h4>
                    <p class="homework-due-date">
                        Due: {{ formatDashboardDate(hw.due_date) }}
                    </p>
                </div>
                <!-- Status -->
                <span
                    class="mini-status"
                    :class="getHomeworkDashboardStatus(hw).class"
                >
                    {{ getHomeworkDashboardStatus(hw).label }}
                </span>
            </div>
        </div>
    </div>
</template>
<!-- ================= Class Test ================= -->
<template v-if="upcomingClassTests && upcomingClassTests.length > 0">
    <div class="mini-dashboard-card class-test-summary">
        <!-- Header -->
        <div class="mini-card-header">
            <div class="mini-card-heading">
                <div class="mini-header-icon test-header-icon">
                    <i class="bi bi-journal-check"></i>
                </div>
                <div class="mini-heading-text">
                    <h3>Class Test</h3>
                    <span class="test-count">
                        {{ upcomingClassTests.length }} Upcoming
                    </span>
                </div>
            </div>
            <router-link
                to="/ClassTest"
                class="mini-view-all test-view-all">
                View All
                <i class="bi bi-chevron-right"></i>
            </router-link>
        </div>
        <!-- Test Items -->
        <div class="mini-card-list">
            <div
                v-for="test in upcomingClassTests.slice(0, 2)"
                :key="test.id"
                class="mini-list-item test-list-item">
                <!-- Date -->
                <div class="test-date-calendar">
                    <span>{{ getMonthName(test.exam_date) }}</span>
                    <strong>{{ getDayNumber(test.exam_date) }}</strong>
                </div>
                <!-- Test information -->
                <div class="mini-item-info">
                    <h4>
                        {{ test.subject || "Class Test" }}
                        <template v-if="test.test_name">
                            – {{ test.test_name }}
                        </template>
                    </h4>
                    <div class="test-details">
                        <span v-if="test.exam_date">
                            <i class="bi bi-calendar3"></i>
                            {{ formatDashboardDate(test.exam_date) }}
                        </span>
                        <span v-if="test.total_marks">
                            <i class="bi bi-file-earmark-check"></i>
                            {{ test.total_marks }} Marks
                        </span>
                    </div>
                </div>
                <!-- Status -->
                <span class="mini-status test-upcoming">
                    Upcoming
                </span>
            </div>
        </div>
    </div>
</template>
          </div>
          <!-- ============ Side Column (desktop only) ============ -->
          <div class="side-column desktop-only">
            <div
                    class="event-banner"
                    v-if="featuredEvent"
                    :style="{
                        background:
                            featuredEvent.priority=='High'
                                ? '#FEE2E2'
                                : featuredEvent.priority=='Medium'
                                ? '#FEF3C7'
                                : '#DBEAFE'
                    }"
                >
              <div class="banner-icon">
                <i class="bi bi-megaphone-fill"></i>
              </div>
              <div class="banner-body">
                <h4>{{ featuredEvent.title }}</h4>
                <p>{{ featuredEvent.description }}</p>
                <div class="banner-date">
                  <i class="bi bi-calendar-event"></i> {{ featuredEvent.date }}
                </div>
              </div>
              <router-link to="/StudentNoticeboard" class="view-all-pill">View All</router-link>
            </div>

            <div class="calendar-widget">
              <div class="calendar-header">
                <button class="cal-nav" @click="previousMonth" aria-label="Previous month">
                  <i class="bi bi-chevron-left"></i>
                </button>
                <span class="calendar-title">{{ calendarMonthLabel }}</span>
                <button class="cal-nav" @click="nextMonth" aria-label="Next month">
                  <i class="bi bi-chevron-right"></i>
                </button>
              </div>

              <div class="calendar-grid">
                <span class="cal-weekday" v-for="wd in weekdayLabels" :key="wd">{{ wd }}</span>

                <div
                    class="cal-day"
                    v-for="(cell,index) in calendarCells"
                    :key="index"
                    :class="{
                        muted: !cell.inMonth,
                        today: cell.isToday,
                        event: cell.hasEvent
                    }"
                >
                    {{ cell.day }}

                    <span
                        v-if="cell.status"
                        class="attendance-dot"
                        :class="{
                            present: cell.status === 'Present',
                            absent: cell.status === 'Absent',
                            halfday: cell.status === 'Half Day'
                        }"
                    ></span>
                </div>
              </div>
            </div>

          </div>

        </div>

        <!-- ================= Exam Result Comparison ================= -->
        <template v-if="!examComparisonLoading && examComparison && examComparison.current_exam">

            <div class="section-heading-row">
                <h2 class="section-heading">Exam Result</h2>
                <router-link to="/ExamResult" class="view-all-link">View All</router-link>
            </div>

            <div class="exam-compare-card">
                <div class="exam-compare-header">
                    <div class="exam-compare-titles">
                        <span class="exam-compare-current">
                            {{ examComparison.current_exam.title }}
                        </span>

                        <i
                            v-if="examComparison.previous_exam"
                            class="bi bi-arrow-left-right"
                        ></i>

                        <span
                            v-if="examComparison.previous_exam"
                            class="exam-compare-previous"
                        >
                            {{ examComparison.previous_exam.title }}
                        </span>
                    </div>

                    <!-- With Previous Exam -->
                    <div
                        v-if="examComparison.previous_exam"
                        class="exam-compare-overall"
                        :class="examComparison.overall_change >= 0 ? 'trend-up' : 'trend-down'"
                    >
                        <i
                            :class="[
                                'bi',
                                examComparison.overall_change >= 0
                                    ? 'bi-graph-up-arrow'
                                    : 'bi-graph-down-arrow'
                            ]"
                        ></i>

                        {{ examComparison.current_exam.overall_percentage }}%

                        <span class="overall-change-pill">
                            {{ examComparison.overall_change >= 0 ? '+' : '' }}
                            {{ examComparison.overall_change }}%
                        </span>
                    </div>

                    <!-- No Previous Exam -->
                    <div v-else class="exam-compare-overall">
                        {{ examComparison.current_exam.overall_percentage }}%
                    </div>
                </div>

                <!-- ================= Table ================= -->
                <div class="exam-compare-table">

                    <!-- WITH PREVIOUS EXAM -->
                    <template v-if="examComparison.previous_exam">
                        <div class="ect-head">
                            <span class="ect-subject">Subject</span>
                            <span class="ect-num">Current</span>
                            <span class="ect-num">Previous</span>
                            <span class="ect-num">Change</span>
                        </div>

                        <div
                            v-for="sub in examComparison.subjects"
                            :key="'comparison-' + sub.subject"
                            class="ect-row"
                            :class="{ 'ect-row-down': sub.trend === 'down' }"
                        >
                            <span class="ect-subject">
                                <i
                                    v-if="sub.trend === 'down'"
                                    class="bi bi-exclamation-triangle-fill ect-warn-icon"
                                ></i>
                                {{ sub.subject }}
                            </span>

                            <span class="ect-num">
                                {{ sub.current_marks }}/{{ sub.current_max }}
                            </span>

                            <span class="ect-num">
                                {{ sub.previous_marks }}/{{ sub.previous_max }}
                            </span>

                            <span
                                class="ect-num"
                                :class="
                                    sub.trend === 'down'
                                        ? 'ect-change-down'
                                        : sub.trend === 'up'
                                        ? 'ect-change-up'
                                        : 'ect-change-same'
                                "
                            >
                                <i
                                    :class="[
                                        'bi',
                                        sub.trend === 'down'
                                            ? 'bi-arrow-down'
                                            : sub.trend === 'up'
                                            ? 'bi-arrow-up'
                                            : 'bi-dash'
                                    ]"
                                ></i>
                                {{ sub.change >= 0 ? '+' : '' }}{{ sub.change }}
                            </span>
                        </div>
                    </template>

                    <!-- NO PREVIOUS EXAM -->
                    <template v-else>
                        <div class="ect-head">
                            <span class="ect-subject">Subject</span>
                            <span class="ect-num">Marks</span>
                            <span class="ect-num">Percentage</span>
                        </div>

                        <div
                            v-for="sub in examComparison.subjects"
                            :key="'current-' + sub.subject"
                            class="ect-row"
                        >
                            <span class="ect-subject">{{ sub.subject }}</span>

                            <span class="ect-num">
                                {{ sub.current_marks }}/{{ sub.current_max }}
                            </span>

                            <span
                                class="ect-num"
                                :class="
                                    sub.current_percentage >= 35
                                        ? 'ect-change-up'
                                        : 'ect-change-down'
                                "
                            >
                                {{ sub.current_percentage }}%
                            </span>
                        </div>
                    </template>
                </div>

                <p
                    v-if="!examComparison.previous_exam"
                    class="exam-compare-note"
                >
                    This is your first recorded exam — comparison will show once a previous exam is available.
                </p>
            </div>
        </template>

      </template>

    </div>

  </div>

</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import apiFetch from "../config/apiClient";

const router = useRouter();
const studentData = ref(null);
const loading = ref(false);
const eventMap = ref({})

/* =====================================================
   Student data (unchanged logic, kept from original page)
===================================================== */

const getStudentId = () => {
  const stored = localStorage.getItem("student");
  if (stored) {
    try {
      const data = JSON.parse(stored);
      return data.id || data.student_id || null;
    } catch (e) {
      return null;
    }
  }
  return null;
};
const examComparison = ref(null);
const examComparisonLoading = ref(false);

const loadExamComparison = async () => {
    examComparisonLoading.value = true;
    try {
        const response = await apiFetch("student/get_exam_comparison.php", { method: "GET" });
        const result = await response.json();
        if (result.success) {
            examComparison.value = result;
        } else {
            examComparison.value = null;
            console.log(result.message);
        }
    } catch (err) {
        console.error("Exam Comparison API Error:", err);
        examComparison.value = null;
    } finally {
        examComparisonLoading.value = false;
    }
};
const fetchStudentData = async () => {

    loading.value = true;

    try {

        const response = await apiFetch(
            "student/get_student.php",
            {
                method: "GET"
            }
        );

        const result = await response.json();

        console.log("Student API:", result);

        if (result.success) {

            studentData.value = result.student || {};
            console.log("Student Data:", studentData.value);
    console.log("Grade ID:", studentData.value.grade_id);

            localStorage.setItem(
                "student",
                JSON.stringify(studentData.value)
            );

        } else {

            console.log(result.message);

            studentData.value = {};

            if (
                result.message === "Token Missing" ||
                result.message === "Invalid Token" ||
                result.message === "Student not found"
            ) {

                localStorage.removeItem("student");
                localStorage.removeItem("student_token");
                localStorage.removeItem("student_id");

                router.push("/login");

            }

        }

    } catch (err) {

        console.error("Student API Error:", err);

        studentData.value = {};

    } finally {

        loading.value = false;

    }

};

const getInitials = (name) => {
  if (!name) return "S";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

const goToLogin = () => {
  router.push("/login");
};

/* =====================================================
   Quick Access (UI only — same routes as the sidebar menu)
===================================================== */

const quickAccessItems = [
 
  { path: "/StudentTimetable", icon: "bi-clock-fill", label: "Time Table", bg: "#F97316", color: "#FFFFFF" },
  { path: "/StudentFees", icon: "bi-currency-rupee", label: "Fee Details", bg: "#2563EB", color: "#FFFFFF" },
  { path: "/StudentHomework", icon: "bi-book-fill", label: "Homework", bg: "#FCE7F3", color: "#DB2777" },
  { path: "/StudentComplaint", icon: "bi-file-earmark-text-fill", label: "Complaints", bg: "#CCFBF1", color: "#0D9488" },
  { path: "/StudentNoticeboard", icon: "bi-megaphone-fill", label: "Notice Board", bg: "#EDE9FE", color: "#7C3AED" },
  { path: "/ExamTimetable", icon: "bi-calendar-event-fill", label: "Exam Time Table", bg: "#DBEAFE", color: "#2563EB" },
  { path: "/ExamResult", icon: "bi-file-earmark-check-fill", label: "Exam Result", bg: "#DCFCE7", color: "#16A34A" },
  { path: "/StudentAchievements", icon: "bi-trophy-fill", label: "Achievements", bg: "#FFEDD5", color: "#F97316" },{
  path: "/ClassTest",
  icon: "bi-journal-check",
  label: "Class Test",
  bg: "#FEF3C7",
  color: "#D97706"
},
];

/* =====================================================
   Events (placeholder data — wire up to a notices/events
   API when one is available; shape kept simple on purpose
   so it's a drop-in replacement: { id, title, description,
   date, time, icon, bg, color })
===================================================== */

const featuredEvent = ref(null)
const upcomingEvents = ref([])

const loadNotices = async () => {

    try {

        const response = await apiFetch(
            "announcement/get_notices.php",
            {
                method: "GET"
            }
        )

        const result = await response.json()

        console.log(result)

        if (!result.success) return

        // Copy notices
        const notices = [...result.notices]
        eventMap.value = {}

notices.forEach(item => {
    if (item.announcement_date) {
        eventMap.value[item.announcement_date] = true
    }
})

        // Priority order
        const order = {
            High: 1,
            Medium: 2,
            Low: 3
        }

        notices.sort((a, b) => {
            return (order[a.priority] || 99) - (order[b.priority] || 99)
        })

        // Highest priority notice
        if (notices.length > 0) {

            const top = notices[0]

            featuredEvent.value = {
                id: top.id,
                title: top.title,
                description: top.content,
                date: top.announcement_date,
                icon: "bi-megaphone-fill",
                bg: "#EDE9FE",
                color: "#7C3AED"
            }

            // Remaining notices
            upcomingEvents.value = notices.slice(1).map(item => ({

                id: item.id,
                title: item.title,
                content: item.content,
                date: item.announcement_date,
                time: item.time || "",
                icon: "bi-megaphone-fill",

                bg:
                    item.priority === "High"
                        ? "#FEE2E2"
                        : item.priority === "Medium"
                        ? "#FEF3C7"
                        : "#DBEAFE",

                color:
                    item.priority === "High"
                        ? "#DC2626"
                        : item.priority === "Medium"
                        ? "#D97706"
                        : "#2563EB"

            }))
        }
    } catch (err) {
        console.log(err)
    }
}
/* =====================================================
   Calendar widget (desktop only) — real, functional,
   generated from the current date; not tied to backend.
===================================================== */

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const viewDate = ref(new Date());

const calendarMonthLabel = computed(() =>
  viewDate.value.toLocaleDateString("en", { month: "long", year: "numeric" })
);

const calendarCells = computed(() => {

    const year = viewDate.value.getFullYear();
    const month = viewDate.value.getMonth();

    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const today = new Date();

    const cells = [];

    for (let i = startOffset - 1; i >= 0; i--) {

        cells.push({
            day: daysInPrevMonth - i,
            inMonth: false,
            isToday: false,
            fullDate: null
        });

    }

    for (let d = 1; d <= daysInMonth; d++) {

        const fullDate =
            `${year}-${String(month + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;

        cells.push({

            day:d,

            fullDate,

            status:attendanceMap.value[fullDate] || null,
            hasEvent: !!eventMap.value[fullDate],

            inMonth:true,

            isToday:
                d===today.getDate() &&
                month===today.getMonth() &&
                year===today.getFullYear()

        });

    }

    const remainder = cells.length % 7;

    if(remainder!==0){

        const trailing = 7-remainder;

        for(let d=1; d<=trailing; d++){

            cells.push({

                day:d,

                inMonth:false,

                isToday:false,

                fullDate:null

            });

        }

    }

    return cells;

});

const previousMonth = () => {
  const d = new Date(viewDate.value);
  d.setMonth(d.getMonth() - 1);
  viewDate.value = d;
};

const nextMonth = () => {
  const d = new Date(viewDate.value);
  d.setMonth(d.getMonth() + 1);
  viewDate.value = d;
};


const todayAttendance = ref(null);

const isTodayNotice = (date) => {

    if (!date) return false;

    const today = new Date().toISOString().split("T")[0];

    return String(date).split(" ")[0] === today;

}
const loadTodayAttendance = async () => {

    try {

        const response = await apiFetch(
            "attendance/get_today_attendance.php",
            {
                method: "GET"
            }
        );

        const result = await response.json();

        console.log("Today's Attendance:", result);

        if (result.success) {

            todayAttendance.value = result;

        } else {

            todayAttendance.value = null;

            console.log(result.message);

            if (
                result.message === "Token Missing" ||
                result.message === "Invalid Token" ||
                result.message === "Student not found"
            ) {

                localStorage.removeItem("student");
                localStorage.removeItem("student_token");
                localStorage.removeItem("student_id");

                router.push("/login");
            }

        }

    } catch (err) {

        console.error("Today's Attendance API Error:", err);

        todayAttendance.value = null;

    }

};

const attendanceMap = ref({});

const loadAttendanceCalendar = async () => {

    const res = await apiFetch(
        "attendance/get_attendance.php"
    );

    const data = await res.json();

    attendanceMap.value = {};

    data.attendance.forEach(item => {
        attendanceMap.value[item.date] = item.status;
    });

};
const upcomingClassTests = ref([])
async function loadClassTests() {

    try {

        const response = await apiFetch(
            "student/get_class_tests.php",
            {
                method: "GET"
            }
        )

        const result = await response.json()

        if(result.success){

            upcomingClassTests.value = result.class_tests

        }

    } catch(err){

        console.log(err)

    }

}
const currentHomework = ref([])
// ======================================================
// Dashboard Homework / Class Test UI Helpers
// ======================================================

const getMonthName = (date) => {

    if (!date) return "";

    const d = new Date(date + "T00:00:00");

    return d
        .toLocaleDateString("en-US", {
            month: "short"
        })
        .toUpperCase();
};


const getDayNumber = (date) => {

    if (!date) return "";

    const d = new Date(date + "T00:00:00");

    return d.getDate();
};


const formatDashboardDate = (date) => {

    if (!date) return "";

    const d = new Date(date + "T00:00:00");

    return d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

const getHomeworkDashboardStatus = (hw) => {

    if (!hw?.due_date) {
        return {
            label: "Pending",
            class: "homework-medium"
        };
    }
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const dueDate =
        new Date(hw.due_date + "T00:00:00");

    const daysRemaining =
        Math.ceil(
            (dueDate.getTime() - today.getTime()) /
            (1000 * 60 * 60 * 24)
        );


    // Today / overdue / next 2 days
    if (daysRemaining <= 2) {
        return {
            label: "High",
            class: "homework-high"
        };
    }


    // 3 - 5 days
    if (daysRemaining <= 5) {
        return {
            label: "Medium",
            class: "homework-medium"
        };
    }


    // More than 5 days
    return {
        label: "Low",
        class: "homework-low"
    };
};
async function loadCurrentHomework() {
    try {
        const response = await apiFetch(
            "student/get_current_homework.php"
        )
        const result = await response.json()
        // console.log("Homework API Response:", result)
        // Check for 'homeworks' (plural) from your API
        if (result.success && result.homeworks && result.homeworks.length > 0) {
            // Directly assign the array from the API
            currentHomework.value = result.homeworks
            console.log(`Loaded ${currentHomework.value.length} homework items for today`)
        } else {
            currentHomework.value = []
            console.log("No homework found for today:", result.message || "No data")
        }
    } catch(err) {
        console.error("Homework API Error:", err)
        currentHomework.value = []
    }
}
onMounted(async () => {
    const stored = localStorage.getItem("student");
    if (!stored) {
        router.push("/login");
        return;
    }
    await fetchStudentData();
    await loadCurrentHomework()
    await loadExamComparison(); 
    await loadTodayAttendance();
    await loadAttendanceCalendar();
    await loadNotices()
    await loadClassTests()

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

.dashboard-page {
  width: 100%;
  min-height: 100vh;
  background: #f5f7fb;
}

/* ============================================================
   HERO / GREETING
   ============================================================ */
.hero-section {
  position: relative;
  overflow: hidden;
  padding: 30px 28px 26px;
  background: #ffffff;
  z-index: 2;
}

.hero-shape {
  position: absolute;
  border-radius: 50%;
}

.shape-a {
  width: 260px;
  height: 260px;
  top: -170px;
  right: -60px;
  background: linear-gradient(135deg, #1b4fd6, #3b6fe0);
  opacity: 0.95;
}

.shape-b {
  width: 320px;
  height: 200px;
  top: -60px;
  right: -140px;
  background: #dbe8ff;
  opacity: 0.6;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.greeting-eyebrow {
  font-size: 15px;
  color: #6b7280;
}

.greeting-title {
  font-size: 26px;
  font-weight: 800;
  color: #111827;
  margin-top: 2px;
  letter-spacing: -0.3px;
}

.greeting-subtitle {
  margin-top: 6px;
  font-size: 14px;
  color: #6b7280;
}

/* ============================================================
   PAGE INNER
   ============================================================ */
.page-inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 28px 40px;
}

/* ============================================================
   PROFILE CARD
   ============================================================ */


.avatar-img,
.avatar-fallback {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  flex-shrink: 0;
  object-fit: cover;
}

.avatar-fallback {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
}

.profile-details {
  flex: 1;
  min-width: 0;
}

.profile-details h3 {
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
}

.grade-line {
  font-size: 13.5px;
  color: #2563eb;
  font-weight: 600;
  margin-top: 2px;
}

.admission-line {
  font-size: 12.5px;
  color: #6b7280;
  margin-top: 2px;
}

.profile-arrow {
  color: #9ca3af;
  font-size: 16px;
  flex-shrink: 0;
}
/* ============================================================
   COLUMN LAYOUT
   ============================================================ */
.content-columns {
  display: flex;
  gap: 26px;
  align-items: flex-start;
}
.main-column {
  flex: 1;
  min-width: 0;
}

.side-column {
  width: 300px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.desktop-only {
  display:none;
}


/* ============================================================
   SECTION HEADINGS
   ============================================================ */
.section-heading {
  font-size: 17px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 14px;
}
.section-heading-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 26px;
  margin-bottom: 14px;
}
.section-heading-row .section-heading {
  margin-bottom: 0;
}
.view-all-link {
  font-size: 13px;
  font-weight: 600;
  color: #2563eb;
  text-decoration: none;
}
/* ============================================================
   QUICK ACCESS
   ============================================================ */
.quick-access-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.quick-item {
  background: #ffffff;
  border-radius: 16px;
  padding: 18px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
  transition: 0.25s;
}
.quick-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.09);
}
.quick-icon {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
}
.quick-item span {
  font-size: 12.5px;
  font-weight: 600;
  color: #374151;
  text-align: center;
  line-height: 1.3;
}
/* ============================================================
   EVENT BANNER
   ============================================================ */
.event-banner {
  background: #ede9fe;
  border-radius: 16px;
  padding: 18px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-top: 24px;
  margin-bottom: 14px;
}
.banner-icon {
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #ffffff;
  color: #7c3aed;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}
.banner-body {
  flex: 1;
  min-width: 0;
}
.banner-body h4 {
  font-size: 15px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 4px;
}
.banner-body p {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.5;
  margin-bottom: 8px;
}
.banner-date {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: #7c3aed;
  font-weight: 600;
}
.view-all-pill {
  flex-shrink: 0;
  align-self: center;
  background: #ffffff;
  color: #7c3aed;
  font-size: 12px;
  font-weight: 700;
  padding: 7px 14px;
  border-radius: 999px;
  text-decoration: none;
  white-space: nowrap;
}
/* ============================================================
   UPCOMING EVENTS
   ============================================================ */
.upcoming-events-summary {
    background: #fffaf4;
    border-color: #f6e4cc;
}
/* ================= HEADER ICON ================= */

.event-header-icon {
    background: linear-gradient(
        135deg,
        #f59e0b,
        #f97316
    );

    box-shadow:
        0 5px 14px rgba(249, 115, 22, 0.22);
}
/* ================= COUNT ================= */
.event-count {
    color: #e98519;
}
/* ================= VIEW ALL ================= */
.event-view-all {
    color: #e98519;
}
.event-view-all:hover {
    background: #fff3e4;
    color: #d97706;
}
/* ============================================================
   EVENT DATE CALENDAR
============================================================ */
.event-date-calendar {
    width: 50px;
    min-width: 50px;
    height: 54px;
    overflow: hidden;
    border-radius: 10px;
    background: #ffffff;
    border: 1px solid #f4dcc0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow:
        0 3px 10px rgba(249, 115, 22, 0.08);
}
/* Month */
.event-date-calendar span {
    width: 100%;
    padding: 3px 0;
    background: #f97316;
    color: #ffffff;
    text-align: center;
    font-size: 9px;
    font-weight: 800;
    line-height: 1;
}
/* Day */
.event-date-calendar strong {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ea7214;
    font-size: 18px;
    font-weight: 800;
}
/* ============================================================
   EVENT ITEM
============================================================ */
.event-list-item {
    background: rgba(255, 255, 255, 0.75);
}
/* Event Title */
.event-list-item .mini-item-info h4 {
    color: #252b36;
}
/* ============================================================
   DETAILS
============================================================ */
.event-details {
    margin-top: 5px;

    display: flex;
    flex-direction: column;

    gap: 3px;

    min-width: 0;
}
.event-details > span {
    display: flex;
    align-items: center;

    gap: 5px;

    color: #8b929d;

    font-size: 10.5px;
    font-weight: 500;
}
.event-details i {
    color: #f59e0b;
    font-size: 10px;
}
/* Event Description */
.event-description {
    max-width: 100%;

    overflow: hidden;

    display: -webkit-box;

    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;

    line-height: 1.4;
}
/* ============================================================
   STATUS
============================================================ */
.event-upcoming {
    color: #ea7214;

    background: #fff1df;

    border: 1px solid #fed7aa;
}
.event-today {
    color: #16a34a;

    background: #dcfce7;

    border: 1px solid #bbf7d0;
}
/* ============================================================
   MOBILE
============================================================ */
@media (max-width: 480px) {

    .event-date-calendar {
        width: 44px;
        min-width: 44px;

        height: 49px;

        border-radius: 9px;
    }
    .event-date-calendar span {
        font-size: 8px;

        padding: 3px 0;
    }
    .event-date-calendar strong {
        font-size: 16px;
    }
    .event-details > span {
        font-size: 9.5px;
    }
    .event-description {
        -webkit-line-clamp: 1;
    }
    .event-upcoming,
    .event-today {
        font-size: 9px;
        padding: 4px 7px;
    }
}

.event-time {
  font-size: 12px;
  color: #6b7280;
}

/* ============================================================
   CALENDAR WIDGET
   ============================================================ */
.calendar-widget {
  background: #ffffff;
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.calendar-title {
  font-size: 14px;
  font-weight: 700;
  color: #1f2937;
}

.cal-nav {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: #f3f4f6;
  color: #4b5563;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
}

.cal-nav:hover {
  background: #e5e7eb;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 8px;
}

.cal-weekday {
  font-size: 11px;
  font-weight: 700;
  color: #9ca3af;
  text-align: center;
  padding-bottom: 4px;
}

.cal-day {
  font-size: 12.5px;
  color: #374151;
  text-align: center;
  padding: 6px 0;
  border-radius: 50%;
  justify-self: center;
  width: 28px;
}

.cal-day.muted {
  color: #d1d5db;
}

.cal-day.today {
  background: #2563eb;
  color: #ffffff;
  font-weight: 700;
}

/* ============================================================
   LOADING / ERROR
   ============================================================ */
.loading-state,
.error-state {
  text-align: center;
  padding: 60px 0;
}

.spinner {
  width: 46px;
  height: 46px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #2563eb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.error-state p {
  color: #dc2626;
  font-size: 16px;
  margin-bottom: 16px;
}

.action-btn {
  padding: 11px 26px;
  background: #2563eb;
  color: #fff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
}

.action-btn:hover {
  background: #1d4ed8;
}

/* ============================================================
   RESPONSIVE
   ============================================================ */
@media (min-width: 993px) {
  .desktop-only {
    display:block;
  }

  .mobile-only {
    display: none;
  }

  .hero-section {
    padding: 34px 32px 30px;
  }

  .greeting-title {
    font-size: 30px;
  }


  .page-inner {
    position: relative;
    padding-top: 20px;
  }

  .quick-access-grid {
    grid-template-columns: repeat(5, 1fr);
  }
}

@media (max-width: 992px) {
  .page-inner {
    padding: 0 20px 32px;
  }

  .events-row1 {
    display: flex;
    overflow-x: auto;
    overflow-y: scroll;
    margin: 0 2% 0 2%;
    /* overflow: scroll; */
    width: 85vw;
  }
}

@media (max-width: 480px) {
  .hero-section {
    padding: 24px 18px 20px;
  }

  .page-inner {
    padding: 0;
  }

  .quick-access-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  .quick-item {
    padding: 14px 6px;
  }

  .greeting-title {
    font-size: 22px;
  }
}
/* ============================================================
   ATTENDANCE SUMMARY CARD
   ============================================================ */

.attendance-summary-card {
    width: 100%;
    background: linear-gradient(
        135deg,
        #ffffff 0%,
        #f7fff9 100%
    );

    border: 1px solid #dff4e5;
    border-radius: 18px;

    margin: 20px 0 24px;

    overflow: hidden;

    box-shadow:
        0 5px 20px rgba(22, 163, 74, 0.06);
}


/* Main section */

.attendance-summary-main {
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 18px 20px 14px;

    gap: 20px;
}


/* Left */

.attendance-summary-left {
    /* flex: 1; */
    display:flex;
    min-width: 0;
}


/* Header */

.attendance-title-row {
    display: flex;
    align-items: center;

    gap: 11px;

    margin-bottom: 16px;
}


.attendance-main-icon {
    width: 42px;
    height: 42px;

    flex-shrink: 0;

    border-radius: 50%;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #32c875;
    color: #ffffff;

    font-size: 19px;

    box-shadow:
        0 4px 10px rgba(50, 200, 117, 0.22);
}


.attendance-title-row h3 {
    margin: 0;

    font-size: 16px;
    font-weight: 750;

    color: #202938;
}


.attendance-title-row p {
    margin: 2px 0 0;

    font-size: 11px;
    font-weight: 500;

    color: #8b95a5;
}


/* ============================================================
   COUNTS
   ============================================================ */

.attendance-counts {
    display: grid;

    grid-template-columns:
        repeat(3, minmax(105px, 1fr));

    max-width: 330px;
}


.attendance-count-item {
    position: relative;

    display: flex;
    flex-direction: column;

    align-items: center;
    justify-content: center;

    padding: 0 16px;
}


/* Divider */

.attendance-count-item:not(:last-child)::after {
    content: "";

    position: absolute;

    right: 0;
    top: 5px;

    width: 1px;
    height: 38px;

    background: #e4ebe7;
}


.attendance-count-item strong {
    font-size: 28px;
    font-weight: 750;

    line-height: 1.1;
}


.attendance-count-item span {
    margin-top: 5px;

    font-size: 10px;
    font-weight: 500;

    color: #89928e;
}


/* Colors */

.present-count strong {
    color: #27b76b;
}


.absent-count strong {
    color: #ef5350;
}


.halfday-count strong {
    color: #f59e42;
}


/* ============================================================
   PERCENTAGE
   ============================================================ */

.attendance-percentage-section {
    width: 90px;

    flex-shrink: 0;

    display: flex;
    flex-direction: column;

    align-items: center;
    justify-content: center;
}


.attendance-circle {
    width: 68px;
    height: 68px;

    border-radius: 50%;

    background:

        conic-gradient(
            #27b76b 0deg,
            #27b76b var(--attendance-percent),
            #dff5e7 var(--attendance-percent),
            #dff5e7 360deg
        );

    display: flex;
    align-items: center;
    justify-content: center;

    position: relative;
}


.attendance-circle::before {
    content: "";

    position: absolute;

    width: 56px;
    height: 56px;

    background: #ffffff;

    border-radius: 50%;
}


.attendance-circle-inner {
    position: relative;

    z-index: 2;

    display: flex;
    align-items: center;
    justify-content: center;
}


.attendance-circle-inner strong {
    color: #22a95f;

    font-size: 17px;
    font-weight: 800;
}


.attendance-percentage-section > span {
    margin-top: 5px;

    color: #2dbb6b;

    font-size: 10px;
    font-weight: 600;
}


/* ============================================================
   HISTORY
   ============================================================ */

.attendance-history-link {
    min-height: 37px;

    padding: 8px 15px;

    background:
        linear-gradient(
            90deg,
            #effcf4,
            #f5fff8
        );

    display: flex;
    align-items: center;
    justify-content: space-between;

    text-decoration: none;

    color: #32bd70;

    font-size: 11px;
    font-weight: 600;

    border-top: 1px solid #e5f5ea;

    transition: 0.2s ease;
}


.attendance-history-link > div {
    display: flex;
    align-items: center;

    gap: 7px;
}


.attendance-history-link i {
    font-size: 12px;
}


.attendance-history-link:hover {
    background: #e9faef;

    color: #20a85c;
}


/* ============================================================
   MOBILE
   ============================================================ */

@media (max-width: 480px) {

    .attendance-summary-card {
        margin: 16px 0 20px;

        border-radius: 14px;
    }


    .attendance-summary-main {
        padding: 14px 12px 12px;

        gap: 8px;
    }


    .attendance-title-row {
        margin-bottom: 14px;

        gap: 8px;
    }


    .attendance-main-icon {
        width: 36px;
        height: 36px;

        font-size: 16px;
    }


    .attendance-title-row h3 {
        font-size: 18px;
    }


    .attendance-title-row p {
        font-size: 12px;
    }


    .attendance-counts {
        max-width: 240px;
    }


    .attendance-count-item {
        padding: 0 8px;
    }


    .attendance-count-item strong {
        font-size: 16px;
    }


    .attendance-count-item span {
        font-size: 9px;
    }
    .attendance-summary-left {
    flex: 1;
            display: block;
    min-width: 0;
}


    .attendance-count-item:not(:last-child)::after {
        height: 32px;

        top: 4px;
    }


    .attendance-percentage-section {
        width: 72px;
    }


    .attendance-circle {
        width: 60px;
        height: 60px;
    }


    .attendance-circle::before {
        width: 49px;
        height: 49px;
    }


    .attendance-circle-inner strong {
        font-size: 15px;
    }


    .attendance-percentage-section > span {
        font-size: 9px;
    }


    .attendance-history-link {
        padding: 8px 12px;

        font-size: 10px;
    }

}

/* ==========================================
   TODAY ATTENDANCE STATUS
========================================== */

.attendance-heading-content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.today-attendance-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;

    margin-top: 5px;

    padding: 4px 9px;

    border-radius: 20px;

    font-size: 10px;
    font-weight: 600;
}

.today-attendance-status i {
    font-size: 10px;
}


/* Present */

.today-present {
    background: #dcfce7;
    color: #16a34a;
}


/* Absent */

.today-absent {
    background: #fee2e2;
    color: #dc2626;
}


/* Half Day */

.today-halfday {
    background: #fef3c7;
    color: #d97706;
}


/* Not Marked */

.today-not-marked {
    background: #f3f4f6;
    color: #6b7280;
}
/* Overall Attendance */

.overall-box {
    margin-top: 18px;
    padding-top: 18px;
    border-top: 1px solid #edf2f7;
}

.overall-title {
    font-size: 15px;
    font-weight: 700;
    color: #374151;
    margin-bottom: 15px;
}

.attendance-grid {
    display: grid;
    grid-template-columns: repeat(2,1fr);
    gap: 14px;
}

.attendance-item {
    background: #f8fafc;
    border-radius: 14px;
    padding: 14px;
    text-align: center;
}

.attendance-item h6 {
    margin: 0;
    font-size: 13px;
    color: #6b7280;
    font-weight: 600;
}

.attendance-item h3 {
    margin-top: 8px;
    margin-bottom: 0;
    font-size: 22px;
    font-weight: 700;
    color: #111827;
}

/* Percentage */

.percentage-card {
    margin-top: 18px;
    background: linear-gradient(135deg,#2563eb,#3b82f6);
    color: white;
    border-radius: 18px;
    padding: 20px;
    text-align: center;
}

.percentage-card h2 {
    margin: 0;
    font-size: 36px;
    font-weight: 800;
}

.percentage-card p {
    margin-top: 6px;
    margin-bottom: 0;
    opacity: .9;
    font-size: 14px;
}

/* Responsive */

@media(max-width:768px){

    .attendance-grid{
        grid-template-columns:repeat(2,1fr);
    }
    .syllabus,.instructions{
  background-color: rgba(64, 38, 193, 0.278);
  padding: 2vw!important;
  border-radius:10px ;
  margin-top: 2%!important;
}

}

@media(max-width:480px){

    .attendance-card{
        padding:16px;
    }

    .attendance-grid{
        grid-template-columns:1fr;
    }

    .attendance-status{
        flex-direction:column;
        align-items:flex-start;
        gap:12px;
    }
    

    .percentage-card h2{
        font-size:30px;
    }
    .attendance-summary-left {
    flex: 1;
    min-width: 0;
}

}
/* Default */
.attendance-card{
    padding:20px;
    border-radius:18px;
    transition:.3s ease;
    border:1px solid transparent;
}

/* Present */
.attendance-card-present{
    background:#dcfce7;
    border-color:#86efac;
}

/* Absent */
.attendance-card-absent{
    background:#fee2e2;
    border-color:#fca5a5;
}

/* Half Day */
.attendance-card-halfday{
    background:#fef3c7;
    border-color:#fcd34d;
}

/* Not Marked */
.attendance-card-notmarked{
    background:#fef9c3;
    border-color:#fde047;
}
.attendance-badge{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    padding:8px 16px;
    border-radius:30px;
    font-size:14px;
    font-weight:700;
    background:transparent;
}

/* Present */
.attendance-card-present .attendance-badge{
    color:#16a34a;
    background-color: white;
}

/* Absent */
.attendance-card-absent .attendance-badge{
    color:#dc2626;
}

/* Half Day */
.attendance-card-halfday .attendance-badge{
    color:#d97706;
}

/* Not Marked */
.attendance-notmarked .attendance-badge{
    color:#ca8a04;
}
.cal-day{

    position:relative;

    width:30px;
    height:30px;

    display:flex;
    align-items:center;
    justify-content:center;

}

.attendance-dot{

    position:absolute;

    bottom:18px;

    left:80%;

    transform:translateX(-50%);

    width:6px;

    height:6px;

    border-radius:50%;

}

.attendance-dot.present{

    background:#22c55e;

}

.attendance-dot.absent{

    background:#ef4444;

}

.attendance-dot.halfday{

    background:#f59e0b;

}
.banner-title{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:12px;
    margin-bottom:6px;
}

.today-badge{
    display:inline-flex;
    align-items:center;
    gap:6px;
    padding:5px 12px;
    border-radius:999px;
    background:#ef4444;
    color:#fff;
    font-size:11px;
    font-weight:700;
    letter-spacing:.5px;
    animation:pulseBell 1.2s infinite;
}

.today-badge i{
    animation:ring 0.9s infinite;
}

@keyframes ring{
    0%{transform:rotate(0deg);}
    20%{transform:rotate(20deg);}
    40%{transform:rotate(-20deg);}
    60%{transform:rotate(15deg);}
    80%{transform:rotate(-15deg);}
    100%{transform:rotate(0deg);}
}

@keyframes pulseBell{
    0%{box-shadow:0 0 0 0 rgba(239, 151, 68, 0.6);}
    70%{box-shadow:0 0 0 12px rgba(239,68,68,0);}
    100%{box-shadow:0 0 0 0 rgba(239,68,68,0);}
}
.event-card{
    display:flex;
    flex-direction:column;
    gap:12px;
    min-height:210px;
    border-radius:18px;
    padding:18px;
}

.event-header{
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    gap:10px;
}

.event-header h5{
    margin:0;
    flex:1;
    font-size:18px;
    font-weight:700;
    line-height:1.3;
}

.event-content{
    color:#4b5563;
    font-size:14px;
    line-height:1.6;
    margin:0;

    display:-webkit-box;
    -webkit-line-clamp:4;
    -webkit-box-orient:vertical;
    overflow:hidden;
}

.event-footer{
    margin-top:auto;
}

.event-date{
    display:flex;
    align-items:center;
    gap:6px;
    font-weight:600;
    font-size:13px;
}

.today-pill{
    display:flex;
    align-items:center;
    gap:5px;

    padding:6px 12px;

    border-radius:30px;

    background:#ef4444;

    color:#fff;

    font-size:11px;

    font-weight:700;

    white-space:nowrap;

    animation:pulseBell 1.2s infinite;
}

.today-pill{
    background:#e97f2e;
    color:#fff;
    font-size:10px;
    font-weight:700;
    padding:0.8vw;
    border-radius:30px;
    animation:pulseBell 1.2s infinite;
}
.cal-day.event {
    background: #FED7AA;
    color: #EA580C;
    font-weight: 700;
    border: 2px solid #FB923C;
}

.cal-day.today.event {
    background: #EA580C;
    color: #fff;
    border-color: #EA580C;
}
.syllabus,.instructions{
  background-color: rgba(64, 38, 193, 0.278);
  padding: 0.5vw;
  border-radius:10px ;
  margin-top: 0.2vw;
}
/* ==============================
   Current Homework Card
================================ */

/* ============================================================
   NEW COMPACT HOMEWORK + CLASS TEST DASHBOARD UI
   Only affects the new dashboard cards
============================================================ */

.mini-dashboard-card {
    width: 100%;
    overflow: hidden;

    margin-top: 24px;

    border-radius: 18px;
    border: 1px solid #e8eaf2;

    box-shadow:
        0 4px 16px rgba(15, 23, 42, 0.05);
}


/* ============================================================
   CARD BACKGROUNDS
============================================================ */

.homework-summary {
    background: #faf8ff;
    border-color: #ebe5fa;
}

.class-test-summary {
    background: #f5faff;
    border-color: #dcebf9;
}


/* ============================================================
   HEADER
============================================================ */

.mini-card-header {
    min-height: 76px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 15px;

    padding: 14px 18px;
}


.mini-card-heading {
    display: flex;
    align-items: center;

    gap: 13px;

    min-width: 0;
}


/* ============================================================
   HEADER ICON
============================================================ */

.mini-header-icon {
    width: 46px;
    height: 46px;

    min-width: 46px;

    border-radius: 50%;

    display: flex;
    align-items: center;
    justify-content: center;

    font-size: 20px;

    color: #ffffff;
}


/* Homework Purple */

.homework-header-icon {
    background:
        linear-gradient(
            135deg,
            #8b5cf6,
            #a855f7
        );

    box-shadow:
        0 5px 14px rgba(139, 92, 246, 0.25);
}


/* Class Test Blue */

.test-header-icon {
    background:
        linear-gradient(
            135deg,
            #3b82f6,
            #0ea5e9
        );

    box-shadow:
        0 5px 14px rgba(59, 130, 246, 0.22);
}


/* ============================================================
   TITLE
============================================================ */

.mini-heading-text {
    min-width: 0;
}


.mini-heading-text h3 {
    margin: 0;

    color: #222938;

    font-size: 17px;
    font-weight: 750;

    line-height: 1.25;
}


.mini-heading-text span {
    display: block;

    margin-top: 3px;

    font-size: 11.5px;
    font-weight: 600;
}


.homework-count {
    color: #8b5cf6;
}


.test-count {
    color: #3182e5;
}


/* ============================================================
   VIEW ALL
============================================================ */

.mini-view-all {
    flex-shrink: 0;

    display: inline-flex;
    align-items: center;

    gap: 5px;

    padding: 6px 11px;

    border-radius: 30px;

    background: rgba(255, 255, 255, 0.75);

    text-decoration: none;

    font-size: 10.5px;
    font-weight: 600;
}


.mini-view-all i {
    font-size: 12px;
}


.homework-view-all {
    color: #8b5cf6;
}


.test-view-all {
    color: #3182e5;
}


/* ============================================================
   LIST
============================================================ */

.mini-card-list {
    padding: 0 12px 12px;
}


.mini-list-item {
    min-height: 61px;

    display: flex;
    align-items: center;

    gap: 11px;

    padding: 10px 13px;

    background: rgba(255, 255, 255, 0.82);

    border-top:
        1px solid rgba(226, 229, 238, 0.75);
}


.mini-list-item:first-child {
    border-radius: 10px 10px 0 0;
}


.mini-list-item:last-child {
    border-radius: 0 0 10px 10px;
}


.mini-list-item:only-child {
    border-radius: 10px;
}


/* ============================================================
   COMMON ITEM CONTENT
============================================================ */

.mini-item-info {
    flex: 1;

    min-width: 0;
}


.mini-item-info h4 {
    margin: 0;

    color: #303746;

    font-size: 13px;
    font-weight: 650;

    line-height: 1.35;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}


/* ============================================================
   HOMEWORK
============================================================ */

.homework-list-dot {
    width: 7px;
    height: 7px;

    min-width: 7px;

    border-radius: 50%;

    background: #9b87e8;
}


.homework-due-date {
    margin: 4px 0 0;

    color: #e96a72;

    font-size: 10.5px;
    font-weight: 500;
}


/* ============================================================
   STATUS
============================================================ */

.mini-status {
    min-width: 62px;
    flex-shrink: 0;
    padding: 5px 11px;
    border-radius: 30px;
    text-align: center;
    font-size: 9.5px;
    font-weight: 650;
}
/* Homework status */
.homework-high {
    color: #e75f6c;
    background: #fff0f2;
}
.homework-medium {
    color: #d99632;
    background: #fff7e7;
}
.homework-low {
    color: #209a61;
    background: #ecfdf3;
}
/* ===========================================================
   CLASS TEST DATE
============================================================ */
.test-date-calendar {
    width: 45px;
    min-width: 45px;
    height: 49px;
    border-radius: 8px;
    background: #edf5ff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    line-height: 1;
}
.test-date-calendar span {
    margin-bottom: 4px;
    color: #3b82f6;
    font-size: 8px;
    font-weight: 800;
}
.test-date-calendar strong {
    color: #334155;
    font-size: 17px;
    font-weight: 750;
}
/* ============================================================
   CLASS TEST DETAILS
============================================================ */
.test-details {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 5px 12px;
    margin-top: 5px;
    color: #8b93a1;
    font-size: 9.5px;
}
.test-details span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.test-details i {
    font-size: 9px;
}
.test-upcoming {
    color: #4787df;

    background: #edf5ff;
}
/* ============================================================
   HOVER
============================================================ */
@media (hover: hover) {
    .mini-list-item {
        transition:
            background 0.2s ease,
            transform 0.2s ease;
    }
    .mini-list-item:hover {
        background: #ffffff;
        transform: translateX(2px);
    }
}
/* ============================================================
   TABLET / MOBILE
============================================================ */
@media (max-width: 768px) {
    .mini-dashboard-card {
        margin-top: 18px;
        border-radius: 16px;
    }
    .mini-card-header {
        min-height: 67px;
        padding: 12px 13px;
    }
    .mini-header-icon {
        width: 40px;
        height: 40px;
        min-width: 40px;
        font-size: 17px;
    }
    .mini-card-heading {
        gap: 10px;
    }
    .mini-heading-text h3 {
        font-size: 16px;
    }
    .mini-heading-text span {
        font-size: 10px;
    }
    .mini-view-all {
        padding: 5px 9px;

        font-size: 12px;
    }
    .mini-card-list {
        padding: 0 8px 8px;
    }
    .mini-list-item {
        min-height: 56px;

        padding: 9px 10px;

        gap: 9px;
    }

    .mini-item-info h4 {
        font-size: 11.5px;
    }


    .homework-due-date {
        font-size: 9px;
    }
    .mini-status {
        min-width: 53px;

        padding: 4px 8px;

        font-size: 8.5px;
    }
    .test-date-calendar {
        width: 39px;
        min-width: 39px;

        height: 44px;
    }
    .attendance-counts {
    display: grid;

    grid-template-columns:
        repeat(3, minmax(70px, 1fr));

    max-width: 330px;
}
    .test-date-calendar span {
        font-size: 7px;
    }
    .attendance-summary-left {
    flex: 1;
            display: block;
    min-width: 0;
}

    .test-date-calendar strong {
        font-size: 15px;
    }


    .test-details {
        margin-top: 4px;

        gap: 4px 8px;

        font-size: 8.5px;
    }

}
/* ============================================================
   SMALL MOBILE
============================================================ */

@media (max-width: 380px) {

    .mini-status {
        min-width: 48px;

        padding: 4px 6px;

        font-size: 8px;
    }
    .attendance-summary-left {
    flex: 1;
    min-width: 0;
}


    .mini-item-info h4 {
        white-space: normal;

        display: -webkit-box;

        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;

        overflow: hidden;
    }

}
.exam-compare-card{
    background:#ffffff;
    border-radius:18px;
    padding:20px;
    box-shadow:0 8px 24px rgba(15,23,42,.06);
    border:1px solid #eef2f7;
}
.exam-compare-header{
    display:flex;align-items:center;justify-content:space-between;
    flex-wrap:wrap;gap:12px;margin-bottom:16px;
}
.exam-compare-titles{
    display:flex;align-items:center;gap:10px;
    font-size:14px;font-weight:700;color:#1f2937;
}
.exam-compare-titles i{ color:#9ca3af;font-size:14px; }
.exam-compare-previous{ color:#6b7280;font-weight:600; }
.exam-compare-overall{
    display:flex;align-items:center;gap:10px;
    font-size:20px;font-weight:800;padding:8px 16px;border-radius:14px;
}
.exam-compare-overall.trend-up{ background:#dcfce7;color:#16a34a; }
.exam-compare-overall.trend-down{ background:#fee2e2;color:#dc2626; }
.overall-change-pill{
    font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;
    background:rgba(255,255,255,.6);
}
.exam-compare-table{ border-radius:14px;overflow:hidden;border:1px solid #eef2f7; }
.ect-head,.ect-row{
    display:grid;grid-template-columns:2fr 1fr 1fr 1fr;
    align-items:center;padding:12px 14px;gap:8px;
}
.ect-head{
    background:#f8fafc;font-size:11.5px;font-weight:700;
    color:#6b7280;text-transform:uppercase;
}
.ect-row{ border-top:1px solid #f2f4f8;font-size:13.5px;color:#1f2937; }
.ect-row-down{ background:#fef2f2; }
.ect-subject{ display:flex;align-items:center;gap:8px;font-weight:600; }
.ect-warn-icon{ color:#dc2626;font-size:13px; }
.ect-num{ text-align:center; }
.ect-change-down{ color:#dc2626;font-weight:700; }
.ect-change-up{ color:#16a34a;font-weight:700; }
.ect-change-same{ color:#6b7280;font-weight:700; }
.exam-compare-note{ font-size:13px;color:#6b7280;text-align:center;padding:12px 0; }

@media(max-width:768px){
    .ect-head,.ect-row{ grid-template-columns:1.8fr 1fr 1fr;padding:10px;font-size:12px; }
    .exam-compare-overall{ font-size:16px; }
}
.no-tests-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
}

.no-tests-content i {
    opacity: 0.7;
}
</style>