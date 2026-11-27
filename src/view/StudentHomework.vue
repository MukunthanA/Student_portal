<template>
  <div class="homework-page">
    <!-- ================= Header ================= -->
    <div class="page-header">
      <div class="header-left">
        <h2>Homework</h2>
        <p>
          Keep track of daily homework and assignments.
        </p>
      </div>
      <div class="header-right">
        <button
          class="nav-btn"
          @click="previousWeek"
        >
          <i class="fas fa-chevron-left"></i>
        </button>
        <span class="month-title">
          {{ currentMonth }} {{ currentYear }}
        </span>
        <button
          class="nav-btn"
          @click="nextWeek"
        >
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
    <!-- ================= Week Calendar ================= -->
    <div class="week-wrapper">

      <div
        class="day-card"
        v-for="day in weekDates"
        :key="day.fullDate"
        :class="{ active: selectedDate==day.fullDate }"
        @click="selectDate(day.fullDate)"
      >

        <span class="day-name">
          {{ day.day }}
        </span>

        <span class="day-number">
          {{ day.date }}
        </span>
      </div>
    </div>
    <!-- ================= Today's Homework ================= -->
    <div class="section-title">
      <div>
        <h3>
          Today's Homework
        </h3>
        <small>
          {{ todayHomework.length }} Homework Available
        </small>
      </div>
    </div>
    <div v-if="loading" class="loading-area">
      <div
        class="skeleton-card"
        v-for="i in 4"
        :key="i"
      ></div>
    </div>
    <div
      v-else-if="todayHomework.length"
      class="today-homework-grid"
    >

      <div
        class="homework-card"
        v-for="item in todayHomework"
        :key="item.id"
      >

        <!-- Top -->

        <div class="card-top">

          <div class="subject-left">

            <div
              class="subject-icon"
              :style="{background:item.color}"
            >

              <img
                :src="item.icon"
                alt=""
              >

            </div>

            <div>

              <h4>
                {{ item.subject }}
              </h4>
              <span>
                {{ item.assigned_date }}
              </span>
            </div>
          </div>
        </div>

        <!-- Body -->

        <div class="card-body">

          <h3>

            {{ item.title }}

          </h3>

          <p>

            {{ item.description }}

          </p>

        </div>

        <!-- Bottom -->

        <div class="card-footer">

          <div class="footer-item">

            <i class="fas fa-book-open"></i>

            <span>

              Page {{ item.page_no }}

            </span>

          </div>

          <div class="footer-item due">

            <i class="fas fa-clock"></i>

            <span>

              Due {{ item.due_date }}

            </span>

          </div>

        </div>

      </div>

    </div>

    <div
      v-else
      class="empty-state"
    >

      <img
        src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
      >

      <h3>

        No Homework Today

      </h3>

      <p>

        Enjoy your day 🎉

      </p>

    </div>

    <!-- ================= Last 7 Days Section starts in Part 1B ================= -->
    <!-- ================= Last 7 Days ================= -->

    <div class="section-title last-week-title">

      <div>
        <h3>
          Last 7 Days
        </h3>

        <small>
          {{ lastWeekHomework.length }} Homework Records
        </small>
      </div>

      <button
        class="view-all-btn"
        @click="toggleHistory"
      >
        {{ showHistory ? 'Hide' : 'View All' }}
      </button>

    </div>

    <transition name="fade">

      <div
        v-if="showHistory"
        class="history-wrapper"
      >

        <div
          class="history-card"
          v-for="item in lastWeekHomework"
          :key="'history'+item.id"
        >
          <!-- Left Timeline -->
          <div class="history-line">
            <div
              class="history-circle"
              :style="{background:item.color}"
            >
              <img
                :src="item.icon"
                alt=""
              >
            </div>
            <div>
                <h4>{{ item.subject }}</h4>
                <span>{{ item.assigned_date }}</span>
              </div>
          </div>

          <!-- Content -->
          <div class="history-content">
            <div class="history-body">
              <h3>{{ item.title }} </h3>
              <p>{{ item.description }}</p>
            </div>
            <div class="history-footer">
              <div class="footer-item">
                <i class="fas fa-calendar-alt"></i>
                {{ item.due_date }}
              </div>
            </div>
            <!--Attachment -->
            <div
              class="attachment-box"
              v-if="item.attachment"
            >
              <div class="attachment-left">
                <i class="fas fa-file-pdf"></i>
                <div>
                  <strong>
                    Homework Attachment
                  </strong>
                  <small>
                    PDF / Image
                  </small>
                </div>
              </div>
              <button
                class="download-btn"
                @click="downloadAttachment(item)"
              >
                <i class="fas fa-download"></i>
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>
    <!-- ================= Loading Overlay ================= -->
    <div
      v-if="pageLoading"
      class="page-loader"
    >
      <div class="loader-box">
        <div class="spinner"></div>
        <h3>
          Loading Homework...
        </h3>
      </div>
    </div>
  </div>
