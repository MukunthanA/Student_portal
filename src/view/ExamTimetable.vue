<template>
  <div class="timetable-page">
    <!-- Header summary card -->
    <div class="summary-card">
      <div class="summary-left">
        <div class="icon-badge">
          <IconCalendar />
        </div>
        <div class="summary-text">
          <!-- Exam dropdown replaces the static title so it works for multiple exams -->
          <div class="exam-select-wrapper">
    <div class="custom-select">

    <div
        class="selected"
        @click="showDropdown = !showDropdown"
    >
        {{ selectedExamTitle }}
        <i class="bi bi-chevron-down"></i>
    </div>

    <div
        v-if="showDropdown"
        class="dropdown"
    >

        <div
            v-for="exam in exams"
            :key="exam.id"
            class="dropdown-item"
            @click="selectExam(exam)"
        >
            <i class="bi bi-calendar-event"></i>
            {{ exam.exam_title }}
        </div>

    </div>

</div>

    <!-- <i class="bi bi-chevron-down arrow"></i> -->
</div>
          <!-- <span class="summary-sub">Academic Year {{ examInfo.academic_year || '—' }}</span> -->
        </div>
      </div>
      <div class="summary-range" v-if="examInfo.start_date_label && examInfo.end_date_label">
        <IconCalendarSmall />
        {{ examInfo.start_date_label }} - {{ examInfo.end_date_label }}
      </div>
    </div>

    <!-- Section label -->
    <div class="section-label">
      <IconCalendarSmall class="section-icon" />
      <span>Exam Schedule</span>
    </div>

    <!-- States -->
    <div v-if="loadingSchedule" class="state-msg">Loading timetable…</div>
    <div v-else-if="errorMsg" class="state-msg error">{{ errorMsg }}</div>
    <div v-else-if="schedule.length === 0" class="state-msg">No subjects scheduled for this exam yet.</div>

    <!-- Schedule list -->
    <div v-else class="schedule-list">
      <div class="schedule-row" v-for="item in schedule" :key="item.subject + item.date">
        <div class="row-left">
          <div class="icon-circle">
            <component :is="iconFor(item.icon)" />
          </div>
          <div class="row-date">
            <span class="date-main">{{ item.date_label }}</span>
            <span class="date-day">{{ item.day }}</span>
          </div>
        </div>
        <div class="row-right">
          <span class="subject-name">{{ item.subject }}</span>
          <span class="subject-time">{{ item.start_time }} - {{ item.end_time }}</span>
          
        </div>
      </div>
    </div>

    <!-- Note box -->
    <div class="note-box">
      <IconInfo class="note-icon" />
      <div class="note-text">
        <strong>Note</strong>
        <ul>
          <li>Please be in the exam hall 15 minutes before the exam starts.</li>
          <li>Carry your hall ticket and necessary stationery.</li>
          <li>Mobile phones are not allowed in the exam hall.</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
    ref,
    reactive,
    watch,
    onMounted,
    computed,
    h
} from 'vue'
import apiFetch from "../config/apiClient";





const exams = ref([])
const selectedExamId = ref(null)
const showDropdown = ref(false);

const selectedExamTitle = computed(() => {
    const exam = exams.value.find(e => e.id === selectedExamId.value);
    return exam ? exam.exam_title : "Select Exam";
});

function selectExam(exam) {
    selectedExamId.value = exam.id;
    showDropdown.value = false;
}
const loadingExams = ref(false)
const loadingSchedule = ref(false)
const errorMsg = ref('')

const examInfo = reactive({
  exam_title: '',
  start_date_label: '',
  end_date_label: '',
  academic_year: '',
})
const schedule = ref([])

async function loadExams() {

    loadingExams.value = true;

    try {

        const res = await apiFetch(
            "exam/get_exam.php",
            {
                method: "GET"
            }
        );

        const data = await res.json();

        if (data.success) {

            exams.value = data.exams;

            if (exams.value.length > 0) {
                selectedExamId.value = exams.value[0].id;
            } else {
                errorMsg.value = "No exams available.";
            }

        } else {

            errorMsg.value = data.message || "Could not load exams";

        }

    } catch (e) {

        console.error(e);
        errorMsg.value = "Could not reach the server";

    } finally {

        loadingExams.value = false;

    }
}
async function loadTimetable(examId) {

    if (!examId) return;

    loadingSchedule.value = true;
    errorMsg.value = "";

    try {

        const res = await apiFetch(
            `exam/get_exam_timetable.php?exam_id=${examId}`,
            {
                method: "GET"
            }
        );

        const data = await res.json();

        if (data.success) {

            Object.assign(examInfo, data.exam);
            schedule.value = data.schedule;

        } else {

            errorMsg.value = data.message || "Could not load the timetable";
            schedule.value = [];

        }

    } catch (e) {

        console.error(e);
        errorMsg.value = "Could not reach the server";
        schedule.value = [];

    } finally {

        loadingSchedule.value = false;

    }
}

watch(selectedExamId, (id) => loadTimetable(id))
onMounted(loadExams)

/* ---- tiny inline icon set (no external icon library required) ---- */
const IconCalendar = () =>
  h('svg', { viewBox: '0 0 24 24', width: 22, height: 22, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('rect', { x: 3, y: 4, width: 18, height: 18, rx: 3 }),
    h('path', { d: 'M16 2v4M8 2v4M3 10h18' }),
  ])
