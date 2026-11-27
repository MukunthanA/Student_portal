<template>
  <div class="results-page">
    <!-- Header summary card -->
    <div class="summary-card">
      <div class="summary-left">
        <div class="icon-badge">
          <IconCalendar />
        </div>
        <div class="summary-text">
          <span class="summary-title">{{ examInfo.exam_title || 'Exam Results' }}</span>
          <!-- <span class="summary-sub">Academic Year {{ examInfo.academic_year_id || '—' }}</span> -->
        </div>
      </div>

      <!-- Exam / term dropdown -->
      <div class="exam-select-wrapper">

    <div class="custom-select">

        <div
            class="selected"
            @click="showDropdown = !showDropdown"
        >
            {{ selectedExamTitle }}

            <i
                class="bi bi-chevron-down"
                :class="{ rotate: showDropdown }"
            ></i>
        </div>

        <div
            v-if="showDropdown"
            class="dropdown"
        >

            <div
                v-for="exam in exams"
                :key="exam.id"
                class="dropdown-item"
                :class="{ active: selectedExamId === exam.id }"
                @click="selectExam(exam)"
            >
                <i class="bi bi-calendar-event"></i>

                {{ exam.exam_title }}
            </div>

        </div>

    </div>

</div>
    </div>

    <!-- States -->
    <div v-if="loadingResults" class="state-msg">Loading results…</div>
    <div v-else-if="errorMsg" class="state-msg error">{{ errorMsg }}</div>

    <template v-else>
      <!-- Performance overview -->
      <div class="overview-card">
        <h3 class="overview-title">Performance Overview</h3>
        <div class="overview-grid">
          <div class="overview-stat">
            <div class="stat-icon stat-icon--blue"><IconDoc /></div>
            <span class="stat-label">Total Subjects</span>
            <span class="stat-value stat-value--blue">{{ overview.total_subjects }}</span>
          </div>
          <div class="overview-stat">
            <div class="stat-icon stat-icon--green"><IconTrophy /></div>
            <span class="stat-label">Average Percentage</span>
            <span class="stat-value stat-value--green">{{ overview.average_percentage }}%</span>
          </div>
          <div class="overview-stat">
            <div class="stat-icon stat-icon--amber"><IconStar /></div>
            <span class="stat-label">Highest Score</span>
            <span class="stat-value stat-value--amber">{{ overview.highest_score }}%</span>
            <span class="stat-note" v-if="overview.highest_subject">({{ overview.highest_subject }})</span>
          </div>
          <div class="overview-stat">
            <div class="stat-icon stat-icon--purple"><IconTrend /></div>
            <span class="stat-label">Rank</span>
            <span class="stat-value stat-value--purple">
              {{ overview.rank ?? '—' }}<span class="stat-value-sub" v-if="overview.total_students"> / {{ overview.total_students }}</span>
            </span>
          </div>
        </div>
      </div>

      <!-- Section label -->
      <div class="section-label">
        <span>Subject Results</span>
      </div>

      <div v-if="subjects.length === 0" class="state-msg">No subject results available yet.</div>

      <!-- Results table -->
      <div v-else class="results-table">
        <div class="table-head">
          <span class="col-subject">Subject</span>
          <span class="col-num">Marks Obtained</span>
          <span class="col-num">Max Marks</span>
          <span class="col-num">Percentage</span>
          <span class="col-grade">Grade</span>
        </div>
        <div class="table-row" v-for="item in subjects" :key="item.subject">
          <div class="col-subject">
            <div class="icon-circle">
              <component :is="iconFor(item.icon)" />
            </div>
            <span>{{ item.subject }}</span>
          </div>
          <span class="col-num">{{ item.marks_obtained }}</span>
          <span class="col-num">{{ item.max_marks }}</span>
          <span class="col-num" :class="item.pass ? 'pct-pass' : 'pct-fail'">{{ item.percentage }}%</span>
          <div class="col-grade">
            <span class="grade-pill" :class="`grade-pill--${item.grade_tier}`">{{ item.grade }}</span>
          </div>
        </div>
      </div>

      <!-- Note box -->
      <div class="note-box">
        <IconInfo class="note-icon" />
        <div class="note-text">
          <strong>Note</strong>
          <p>For any queries regarding your results, please contact your class teacher.</p>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import {
    ref,
    reactive,
    computed,
    watch,
    onMounted,
    h
} from "vue";
import apiFetch from "../config/apiClient";

const student = JSON.parse(localStorage.getItem("student")) || {};

const studentId = student.student_id || student.id;

const gradeId =
    student.grade_id ||
    student.grade ||
    student.class_id;

const sectionId =
    student.section_id ||
    student.section;

