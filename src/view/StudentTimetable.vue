<template>
  <div class="timetable-page">

    <!-- ================= HEADER ================= -->

    <header class="header">


      <h1>Timetable</h1>


    </header>

    <!-- ================= STUDENT INFO ================= -->

    <div class="student-info">

      <div class="info-card">
        <div class="icon blue">
          <i class="fas fa-graduation-cap"></i>
        </div>
        <div class="info-content">
          <span>Grade</span>
          <h3>{{ student.grade || '-' }}</h3>
        </div>
        <!-- <i class="fas fa-chevron-down arrow"></i> -->
      </div>

      <div class="info-card">
        <div class="icon purple">
          <i class="fas fa-users"></i>
        </div>
        <div class="info-content">
          <span>Section</span>
          <h3>{{ student.section || '-' }}</h3>
        </div>
        <!-- <i class="fas fa-chevron-down arrow"></i> -->
      </div>

     

    </div>

    <!-- ================= WEEK DAYS ================= -->

    <div class="days-wrapper">
      <div
        class="day-card"
        v-for="day in weekDays"
        :key="day.day"
        :class="{ active: selectedDay === day.day }"
        @click="changeDay(day.day)"
      >
        <h4>{{ day.short }}</h4>
        <!-- <span>{{ day.date }}</span> -->
      </div>
    </div>

    <!-- ================= DATE ================= -->


    <!-- ================= TIMETABLE CARD ================= -->

    <div class="timetable-card">

      <!-- TABLE HEADER -->
      <div class="table-head">
        <div>Period</div>
        <div>Time</div>
        <div>Subject</div>
        <div>Teacher</div>
      
      </div>

      <!-- LOADING -->
      <div class="loading-state" v-if="loading">
        <i class="fas fa-spinner fa-spin"></i>
        Loading timetable...
      </div>

      <!-- EMPTY -->
      <div class="empty-state" v-else-if="!timetable.length">
        <i class="far fa-calendar-times"></i>
        No periods scheduled for this day.
      </div>

      <!-- PERIODS -->
      <template v-else>

  <div
    class="period-card"
    v-for="item in timetable"
    :key="item.id"
  >

    <!-- Period Number -->
    <div class="period-number">
      {{ item.period_no }}
    </div>

    <!-- Time -->
    <div class="period-time">
      {{ item.time }}
    </div>

    <!-- Subject -->
    <div class="subject-details">

      <div
        class="subject-icon"
        :style="{ background: item.color || '#2563EB' }"
      >
        <i :class="item.icon || 'fas fa-book'"></i>
      </div>

      <div>
        <h4>{{ item.subject }}</h4>

        <small v-if="item.topic">
          {{ item.topic }}
        </small>
      </div>

    </div>

    <!-- Teacher -->
    <div class="teacher-name">
      {{ item.teacher || '-' }}
    </div>

    

  </div>

</template>

    </div>

    <!-- ================= NOTE ================= -->

    <div class="note-card">
      <div class="note-left">
        <div class="info-circle">
          <i class="fas fa-info"></i>
        </div>
        <div>
          <h4>Note</h4>
          <p>Timetable is subject to change. Please check regularly for updates.</p>
        </div>
      </div>

      <div class="note-illustration">
        <i class="far fa-clock clock-icon"></i>
        <i class="fas fa-book book-icon"></i>
      </div>
    </div>



  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

// Update this according to your project
import apiFetch from "../config/apiClient";

// ===============================
// Student Information
// ===============================

const student = ref({
  grade: "",
  section: ""
});

// ===============================
// Week Days
// ===============================

const weekDays = ref([]);
const selectedDay = ref("Monday");
// const selectedDate = ref("");
const timetable = ref([]);
const loading = ref(false);

// ===============================
// Generate Week (Mon - Sat)
// ===============================