</template>
<script>
import apiFetch from "@/config/apiClient";

export default {

  name: "Homework",

  data() {
    return {
      student: {},

      selectedDate: "",
      currentWeekStart: new Date(),

      currentMonth: "",
      currentYear: "",

      weekDates: [],

      todayHomework: [],
      lastWeekHomework: [],

      loading: false,
      pageLoading: false,

      showHistory: true,

      defaultSubjectIcon:
        "https://cdn-icons-png.flaticon.com/512/2232/2232688.png",
    };
  },


  // =====================================================
  // MOUNTED
  // =====================================================

  async mounted() {

    this.loadStudent();

    this.generateWeek();

    this.selectedDate = this.formatDate(new Date());

    // First load homework
    await this.loadHomework();

    await this.loadLastWeekHomework();

    // Then mark sidebar homework notification as seen
    await this.markHomeworkSeen();
  },


  // =====================================================
  // METHODS - ONLY ONE METHODS BLOCK
  // =====================================================

  methods: {


    // =====================================================
    // MARK HOMEWORK AS SEEN
    // =====================================================

    async markHomeworkSeen() {

      try {

        console.log("Marking homework as seen...");

        const response = await apiFetch(
          "student/mark_sidebar_seen.php",
          {
            method: "POST",

            body: JSON.stringify({
              type: "homework"
            })
          }
        );

        const data = await response.json();

        console.log(
          "HOMEWORK MARK SEEN RESPONSE:",
          data
        );

        if (data.success) {

          console.log(
            "Homework marked as seen successfully"
          );

          // Refresh sidebar count
          window.dispatchEvent(
            new CustomEvent("sidebar-count-refresh")
          );

        } else {

          console.error(
            "Failed to mark homework seen:",
            data.message
          );

        }

      } catch (error) {

        console.error(
          "Homework mark seen error:",
          error
        );

      }

    },


    // =====================================================
    // LOAD STUDENT
    // =====================================================

    loadStudent() {

      const student = JSON.parse(
        localStorage.getItem("student")
      );

      console.log(
        "Student Data:",
        student
      );

      if (student) {
        this.student = student;
      }

    },


    // =====================================================
    // FORMAT DATE
    // =====================================================

    formatDate(date) {

      const d = new Date(date);

      return d
        .toISOString()
        .split("T")[0];

    },


    // =====================================================
    // GENERATE WEEK
    // =====================================================

    generateWeek() {

      this.weekDates = [];

      let today =
        new Date(this.currentWeekStart);

      let day =
        today.getDay();

      let monday =
        new Date(today);

      if (day == 0) {

        monday.setDate(
          today.getDate() - 6
        );

      } else {

        monday.setDate(
          today.getDate() - day + 1
        );

      }


      for (let i = 0; i < 7; i++) {

        let d =
          new Date(monday);

        d.setDate(
          monday.getDate() + i
        );

        this.weekDates.push({

          fullDate:
            this.formatDate(d),

          day:
            d.toLocaleDateString(
              "en",
              {
                weekday: "short"
              }
            ),

          date:
            d.getDate(),

          month:
            d.toLocaleDateString(
              "en",
              {
                month: "short"
              }
            )

        });

      }


      this.currentMonth =
        today.toLocaleDateString(
          "en",
          {
            month: "long"
          }
        );

      this.currentYear =
        today.getFullYear();

    },


    // =====================================================
    // PREVIOUS WEEK
    // =====================================================

    previousWeek() {

      this.currentWeekStart.setDate(
        this.currentWeekStart.getDate() - 7
      );

      this.currentWeekStart =
        new Date(this.currentWeekStart);

      this.generateWeek();

    },


    // =====================================================
    // NEXT WEEK
    // =====================================================

    nextWeek() {

      this.currentWeekStart.setDate(
        this.currentWeekStart.getDate() + 7
      );

      this.currentWeekStart =
        new Date(this.currentWeekStart);

      this.generateWeek();

    },


    // =====================================================
    // SELECT DATE
    // =====================================================

    selectDate(date) {

      this.selectedDate = date;

      this.loadHomework();

    },


    // =====================================================
    // LOAD HOMEWORK
    // =====================================================

    async loadHomework() {

      this.loading = true;

      try {

        console.log(
          "Loading homework for:",
          this.selectedDate
        );

        const res = await apiFetch(
          "homework/get_homework.php",
          {
            method: "POST",

            body: JSON.stringify({
              date: this.selectedDate
            })
          }
        );

        const data =
          await res.json();

        console.log(
          "HOMEWORK API RESPONSE:",
          data
        );


        if (data.success) {

          this.todayHomework =
            data.homeworks || [];

        } else {

          this.todayHomework = [];

          console.log(
            "Homework API:",
            data.message
          );

        }

      } catch (err) {

        console.error(
          "Load homework error:",
          err
        );

        this.todayHomework = [];

      } finally {

        this.loading = false;

      }

    },


    // =====================================================
    // LOAD LAST 7 DAYS
    // =====================================================

    async loadLastWeekHomework() {

      try {

        console.log(
          "Loading last 7 days homework..."
        );

        const res = await apiFetch(
          "homework/get_last7days.php",
          {
            method: "POST"
          }
        );

        const data =
          await res.json();

        console.log(
          "LAST 7 DAYS RESPONSE:",
          data
        );


        if (data.success) {

          this.lastWeekHomework =
            data.homeworks || [];

        } else {

          this.lastWeekHomework = [];

          console.log(
            data.message
          );

        }

      } catch (err) {

        console.error(
          "Last 7 days homework error:",
          err
        );

        this.lastWeekHomework = [];

      }

    },


    // =====================================================
    // TOGGLE HISTORY
    // =====================================================

    toggleHistory() {

      this.showHistory =
        !this.showHistory;

    },


    // =====================================================
    // REFRESH
    // =====================================================

    refreshHomework() {

      this.loadHomework();

      this.loadLastWeekHomework();

    },


    // =====================================================
    // DOWNLOAD ATTACHMENT
    // =====================================================

    downloadAttachment(item) {

      if (item.attachment) {

        window.open(
          item.attachment
        );

      }

    }

  }

};
</script>
<style scoped>
/* =====================================================
   Homework Page — Mobile-first
===================================================== */

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Poppins',sans-serif;
}