const exams = ref([])
const selectedExamId = ref(null)
const showDropdown = ref(false);

const selectedExamTitle = computed(() => {

    const exam = exams.value.find(
        e => e.id === selectedExamId.value
    );

    return exam
        ? exam.exam_title
        : "Select Exam";

});

function selectExam(exam) {

    selectedExamId.value = exam.id;

    showDropdown.value = false;

}
const loadingExams = ref(false)
const loadingResults = ref(false)
const errorMsg = ref('')

const examInfo = reactive({ exam_title: '', academic_year_id: null })
const overview = reactive({
  total_subjects: 0,
  average_percentage: 0,
  highest_score: 0,
  highest_subject: '',
  rank: null,
  total_students: null,
})
const subjects = ref([])

async function loadExams() {

    loadingExams.value = true;

    try {

        const res = await apiFetch(
            `exam/get_exam.php?grade_id=${gradeId}&section_id=${sectionId}`,
            {
                method: "GET"
            }
        );

        const data = await res.json();

        if (data.success) {

            exams.value = data.exams;

            if (exams.value.length > 0) {
                selectedExamId.value = exams.value[0].id;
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

async function loadResults(examId) {

    if (!examId) return;

    loadingResults.value = true;
    errorMsg.value = "";

    try {

        const res = await apiFetch(
            `exam/get_exam_result.php?exam_id=${examId}`,
            {
                method: "GET"
            }
        );

        const data = await res.json();

        if (data.success) {

            Object.assign(examInfo, data.exam);
            Object.assign(overview, data.overview);
            subjects.value = data.subjects;

        } else {

            errorMsg.value = data.message || "Could not load results";
            subjects.value = [];

        }

    } catch (e) {

        console.error(e);
        errorMsg.value = "Could not reach the server";
        subjects.value = [];

    } finally {

        loadingResults.value = false;

    }
}
watch(selectedExamId, (id) => loadResults(id))
onMounted(loadExams)

/* ---- tiny inline icon set (no external icon library required) ---- */
const svg = (paths, attrs = {}) =>
  h(
    'svg',
    { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, ...attrs },
    paths.map((d) => h('path', { d }))
  )

const IconCalendar = () => svg(['M16 2v4M8 2v4M3 10h18', 'M3 4h18v18H3z'], { width: 22, height: 22 })
const IconInfo = () => svg(['M12 8h.01M11 12h1v4h1'], { width: 18, height: 18 })
const IconDoc = () => svg(['M6 2h9l5 5v15H6z', 'M9 13h6M9 17h6M9 9h2'])
const IconTrophy = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('path', { d: 'M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z' }),
    h('path', { d: 'M17 5h3a3 3 0 0 1-3 5M7 5H4a3 3 0 0 0 3 5' }),
  ])
const IconStar = () => svg(['m12 2 2.9 6.5L21 9.3l-4.9 4.6L17.5 21 12 17.6 6.5 21l1.4-7.1L3 9.3l6.1-.8Z'])
const IconTrend = () => svg(['M3 17l6-6 4 4 8-8', 'M15 7h6v6'])
const IconBook = () => svg(['M4 4h9a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Z', 'M16 4h4v16h-4'])
const IconCalculator = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('rect', { x: 4, y: 2, width: 16, height: 20, rx: 2 }),
    h('path', { d: 'M8 6h8M8 11h2M12 11h2M16 11h.01M8 15h2M12 15h2M16 15h.01M8 19h2M12 19h2M16 19h.01' }),
  ])
const IconFlask = () => svg(['M9 2h6M10 2v6l-6 11a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-11V2'])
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
const IconLetter = () => h('span', { style: 'font-weight:700;font-size:14px' }, 'A')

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







.exam-select-wrapper{
    position:relative;
    width:300px;
}

.custom-select{
    position:relative;
    width:100%;
}

.selected{
    height:50px;
    border:1px solid #dbe5f0;
    border-radius:14px;
    padding:0 16px;
    background:#fff;

    display:flex;
    align-items:center;
    justify-content:space-between;

    cursor:pointer;

    font-size:18px;
    font-weight:700;
    color:#1a56db;

    transition:.25s;
}

.selected:hover{
    border-color:#2f6bff;
}

.selected i{
    color:#2f6bff;
    transition:.25s;
}

.rotate{
    transform:rotate(180deg);
}

.dropdown{
    position:absolute;
    top:58px;
    left:0;
    width:100%;

    background:#fff;
    border-radius:14px;

    box-shadow:0 10px 30px rgba(0,0,0,.12);

    overflow:hidden;
    color: #1a56db;

    z-index:999;
}