function loadWeek() {

  const today = new Date();
  const dayIndex = today.getDay();

  // Shift back to Monday of the current week
  const diffToMonday = dayIndex === 0 ? 6 : dayIndex - 1;

  const monday = new Date(today);
  monday.setDate(today.getDate() - diffToMonday);

  const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const short = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  weekDays.value = [];

  for (let i = 0; i < 6; i++) {

    const d = new Date(monday);
    d.setDate(monday.getDate() + i);

    weekDays.value.push({
      day: names[d.getDay()],
      short: short[d.getDay()],
      date: d.getDate() + " " + d.toLocaleString("default", { month: "short" }),
      fullDate: d
    });

  }

  // Default selected day = today (if it falls within Mon-Sat), else Monday
  const todayName = names[dayIndex];
  const isInWeek = weekDays.value.some(d => d.day === todayName);
  selectedDay.value = isInWeek ? todayName : "Monday";

}



// ===============================
// Change Day
// ===============================

function changeDay(day) {
  selectedDay.value = day;
  // loadSelectedDate();
  getTimetable();
}

// ===============================
// Subject Colors / Icons
// ===============================

function decorateSubjects() {

  timetable.value.forEach(item => {

    if (item.type !== "subject") return;

    switch ((item.subject || "").toLowerCase()) {

      case "english":
        item.color = "#3366FF";
        item.lightColor = "#EEF4FF";
        item.icon = "fas fa-book-open";
        break;

      case "math":
      case "mathematics":
        item.color = "#21C55D";
        item.lightColor = "#EEFFF4";
        item.icon = "fas fa-calculator";
        break;

      case "science":
        item.color = "#8B5CF6";
        item.lightColor = "#F5EFFF";
        item.icon = "fas fa-flask";
        break;

      case "social":
      case "social science":
        item.color = "#F97316";
        item.lightColor = "#FFF3EB";
        item.icon = "fas fa-globe";
        break;

      case "computer":
      case "computer basics":
        item.color = "#06B6D4";
        item.lightColor = "#ECFEFF";
        item.icon = "fas fa-desktop";
        break;

      case "tamil":
        item.color = "#EC4899";
        item.lightColor = "#FFF1F7";
        item.icon = "fas fa-language";
        break;

      case "physical education":
        item.color = "#3B82F6";
        item.lightColor = "#EEF6FF";
        item.icon = "fas fa-basketball-ball";
        break;

      case "art":
        item.color = "#7C3AED";
        item.lightColor = "#F5F3FF";
        item.icon = "fas fa-palette";
        break;

      default:
        item.color = "#2563EB";
        item.lightColor = "#EEF4FF";
        item.icon = "fas fa-book";
    }

  });

}

// ===============================
// Load Timetable
// ===============================

