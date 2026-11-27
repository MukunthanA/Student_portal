  <template>
    <div class="attendance-page">
      <!-- Back Button -->
      <div class="back-button">
        <button @click="$router.back()">
          <i class="bi bi-arrow-left"></i> Back
        </button>
      </div>

      <!-- Main Content -->
      <div class="content-wrapper">
        <!-- Calendar Section -->
        <div class="calendar-card">
          <div class="calendar-header">
            <button class="nav-btn" @click="previousMonth">
              <i class="bi bi-chevron-left"></i>
            </button>
            <h2>{{ monthName }} {{ currentYear }}</h2>
            <button class="nav-btn" @click="nextMonth">
              <i class="bi bi-chevron-right"></i>
            </button>
          </div>

          <!-- Week Names -->
          <div class="week-row">
            <span v-for="day in weekNames" :key="day" class="week-day">{{ day }}</span>
          </div>

          <!-- Calendar Grid -->
          <div class="calendar-grid">
            <div 
              v-for="day in calendarDays" 
              :key="day.key"
              class="day-cell"
              :class="{
                'empty': !day.date,
                'present': day.type === 'present',
                'absent': day.type === 'absent',
                'late': day.type === 'halfday',
                'holiday': day.type === 'holiday'
              }"
            >
              <span v-if="day.date" class="day-number">{{ day.day }}</span>
            </div>
          </div>

          <!-- Legend -->
          <div class="legend">
            <div class="legend-item">
              <span class="dot present-dot"></span> Present
            </div>
            <div class="legend-item">
              <span class="dot absent-dot"></span> Absent
            </div>
            <div class="legend-item">
              <span class="dot late-dot"></span> Late
            </div>
            <div class="legend-item">
              <span class="dot holiday-dot"></span> Holiday
            </div>
          </div>
        </div>

        <!-- Stats & History Section -->
        <div class="right-section">
          <!-- Stats Cards -->
          <div class="stats-grid">
            <div class="stat-card green">
              <div class="stat-icon">
                <i class="bi bi-check-circle-fill"></i>
              </div>
              <div class="stat-content">
                <span class="stat-value">{{ summary.present || "-"}}</span>
                <span class="stat-label">Present</span>
                <span class="stat-percentage">{{ summary.percentage || "-" }}%</span>
              </div>
            </div>

            <div class="stat-card red">
              <div class="stat-icon">
                <i class="bi bi-x-circle-fill"></i>
              </div>
              <div class="stat-content">
                <span class="stat-value">{{ summary.absent || "-" }}</span>
                <span class="stat-label">Absent</span>
                
              </div>
            </div>

            <div class="stat-card orange">
              <div class="stat-icon">
                <i class="bi bi-clock-fill"></i>
              </div>
              <div class="stat-content">
                <span class="stat-value">{{ summary.halfday || "-" }}</span>
                <span class="stat-label">Late</span>
                
              </div>
            </div>

            <div class="stat-card blue">
              <div class="stat-icon">
                <i class="bi bi-calendar3"></i>
              </div>
              <div class="stat-content">
  <span class="stat-value">{{ totalDaysInMonth }}</span>
  <span class="stat-label">Total Days</span>
  <span class="stat-percentage">100%</span>