.dropdown-item{

    padding:14px 18px;

    display:flex;
    align-items:center;
    gap:12px;

    cursor:pointer;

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

.dropdown-item i{

    font-size:16px;

}

.results-page {
  margin: 0 auto;
  padding: 2%;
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
.summary-title {
  font-weight: 700;
  font-size: 18px;
  color: #16233c;
}
.summary-sub {
  font-size: 13px;
  color: #8a94a6;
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

.overview-card {
  background: #fff;
  border: 1px solid #eef1f6;
  border-radius: 14px;
  padding: 20px;
  margin-bottom: 22px;
}
.overview-title {
  margin: 0 0 16px;
  font-size: 18px;
  font-weight: 700;
  color: #16233c;
}
.overview-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 16px;
}
.overview-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-align: center;
  padding: 0 8px;
  border-left: 1px solid #f0f2f6;
}
.overview-stat:first-child {
  border-left: none;
}
.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}
.stat-icon--blue   { background: #e7eefd; color: #1a56db; }
.stat-icon--green  { background: #e4f7ea; color: #16a34a; }
.stat-icon--amber  { background: #fdf1dd; color: #d69614; }
.stat-icon--purple { background: #f1e9fd; color: #7c3aed; }

.stat-label {
  font-size: 12.5px;
  color: #6b7688;
}
.stat-value {
  font-size: 22px;
  font-weight: 800;
}
.stat-value--blue   { color: #1a56db; }
.stat-value--green  { color: #16a34a; }
.stat-value--amber  { color: #d69614; }
.stat-value--purple { color: #7c3aed; }
.stat-value-sub {
  font-size: 13px;
  font-weight: 600;
  color: #9aa4b2;
}
.stat-note {
  font-size: 11.5px;
  color: #9aa4b2;
}

.section-label {
  font-weight: 700;
  font-size: 15px;
  color: #16233c;
  border-bottom: 2px solid #1a56db;
  padding-bottom: 8px;
  margin-bottom: 14px;
  width: fit-content;
}

.results-table {
  background: #fff;
  border: 1px solid #eef1f6;
  border-radius: 14px;
  overflow: hidden;
}
.table-head,
.table-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 0.8fr;
  align-items: center;
  padding: 14px 18px;
  gap: 8px;
}
.table-head {
  background: #f4f7fd;
  font-size: 12.5px;
  font-weight: 700;
  color: #6b7688;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}
.table-row {
  border-top: 1px solid #f2f4f8;
  font-size: 14px;
}
.col-subject {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: #16233c;
}
.icon-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #eaf1fd;
  color: #1a56db;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.col-num {
  text-align: center;
  color: #16233c;
}
.pct-pass { color: #16a34a; font-weight: 700; }
.pct-fail { color: #d9534f; font-weight: 700; }

.col-grade {
  display: flex;
  justify-content: center;
}
.grade-pill {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 700;
}
.grade-pill--green  { background: #e4f7ea; color: #16a34a; }
.grade-pill--amber  { background: #fdf1dd; color: #d69614; }
.grade-pill--orange { background: #fde8dd; color: #ea580c; }
.grade-pill--red    { background: #fde2e2; color: #d9534f; }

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
.note-text p {
  margin: 0;
  font-size: 12.5px;
  color: #4c5a70;
  line-height: 1.6;
}

/* ============================================================
   MOBILE UI
============================================================ */

@media (max-width:768px){

.results-table{
    overflow-x:auto;
    border-radius:16px;
}

.table-head,
.table-row{
    /* min-width:220px; */
    grid-template-columns:2.2fr .9fr .9fr .9fr .7fr;
    padding:14px 12px;
    gap:8px;
}

.table-head{
    display:grid;
    background:#f6f8fd;
}

.table-head span{
    font-size:11px;
    font-weight:700;
}
.exam-select-wrapper{
    width:100%;
    margin-top:12px;
}

.selected{
    height:46px;
    font-size:15px;
}

.dropdown{
    top:52px;
}
.table-row{
    font-size:13px;
}

.col-subject{
    gap:10px;
}

.icon-circle{
    width:32px;
    height:32px;
}

.icon-circle svg{
    width:16px;
    height:16px;
}

.col-subject span{
    font-size:13px;
    font-weight:600;
}

.col-num{
    font-size:13px;
    text-align:center;
}

.grade-pill{
    padding:4px 10px;
    font-size:11px;
    min-width:42px;
    text-align:center;
}

.summary-card{
    padding:14px;
}




.overview-grid{
    grid-template-columns:repeat(2,1fr);
    gap:12px;
}

.overview-stat{
    border-left:none;
    border:1px solid #edf1f8;
    border-radius:12px;
    padding:14px 10px;
}

.stat-value{
    font-size:18px;
}

.note-box{
    padding:14px;
}


}
</style>