async function getTimetable() {

    loading.value = true;

    try {

        const response = await apiFetch(
            "timetable/get_timetable.php",
            {
                method: "POST",
                body: JSON.stringify({
                    day: selectedDay.value
                })
            }
        );

        const result = await response.json();

        console.log("Timetable API:", result);

        if (result.success) {

            student.value = result.student || {};

            timetable.value = (result.timetable || [])
                .filter(item =>
                    (item.day || "").trim().toLowerCase() ===
                    selectedDay.value.trim().toLowerCase()
                )
                .sort(
                    (a, b) =>
                        Number(a.period_no) -
                        Number(b.period_no)
                );

            decorateSubjects();

        } else {

            timetable.value = [];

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

        console.error("Timetable API Error:", err);

        timetable.value = [];

    } finally {

        loading.value = false;

    }

}

// ===============================
// Mounted
// ===============================

onMounted(() => {
  loadWeek();
  // loadSelectedDate();
  getTimetable();
});
</script>

<style scoped>
* {
  box-sizing: border-box;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.timetable-page {
  width: 100%;
  min-height: 100vh;
  background: #f4f7fb;
  padding: 20px 24px 100px;
  max-width: 1100px;
  margin: 0 auto;
}

/* ================= HEADER ================= */

.header {
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 18px;
  font-weight: 700;
  color: #0b2b5c;
}

.menu-btn,
.notification-btn {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: none;
  background: #ffffff;
  color: #1f2a44;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(20, 40, 90, 0.06);
  position: relative;
}

.notification-btn .badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: #ef4444;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ================= STUDENT INFO ================= */

.student-info {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.info-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 12px 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 2px 10px rgba(20, 40, 90, 0.05);
}

.info-card .icon {
  width: 38px;
  height: 38px;
  min-width: 38px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: #fff;
}

.icon.blue { background: #3366FF; }
.icon.purple { background: #8B5CF6; }
.icon.green { background: #21C55D; }

.info-content {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.info-content span {
  font-size: 12px;
  color: #8592ab;
  font-weight: 500;
}

.info-content h3 {
  font-size: 15px;
  font-weight: 700;
  color: #16233f;
  margin-top: 2px;
}

.arrow {
  margin-left: auto;
  color: #b8c1d1;
  font-size: 12px;
}

/* ================= DAYS ================= */

.days-wrapper {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
  margin-bottom: 18px;
}

.day-card {
  background: #ffffff;
  border-radius: 14px;
  padding: 12px 4px;
  text-align: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(20, 40, 90, 0.05);
  transition: all 0.15s ease;
}

.day-card h4 {
  font-size: 14px;
  font-weight: 700;
  color: #16233f;
}

.day-card span {
  font-size: 12px;
  color: #8592ab;
  font-weight: 500;
}

.day-card.active {
  background: #1a4fc3;
  box-shadow: 0 6px 16px rgba(26, 79, 195, 0.28);
}

.day-card.active h4,
.day-card.active span {
  color: #ffffff;
}

/* ================= DATE TITLE ================= */

.date-title {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

.date-title .line {
  flex: 1;
  height: 1px;
  background: #dde4f0;
}

.date-text {
  font-size: 13px;
  font-weight: 600;
  color: #4a5a72;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ================= TIMETABLE CARD ================= */

.timetable-card {
  background: #ffffff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(20, 40, 90, 0.06);
  margin-bottom: 20px;
}

.table-head {
  display: grid;
  grid-template-columns: 70px 130px 1fr 150px 90px;
  background: #2f6fed;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  padding: 14px 20px;
}

.loading-state,
.empty-state {
  padding: 40px 20px;
  text-align: center;
  color: #8592ab;
  font-size: 14px;
}

.loading-state i,
.empty-state i {
  display: block;
  font-size: 22px;
  margin-bottom: 8px;
}

/* PERIOD ROW */

.period-card {
  display: grid;
  grid-template-columns: 70px 130px 1fr 150px 90px;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid #eef1f7;
}

.period-card:last-child {
  border-bottom: none;
}

.period-number {
  width: 30px;
  height: 30px;
  background: #eef4ff;
  color: #2f6fed;
  font-weight: 700;
  font-size: 13px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.period-time {
  font-size: 13px;
  color: #4a5a72;
  font-weight: 500;
}

.subject-details {
  display: flex;
  align-items: center;
  gap: 12px;
}

.subject-icon {
  width: 36px;
  height: 36px;
  min-width: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 15px;
}

.subject-details h4 {
  font-size: 14px;
  font-weight: 700;
  color: #16233f;
}

.subject-details small {
  font-size: 12px;
  color: #8592ab;
}

.teacher-name {
  font-size: 13px;
  color: #4a5a72;
  font-weight: 500;
}



/* BREAK ROW */

.break-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: #fff8ec;
  border-bottom: 1px solid #eef1f7;
  font-size: 13px;
}

.break-card.lunch {
  background: #fff3e8;
}

.break-card div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.break-card strong {
  color: #16233f;
  font-weight: 700;
}

.break-emoji {
  font-size: 15px;
}

.break-card span:last-child {
  color: #8592ab;
  font-weight: 500;
}

/* ================= NOTE ================= */

.note-card {
  background: #eaf1ff;
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.note-left {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.info-circle {
  width: 32px;
  height: 32px;
  min-width: 32px;
  background: #2f6fed;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
}

.note-left h4 {
  font-size: 14px;
  font-weight: 700;
  color: #16233f;
  margin-bottom: 4px;
}

.note-left p {
  font-size: 13px;
  color: #5b6b85;
  line-height: 1.5;
  max-width: 480px;
}

.note-illustration {
  position: relative;
  width: 60px;
  height: 44px;
  min-width: 60px;
  display: none;
}

@media (min-width: 600px) {
  .note-illustration {
    display: block;
  }
}

.note-illustration .book-icon {
  position: absolute;
  bottom: 0;
  left: 0;
  font-size: 30px;
  color: #b7c8ef;
}

.note-illustration .clock-icon {
  position: absolute;
  top: 0;
  right: 0;
  font-size: 26px;
  color: #2f6fed;
}


/* ================= RESPONSIVE ================= */

@media (max-width: 900px) {
  .table-head,
  .period-card {
    grid-template-columns: 40px 100px 1fr 110px 70px;
    padding: 12px 14px;
    font-size: 12px;
  }
}

@media (max-width: 700px) {
  .timetable-page {
    padding: 16px 14px 100px;
  }

  .student-info {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

  .info-card {
    padding: 10px;
  }

  .info-content h3 {
    font-size: 13px;
  }

  .table-head {
    display: none;
  }

  .period-card {
    grid-template-columns: 1fr;
    grid-template-areas:
      "num time"
      "subject subject"
      "teacher room";
    display: grid;
    row-gap: 8px;
    padding: 14px;
  }

  .period-number { grid-area: num; }
  .period-time { grid-area: time; }
  /* .subject-details { grid-area: subject; } */
  /* .teacher-name { grid-area: teacher; } */
  .room { grid-area: room; justify-self: end; }
}
/* ================= MOBILE TIMETABLE ================= */
@media (max-width:700px){

  .timetable-page{
    padding:12px;
    background:#f5f7fc;
  }

  .timetable-card{
    background:#fff;
    border-radius:18px;
    overflow:scroll;
    box-shadow:0 8px 20px rgba(0,0,0,.06);
  }

  /* Header */
  .table-head{
    display:grid;
    text-align: center;
    grid-template-columns:60px 90px 1fr 90px;
    background:#2957f4;
    color:#fff;
    padding:12px 14px;
    font-size:12px;
    font-weight:600;
  }

  .period-card{
    display:grid;
    grid-template-columns:40px 80px 1fr 80px;
    align-items:center;
    padding:14px;
    border-bottom:1px solid #edf1f7;
    gap:10px;
  }

  .period-card:last-child{
    border-bottom:none;
  }

  /* Period Number */
  .period-number{
    width:38px;
    height:38px;
    border-radius:10px;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:16px;
    font-weight:700;
    background:#eef3ff;
    color:#2957f4;
  }

  /* Different colors */
  .period-card:nth-child(2) .period-number{
    background:#eaf8ea;
    color:#2ea84b;
  }

  .period-card:nth-child(3) .period-number{
    background:#f2ebff;
    color:#8b5cf6;
  }

  .period-time{
    font-size:11px;
    line-height:1.45;
    color:#444;
    font-weight:500;
    text-align: center;
  }

  .subject-details{
    display:flex;
    align-items:center;
    gap:10px;
  }

  .subject-icon{
    width:36px;
    height:36px;
    border-radius:50%;
    color:#fff;
    font-size:15px;
    flex-shrink:0;
  }

  .subject-details h4{
    font-size:14px;
    margin:0;
    font-weight:700;
    color:#222;
  }

  .subject-details small{
    display:block;
    font-size:11px;
    color:#7b7b7b;
    margin-top:2px;
  }

  .teacher-name{
    font-size:13px;
    color:#444;
    text-align:right;
    white-space:nowrap;
    text-align: center;
  }

}
</style>