</div>
            </div>
          </div>

          <!-- Attendance History -->
          <div class="history-card">
            <div class="history-header">
              <h3>Attendance History</h3>
              
            </div>

            <div v-if="attendance.length === 0" class="empty-state">
              <i class="bi bi-inbox"></i>
              <p>No attendance records found</p>
            </div>

            <div v-else class="history-list">
              <div 
                v-for="item in attendance.slice(0, 7)" 
                :key="item.date"
                class="history-item"
              >
                <div class="history-left">
                  <div class="date-circle">
                    <span class="day-number">{{ getDayNumber(item.date) }}</span>
                    <span class="day-name">{{ getDayName(item.date) }}</span>
                  </div>
                  <div class="history-details">
                    <p class="month-year">{{ getMonthYear(item.date) }}</p>
                    <!-- <p class="time">{{ item.time || '—' }}</p> -->
                  </div>
                </div>
                <div class="status-badge" :class="getStatusClass(item.status)">
                  {{ item.status }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>

  <script setup>
  import { ref, computed, onMounted } from "vue";
  import apiFetch from "../config/apiClient";

  const attendance = ref([]);

  const summary = ref({
    present: 0,
    absent: 0,
    halfday: 0,
    percentage: 0
  });

  const today = new Date();
  const currentMonth = ref(today.getMonth());
  const currentYear = ref(today.getFullYear());

  const weekNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const monthName = computed(() => monthNames[currentMonth.value]);

  const previousMonth = () => {
    if (currentMonth.value === 0) {
      currentMonth.value = 11;
      currentYear.value--;
    } else {
      currentMonth.value--;
    }
  };

  const nextMonth = () => {
    if (currentMonth.value === 11) {
      currentMonth.value = 0;
      currentYear.value++;
    } else {
      currentMonth.value++;
    }
  };

  const getDayNumber = (dateStr) => {
    const date = new Date(dateStr);
    return date.getDate();
  };

  const getDayName = (dateStr) => {
    const date = new Date(dateStr);
    return weekNames[date.getDay()];
  };

  const getMonthYear = (dateStr) => {
    const date = new Date(dateStr);
    return monthNames[date.getMonth()] + ' ' + date.getFullYear();
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case "present": return "present";
      case "absent": return "absent";
      case "half day":
      case "first-half":
      case "second-half": return "late";
      case "holiday": return "holiday";
      default: return "";
    }
  };

  const getStatus = (dateString) => {
    const item = attendance.value.find(x => x.date === dateString);
    if (!item) return { type: "", label: "" };

    switch (item.status.toLowerCase()) {
      case "present": return { type: "present", label: "" };
      case "absent": return { type: "absent", label: "" };
      case "half day": 
      case "first-half": 
      case "second-half": return { type: "halfday", label: "" };
      case "holiday": return { type: "holiday", label: "" };
      default: return { type: "", label: "" };
    }
  };

  const calendarDays = computed(() => {
    const days = [];
    const firstDay = new Date(currentYear.value, currentMonth.value, 1).getDay();
    const totalDays = new Date(currentYear.value, currentMonth.value + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      days.push({ key: "e" + i, date: null });
    }

    for (let i = 1; i <= totalDays; i++) {
      const date = new Date(currentYear.value, currentMonth.value, i);
      const formatted = 
        date.getFullYear() + 
        "-" + 
        String(date.getMonth() + 1).padStart(2, "0") + 
        "-" + 
        String(date.getDate()).padStart(2, "0");
      const status = getStatus(formatted);
      
      days.push({
        key: formatted,
        date: formatted,
        day: i,
        type: status.type
      });
    }

    return days;
  });
  const totalDaysInMonth = computed(() => {
  return new Date(currentYear.value, currentMonth.value + 1, 0).getDate();
});




  const loadAttendance = async () => {
    try {

        const response = await apiFetch("attendance/get_attendance.php", {
            method: "POST"
        });

        const result = await response.json();

        if (result.success) {
            attendance.value = result.attendance;
            summary.value = result.summary;
        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error(error);
    }
};

  onMounted(() => {
    loadAttendance();
  });
  </script>

  <style scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }

  .attendance-page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px 24px 40px;
    background: #f5f7fc;
    min-height: 100vh;
  }

  /* Back Button */
  .back-button {
    margin-bottom: 24px;
  }

  .back-button button {
    background: none;
    border: none;
    color: #2563eb;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 0;
    transition: 0.2s;
  }

  .back-button button:hover {
    color: #1d4ed8;
  }

  .back-button button i {
    font-size: 18px;
  }

  /* Content Wrapper - Desktop Grid */
  .content-wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    align-items: start;
  }

  /* Calendar Card */
  .calendar-card {
    background: #ffffff;
    border-radius: 20px;
    padding: 28px 24px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  }

  .calendar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .calendar-header h2 {
    font-size: 20px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0;
  }

  .nav-btn {
    width: 36px;
    height: 36px;
    border: none;
    background: #f0f4ff;
    border-radius: 10px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #4a6cf7;
    font-size: 18px;
    transition: 0.2s;
  }

  .nav-btn:hover {
    background: #2563eb;
    color: #fff;
  }

  /* Week Row */
  .week-row {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 4px;
    margin-bottom: 12px;
  }

  .week-day {
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    color: #8b9bb5;
    padding: 6px 0;
  }

  /* Calendar Grid */
  .calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
  }

  .day-cell {
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    background: transparent;
    transition: 0.2s;
  }

  .day-cell.empty {
    visibility: hidden;
  }

  .day-number {
    font-size: 14px;
    font-weight: 500;
    color: #1a1a2e;
  }

  /* Status Colors */
  .day-cell.present {
    background: #22c55e;
  }

  .day-cell.present .day-number {
    color: #fff;
  }

  .day-cell.absent {
    background: #ef4444;
  }

  .day-cell.absent .day-number {
    color: #fff;
  }

  .day-cell.late {
    background: #f59e0b;
  }

  .day-cell.late .day-number {
    color: #fff;
  }

  .day-cell.holiday {
    background: #e5e7eb;
  }

  .day-cell.holiday .day-number {
    color: #6b7280;
  }

  /* Legend */
  .legend {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid #f0f2f7;
    flex-wrap: wrap;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #6b7a8f;
    font-weight: 500;
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    display: inline-block;
  }

  .present-dot { background: #22c55e; }
  .absent-dot { background: #ef4444; }
  .late-dot { background: #f59e0b; }
  .holiday-dot { background: #e5e7eb; }

  /* Right Section */
  .right-section {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  /* Stats Grid */
  .stats-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .stat-card {
    background: #ffffff;
    border-radius: 16px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
    transition: 0.3s;
  }

  .stat-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  }

  .stat-icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    color: #fff;
    flex-shrink: 0;
  }

  .stat-card.green .stat-icon { background: #22c55e; }
  .stat-card.red .stat-icon { background: #ef4444; }
  .stat-card.orange .stat-icon { background: #f59e0b; }
  .stat-card.blue .stat-icon { background: #2563eb; }

  .stat-content {
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .stat-value {
    font-size: 28px;
    font-weight: 800;
    color: #1a1a2e;
    line-height: 1.2;
  }

  .stat-label {
    font-size: 13px;
    color: #6b7a8f;
    font-weight: 500;
  }

  .stat-percentage {
    font-size: 14px;
    font-weight: 700;
    color: #1a1a2e;
    margin-top: 2px;
  }

  .stat-card.green .stat-percentage { color: #22c55e; }
  .stat-card.red .stat-percentage { color: #ef4444; }
  .stat-card.orange .stat-percentage { color: #f59e0b; }
  .stat-card.blue .stat-percentage { color: #2563eb; }

  /* History Card */
  .history-card {
    background: #ffffff;
    border-radius: 20px;
    padding: 24px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  }

  .history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .history-header h3 {
    font-size: 18px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0;
  }

  .view-all-btn {
    background: none;
    border: none;
    color: #4a6cf7;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    transition: 0.2s;
  }

  .view-all-btn:hover {
    color: #1d4ed8;
  }

  .view-all-btn i {
    font-size: 14px;
  }

  /* Empty State */
  .empty-state {
    text-align: center;
    padding: 40px 20px;
    color: #8b9bb5;
  }

  .empty-state i {
    font-size: 40px;
    display: block;
    margin-bottom: 12px;
  }

  .empty-state p {
    font-size: 14px;
    margin: 0;
  }

  /* History List */
  .history-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .history-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    background: #f8faff;
    border-radius: 14px;
    transition: 0.2s;
  }

  .history-item:hover {
    background: #f0f6ff;
  }

  .history-left {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .date-circle {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 44px;
  }

  .date-circle .day-number {
    font-size: 20px;
    font-weight: 700;
    color: #1a1a2e;
    line-height: 1.2;
  }

  .date-circle .day-name {
    font-size: 10px;
    font-weight: 600;
    color: #8b9bb5;
    text-transform: uppercase;
  }

  .history-details {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .history-details .month-year {
    font-size: 14px;
    font-weight: 600;
    color: #1a1a2e;
    margin: 0;
  }

  .history-details .time {
    font-size: 12px;
    color: #8b9bb5;
    margin: 0;
  }

  .status-badge {
    padding: 4px 16px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    color: #fff;
    white-space: nowrap;
  }

  .status-badge.present {
    background: #22c55e;
  }

  .status-badge.absent {
    background: #ef4444;
  }

  .status-badge.late {
    background: #f59e0b;
  }

  .status-badge.holiday {
    background: #9ca3af;
  }

  /* Responsive - Tablet */
  @media (max-width: 992px) {
    .content-wrapper {
      grid-template-columns: 1fr;
    }

    .attendance-page {
      padding: 16px;
      max-width: 100%;
    }

    .stats-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  /* Responsive - Mobile */
  @media (max-width: 768px) {
    .attendance-page {
      padding: 0 12px;
    }

    .content-wrapper {
      gap: 16px;
    }

    .calendar-card {
      padding: 20px 16px;
    }

    .calendar-header h2 {
      font-size: 18px;
    }

    .day-number {
      font-size: 12px;
    }

    .stats-grid {
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .stat-card {
      padding: 16px;
      gap: 12px;
    }

    .stat-icon {
      width: 44px;
      height: 44px;
      font-size: 20px;
    }

    .stat-value {
      font-size: 22px;
    }

    .stat-percentage {
      font-size: 12px;
    }

    .history-card {
      padding: 16px;
    }

    .history-item {
      padding: 10px 12px;
    }

    .date-circle .day-number {
      font-size: 17px;
    }

    .history-details .month-year {
      font-size: 13px;
    }

    .status-badge {
      font-size: 11px;
      padding: 3px 12px;
    }

    .legend {
      gap: 12px;
    }

    .legend-item {
      font-size: 11px;
    }
  }

  @media (max-width: 420px) {
    .stats-grid {
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .stat-card {
      padding: 12px;
      /* flex-direction: column; */
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
    }

    .stat-icon {
      width: 36px;
      height: 36px;
      font-size: 16px;
    }

    .stat-value {
      font-size: 20px;
    }

    .stat-label {
      font-size: 11px;
    }

    .history-item {
      /* flex-direction: column; */
      align-items: flex-start;
      gap: 8px;
    }

    .status-badge {
      align-self: flex-start;
    }
  }
  </style>