const IconCalendarSmall = () =>
  h('svg', { viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('rect', { x: 3, y: 4, width: 18, height: 18, rx: 3 }),
    h('path', { d: 'M16 2v4M8 2v4M3 10h18' }),
  ])
const IconClock = () =>
  h('svg', { viewBox: '0 0 24 24', width: 14, height: 14, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('circle', { cx: 12, cy: 12, r: 9 }),
    h('path', { d: 'M12 7v5l3 3' }),
  ])
const IconInfo = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('circle', { cx: 12, cy: 12, r: 9 }),
    h('path', { d: 'M12 8h.01M11 12h1v4h1' }),
  ])
const IconBook = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('path', { d: 'M4 4h9a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Z' }),
    h('path', { d: 'M16 4h4v16h-4' }),
  ])
const IconCalculator = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('rect', { x: 4, y: 2, width: 16, height: 20, rx: 2 }),
    h('path', { d: 'M8 6h8M8 11h2M12 11h2M16 11h.01M8 15h2M12 15h2M16 15h.01M8 19h2M12 19h2M16 19h.01' }),
  ])
const IconFlask = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('path', { d: 'M9 2h6M10 2v6l-6 11a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-11V2' }),
  ])
const IconGlobe = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('circle', { cx: 12, cy: 12, r: 9 }),
    h('path', { d: 'M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18' }),
  ])
const IconMonitor = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('rect', { x: 3, y: 4, width: 18, height: 12, rx: 2 }),
    h('path', { d: 'M8 20h8M12 16v4' }),
  ])
const IconLetter = () =>
  h('span', { style: 'font-weight:700;font-size:14px' }, 'A')

const ICONS = {
  book: IconBook,
  calculator: IconCalculator,
  flask: IconFlask,
  globe: IconGlobe,
  monitor: IconMonitor,
  letter: IconLetter,
}
function iconFor(key) {
  return ICONS[key] || IconBook
}
</script>

<style scoped>
.custom-select{
    position:relative;
    width:300px;
}

.selected{
    height:50px;
    border:1px solid #dbe5f0;
    border-radius:14px;
    padding:0 16px;
    width: 80%;
    display:flex;
    justify-content:space-between;
    align-items:center;
    background:#fff;
    color: #1a56db;
    cursor:pointer;
    font-weight:600;
}

.dropdown{
    position:absolute;
    top:58px;
    left:0;
    width:80%;
    background:#fff;
    border-radius:14px;
    box-shadow:0 10px 30px rgba(0,0,0,.12);
    overflow:hidden;
    z-index:1000;
    color: #1a56db;
}

.dropdown-item{
    padding:14px 18px;
    cursor:pointer;
    display:flex;
    align-items:center;
    gap:12px;
    transition:.25s;
}

.dropdown-item:hover{
    background:#edf4ff;
    color:#2f6bff;
}

.dropdown-item.active{
    background:#2f6bff;
    color:#fff;
}

.timetable-page {
  /* max-width: 720px; */
  margin: 0 auto;
  padding: 4%;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: #1e2a3a;
}

.summary-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  border: 1px solid #eef1f6;
  border-radius: 14px;
  padding: 18px;
  box-shadow: 0 1px 3px rgba(16, 30, 54, 0.06);
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.summary-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon-badge {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: #eaf1fd;
  color: #1a56db;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.summary-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.exam-select {
  font-weight: 700;
  font-size: 16px;
  color: #16233c;
  border: none;
  background: transparent;
  padding: 0;
  appearance: none;
  cursor: pointer;
}

.summary-sub {
  font-size: 13px;
  color: #8a94a6;
}

.summary-range {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #1a56db;
  white-space: nowrap;
}

.section-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 15px;
  color: #16233c;
  border-bottom: 2px solid #1a56db;
  padding-bottom: 8px;
  margin-bottom: 14px;
  width: fit-content;
}
.section-icon {
  color: #1a56db;
}

.state-msg {
  padding: 24px;
  text-align: center;
  color: #8a94a6;
  font-size: 14px;
}
.state-msg.error {
  color: #d9534f;
}

.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.schedule-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border: 1px solid #f0f2f6;
  border-radius: 12px;
  padding: 14px 16px;
  gap: 12px;
}

.row-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #eaf1fd;
  color: #1a56db;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.row-date {
  display: flex;
  flex-direction: column;
}
.date-main {
  font-size: 13px;
  font-weight: 600;
  color: #16233c;
}
.date-day {
  font-size: 12px;
  color: #1a56db;
}

.row-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}
.subject-name {
  font-weight: 700;
  font-size: 14px;
  color: #16233c;
}
.subject-time {
  font-size: 13px;
  font-weight: 600;
  color: #1a56db;
}

.note-box {
  display: flex;
  gap: 10px;
  background: #eef4fe;
  border-radius: 12px;
  padding: 14px 16px;
  margin-top: 20px;
}
.note-icon {
  color: #1a56db;
  flex-shrink: 0;
  margin-top: 2px;
}
.note-text strong {
  display: block;
  color: #1a56db;
  font-size: 13px;
  margin-bottom: 4px;
}
.note-text ul {
  margin: 0;
  padding-left: 16px;
  font-size: 12.5px;
  color: #4c5a70;
  line-height: 1.6;
}
</style>