.homework-page{

    width:100%;
    max-width:100vw;
    min-height:100vh;

    padding:16px;

    background:#f4f7fc;

    overflow-x:hidden;

}

img{
    max-width:100%;
    display:block;
}
button{
    font-family:inherit;
}
/* =====================================================
   Header
===================================================== */
.page-header{
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    gap:16px;
    margin-bottom:22px;
}
.header-left h2{
    font-size:18px;
    font-weight:700;
    color:#1f2937;
}
.header-left p{
    margin-top:6px;
    color:#6b7280;
    font-size:13.5px;
}
.header-right{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:10px;
    width:100%;
}
.month-title{
    font-size:18px;
    font-weight:600;
    color:#111827;
    flex:1;
    text-align:center;
}
.nav-btn{
    width:38px;
    height:38px;
    border:none;
    outline:none;
    border-radius:12px;
    background:white;
    cursor:pointer;
    transition:.3s;
    box-shadow:0 8px 20px rgba(0,0,0,.08);
    flex-shrink:0;
}
.nav-btn:hover{
    background:#4f46e5;
    color:white;
    transform:translateY(-3px);
}
/* =====================================================
   Week Calendar
===================================================== */

.week-wrapper{
    display:grid;
    grid-template-columns:repeat(4,1fr);
    gap:10px;
    margin-bottom:26px;
}
.day-card{
    background:white;
    border-radius:14px;
    padding:3px 6px;
    text-align:center;
    cursor:pointer;
    transition:.35s;
    border:2px solid transparent;
    box-shadow:0 10px 20px rgba(0,0,0,.05);
}
.day-card:hover{
    transform:translateY(-4px);
}
.day-card.active{
    background:linear-gradient(135deg,#4f46e5,#2563eb);
    color:white;
    border-color:#4338ca;
}
.day-name{
    display:block;
    font-size:12px;
    font-weight:600;
}
.day-number{
    display:block;
    margin:6px 0;
    font-size:18px;
    font-weight:700;
}
/* =====================================================
   Section Title
===================================================== */
.section-title{
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    gap:12px;
    margin-bottom:18px;
}
.section-title h3{
    font-size:18px;
    font-weight:700;
    color:#111827;
}
.section-title small{
    color:#6b7280;
    display:block;
    margin-top:4px;
    font-size:12.5px;
}
.view-all-btn{
    border:none;
    cursor:pointer;
    padding:10px 22px;
    border-radius:10px;
    background:#4f46e5;
    color:white;
    transition:.3s;
    width:100%;
}
.view-all-btn:hover{
    background:#312e81;
}
/* =====================================================
   Loading Skeleton
===================================================== */
.loading-area{
    display:grid;
    grid-template-columns:1fr;
    gap:16px;
}
.skeleton-card{
    height:180px;
    border-radius:18px;
    background:linear-gradient(90deg,#ececec,#f8f8f8,#ececec);
    background-size:300%;
    animation:skeleton 1.2s infinite;
}
@keyframes skeleton{
    0%{background-position:100%;}
    100%{background-position:-100%;}
}
/* =====================================================
   Empty State
===================================================== */
.empty-state{
    text-align:center;
    padding:40px 16px;
}
.empty-state img{
    width:110px;
    margin:0 auto 16px;
}
.empty-state h3{
    font-size:18px;
    color:#374151;
    margin-bottom:8px;
}
.empty-state p{
    color:#6b7280;
    font-size:14px;
}
/* ====================================================
   Loading Overlay
===================================================== */
.page-loader{
    position:fixed;
    inset:0;
    background:rgba(255,255,255,.75);
    backdrop-filter:blur(4px);
    display:flex;
    justify-content:center;
    align-items:center;
    z-index:999;
    padding:16px;
}
.loader-box{
    background:white;
    padding:26px;
    border-radius:18px;
    text-align:center;
    box-shadow:0 20px 50px rgba(0,0,0,.12);
    width:100%;
    max-width:280px;
}
.loader-box h3{
    font-size:18px;
    margin-top:14px;
}
.spinner{
    width:44px;
    height:44px;
    margin:auto;
    border:5px solid #ddd;
    border-top:5px solid #4f46e5;
    border-radius:50%;
    animation:spin 1s linear infinite;
}
@keyframes spin{
    from{transform:rotate(0deg);}
    to{transform:rotate(360deg);}
}
/* =====================================================
   Today's Homework Grid
===================================================== */
.today-homework-grid{
    display:grid;
    grid-template-columns:1fr;
    gap:18px;
    margin-bottom:32px;
}
/* =====================================================
   Homework Card
===================================================== */
.homework-card{
    background:#ffffff;
    border-radius:18px;
    padding:16px;
    position:relative;
    overflow:hidden;

    transition:.35s ease;

    border:1px solid #eef2ff;

    box-shadow:0 12px 30px rgba(15,23,42,.08);

}

.homework-card::before{

    content:"";

    position:absolute;

    top:0;

    left:0;

    width:100%;

    height:6px;

    background:linear-gradient(90deg,#4F46E5,#2563EB,#06B6D4);

}

.homework-card:hover{

    transform:translateY(-4px);

    box-shadow:0 20px 40px rgba(79,70,229,.18);

}

/* =====================================================
   Card Top
===================================================== */

.card-top{

    display:flex;

    flex-direction:column;

    align-items:flex-start;

    gap:12px;

    margin-bottom:16px;

}

.subject-left{

    display:flex;

    align-items:center;

    gap:12px;

    min-width:0;

    width:100%;

}

.subject-icon{

    width:48px;

    height:48px;

    border-radius:14px;

    display:flex;

    justify-content:center;

    align-items:center;

    overflow:hidden;

    box-shadow:0 10px 20px rgba(0,0,0,.12);

    flex-shrink:0;

}

.subject-icon img{

    width:24px;

    height:24px;

    object-fit:contain;

}

.subject-left h4{

    font-size:18px;

    font-weight:700;

    color:#111827;

    margin-bottom:3px;

    word-break:break-word;

}

.subject-left span{

    font-size:12px;

    color:#6b7280;

}

.subject-badge{

    align-self:flex-start;

    padding:6px 14px;

    border-radius:999px;

    background:#EEF2FF;

    color:#4338CA;

    font-size:12px;

    font-weight:600;

    white-space:nowrap;

}

/* =====================================================
   Card Body
===================================================== */

.card-body{

    margin-top:4px;

}

.card-body h3{

    font-size:18px;

    font-weight:700;

    color:#111827;

    margin-bottom:10px;

    line-height:1.4;

    word-break:break-word;

}

.card-body p{

    font-size:14px;

    line-height:1.7;

    color:#6B7280;

    margin-bottom:18px;

    word-break:break-word;

}

/* =====================================================
   Card Footer
===================================================== */

.card-footer{

    display:flex;

    flex-direction:column;

    align-items:flex-start;

    gap:10px;

    padding-top:14px;

    border-top:1px solid #F1F5F9;

}

.footer-item{

    display:flex;

    align-items:center;

    gap:8px;

    color:#475569;

    font-size:13px;

    font-weight:600;

}

.footer-item i{

    color:#4F46E5;

    font-size:14px;

}

.footer-item.due{

    color:#DC2626;

}

.footer-item.due i{

    color:#DC2626;

}

/* =====================================================
   Optional Attachment Preview
===================================================== */
.attachment-preview{
    margin-top:14px;
    display:flex;
    flex-direction:column;
    align-items:flex-start;
    background:#F8FAFC;
    border-radius:14px;
    padding:14px;
    gap:12px;
}
.attachment-info{
    display:flex;
    align-items:center;
    gap:10px;

}
.attachment-info i{
    font-size:24px;
    color:#EF4444;
}
.attachment-info h5{
    font-size:14px;
    color:#1F2937;
}
.attachment-info small{
    display:block;
    margin-top:3px;
    color:#6B7280;
}
.download-btn{
    border:none;
    background:#4F46E5;
    color:white;
    padding:10px 16px;
    border-radius:10px;
    cursor:pointer;
    transition:.3s;
    font-weight:600;
    width:100%;
}
.download-btn:hover{
    background:#3730A3;
}
/* =====================================================
   Last 7 Days Section
===================================================== */

.last-week-title{

    margin-top:32px;

}

.history-wrapper{

    display:flex;

    flex-direction:column;

    gap:18px;

    margin-bottom:30px;

}

/* =====================================================
   History Card
===================================================== */

.history-card{

    display:flex;

    flex-direction:column;

    align-items:flex-start;

    gap:14px;

    background:#fff;

    border-radius:18px;

    padding:16px;

    border:1px solid #edf2f7;

    box-shadow:0 12px 26px rgba(15,23,42,.07);

    transition:.35s;

}

.history-card:hover{

    transform:translateY(-3px);

    box-shadow:0 16px 36px rgba(79,70,229,.15);

}

/* =====================================================
   Timeline
===================================================== */
.history-line{
    display:flex;
    flex-direction:row;
    align-items:center;
    gap:10px;
    width:100%;
}
.history-circle{
    width:44px;
    height:44px;
    border-radius:50%;
    display:flex;
    align-items:center;
    justify-content:center;
    box-shadow:0 10px 20px rgba(0,0,0,.15);
    flex-shrink:0;
}
.history-circle img{
    width:22px;
    height:22px;
    object-fit:contain;
}

/* =====================================================
   History Content
===================================================== */

.history-content{

    flex:1;

    min-width:0;

    width:100%;

}

.history-top{

    display:flex;

    flex-direction:column;

    align-items:flex-start;

    gap:10px;

    margin-bottom:14px;

}

.history-top h4{

    font-size:18px;

    color:#111827;

    margin-bottom:4px;

    font-weight:700;

    word-break:break-word;

}

.history-line span{

    color:#6B7280;

    font-size:12.5px;

}


.history-body h3{

    font-size:18px;

    color:#111827;

    margin-bottom:10px;

    font-weight:700;

    word-break:break-word;

}

.history-body p{

    color:#6B7280;

    line-height:1.7;

    font-size:14px;

    margin-bottom:16px;

    word-break:break-word;

}

.history-footer{

    display:flex;

    flex-direction:column;

    gap:10px;

    margin-bottom:16px;

}

/* =====================================================
   Attachment Box
===================================================== */

.attachment-box{

    display:flex;

    flex-direction:column;

    align-items:flex-start;

    padding:14px;

    background:#F8FAFC;

    border-radius:14px;

    border:1px solid #E5E7EB;

    gap:14px;

    width:100%;

}

.attachment-left{

    display:flex;

    align-items:center;

    gap:12px;

    min-width:0;

}

.attachment-left i{

    font-size:28px;

    color:#EF4444;

    flex-shrink:0;

}

.attachment-left strong{

    display:block;

    color:#111827;

    margin-bottom:3px;

    font-size:14px;

}

.attachment-left small{

    color:#6B7280;

    font-size:12px;

}

.attachment-box .download-btn{

    padding:10px 16px;

    border-radius:10px;

}

/* =====================================================
   Fade Animation
===================================================== */

.fade-enter-active,
.fade-leave-active{

    transition:all .35s ease;

}

.fade-enter-from,
.fade-leave-to{

    opacity:0;

    transform:translateY(20px);

}

/* =====================================================
   Scrollbar
===================================================== */

::-webkit-scrollbar{

    width:6px;

    height:6px;

}

::-webkit-scrollbar-thumb{

    background:#C7D2FE;

    border-radius:20px;

}

::-webkit-scrollbar-track{

    background:#F3F4F6;

}

/* =====================================================================
   PROGRESSIVE ENHANCEMENT — styles above are the mobile baseline (<480px)
   Everything below scales UP the layout for bigger screens.
===================================================================== */

/* ---------- Small phones (>=380px) ---------- */
@media(min-width:380px){

.day-number{ font-size:18px; }

}

/* ---------- Large phones / small tablets (>=480px) ---------- */
@media(min-width:480px){

.homework-page{ padding:20px; }

.header-left h2{ font-size:18px; }

.month-title{ font-size:18px; }

.section-title h3{ font-size:18px; }

.view-all-btn{ width:auto; }

.download-btn{ width:auto; }

.card-footer{ flex-direction:row; justify-content:space-between; align-items:center; }

.attachment-preview{ flex-direction:row; justify-content:space-between; align-items:center; }

.attachment-box{ flex-direction:row; justify-content:space-between; align-items:center; }

}

/* ---------- Tablets (>=600px) ---------- */
@media(min-width:600px){
.homework-page{ padding:24px; }
.week-wrapper{ grid-template-columns:repeat(7,1fr); gap:12px; }
.loading-area{ grid-template-columns:repeat(2,1fr); }
.today-homework-grid{ grid-template-columns:repeat(2,1fr); gap:22px; }
.page-header{ flex-direction:row; align-items:center; justify-content:space-between; }
.header-right{ width:auto; }
.section-title{ flex-direction:row; align-items:center; justify-content:space-between; }
.card-top{ flex-direction:row; justify-content:space-between; align-items:flex-start; }
.subject-left{ width:auto; }
.history-line{ flex-direction:column; width:70px; }
.history-card{ flex-direction:row; align-items:flex-start; }
.history-top{ flex-direction:row; justify-content:space-between; align-items:flex-start; }
.history-footer{ flex-direction:row; gap:24px; }
}
/* ---------- Small laptops (>=900px) ---------- */
@media(min-width:900px){
.homework-page{ padding:30px; }
.header-left h2{ font-size:18px; }
.header-left p{ font-size:15px; }
.month-title{ font-size:18px; min-width:170px; }
.nav-btn{ width:42px; height:42px; }
.day-card{ padding:8px; }
.day-name{ font-size:15px; }
.day-number{ font-size:18px; margin:10px 0; }
.section-title h3{ font-size:18px; }
.section-title small{ font-size:14px; }
.today-homework-grid{ grid-template-columns:repeat(auto-fill,minmax(340px,1fr)); gap:26px; }
.homework-card{ padding:24px; }
.subject-icon{ width:58px; height:58px; border-radius:18px; }
.subject-icon img{ width:30px; height:30px; }
.subject-left h4{ font-size:18px; }
.card-body h3{ font-size:18px; }
.card-body p{ font-size:15px; }
.history-card{ padding:25px; gap:25px; }
.history-circle{ width:58px; height:58px; }
.history-circle img{ width:28px; height:28px; }
.history-top h4{ font-size:18px; }
.history-body h3{ font-size:18px; }
.history-body p{ font-size:15px; }
}
/* ---------- Desktops (>=1200px) ---------- */
@media(min-width:1200px){

.today-homework-grid{ grid-template-columns:repeat(auto-fill,minmax(360px,1fr)); gap:28px; }

}

</style>