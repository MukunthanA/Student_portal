<template>
  <div class="notice-page">
    <!-- Header summary card -->
    <div class="summary-card">
      <div class="summary-left">
        <div class="icon-badge">
          <IconMegaphone />
        </div>
        <div class="summary-text">
          <span class="summary-title">Notice Board</span>
          <span class="summary-sub">Stay updated with school announcements</span>
        </div>
      </div>
      <div class="summary-count" v-if="!loading && !errorMsg">
        {{ notices.length }} {{ notices.length === 1 ? 'Notice' : 'Notices' }}
      </div>
    </div>

    <!-- Section label -->
    <div class="section-label">
      <IconMegaphoneSmall class="section-icon" />
      <span>Announcements</span>
    </div>

    <!-- States -->
    <div v-if="loading" class="state-msg">Loading notices…</div>
    <div v-else-if="errorMsg" class="state-msg error">{{ errorMsg }}</div>
    <div v-else-if="notices.length === 0" class="state-msg">No announcements right now.</div>

    <!-- Notice list -->
    <div v-else class="notice-list">
      <div class="notice-card" v-for="item in sortedNotices" :key="item.id">
        <div class="notice-top">
          <div class="notice-icon" :class="`notice-icon--${item.priority_tier}`">
            <component :is="iconFor(item.icon)" />
          </div>
          <div class="notice-headline">
            <span class="notice-title">{{ item.title }}</span>
            <div class="notice-tags">
              <span class="tag tag--priority" :class="`tag--${item.priority_tier}`">{{ item.priority }}</span>
              <span class="tag tag--category" v-if="item.category">{{ item.category }}</span>
            </div>
          </div>
          <div class="notice-date-wrap">
            <span class="notice-date">{{ item.announcement_date_label }}</span>
            <span
              class="date-status"
              :class="`date-status--${dateStatus(item).type}`"
              v-if="dateStatus(item).label"
            >
              {{ dateStatus(item).label }}
            </span>
          </div>
        </div>

        <p class="notice-content">{{ item.content }}</p>

        <div class="notice-attachments" v-if="item.attachments && item.attachments.length">
          <a
            v-for="(file, idx) in item.attachments"
            :key="idx"
            :href="file"
            target="_blank"
            rel="noopener"
            class="attachment-link"
          >
            <IconPaperclip />
            Attachment {{ idx + 1 }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, h } from 'vue'
import apiFetch from "../config/apiClient";



const notices = ref([])
const loading = ref(true)
const errorMsg = ref('')

async function loadNotices() {

    loading.value = true;
    errorMsg.value = "";

    try {

        const response = await apiFetch(
            "announcement/get_notices.php",
            {
                method: "GET"
            }
        );

        const result = await response.json();

        console.log("Notice API:", result);

        if (result.success) {

            notices.value = result.notices || [];

        } else {

            notices.value = [];

            errorMsg.value =
                result.message ||
                "Could not load notices";

            if (
                result.message === "Token Missing" ||
                result.message === "Invalid Token" ||
                result.message === "Student not found"
            ) {

                localStorage.removeItem("student");
                localStorage.removeItem("student_token");
                localStorage.removeItem("student_id");

                window.location.href = "/login";
            }

        }

    } catch (err) {

        console.error("Notice API Error:", err);

        notices.value = [];

        errorMsg.value = "Unable to connect to server.";

    } finally {

        loading.value = false;

    }

}

onMounted(loadNotices)

/* -------------------------------------------------------------------
   Date status (Today / In X days / Ended X days ago)
   -------------------------------------------------------------------
   Tries a handful of common raw-date field names first (in case the
   backend already sends one alongside the pre-formatted
   `announcement_date_label`), and falls back to parsing the label
   itself. If nothing parses, the badge is simply not shown, so this
   never breaks existing notices that don't carry a date field.
------------------------------------------------------------------- */
function parseNoticeDate(item) {
  const raw =
    item.announcement_date ||
    item.date ||
    item.notice_date ||
    item.created_at ||
    item.announcement_date_label

  if (!raw) return null

  const d = new Date(raw)

  return isNaN(d.getTime()) ? null : d
}

function dateStatus(item) {
  const d = parseNoticeDate(item)

  if (!d) return { type: 'unknown', label: '' }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const target = new Date(d)
  target.setHours(0, 0, 0, 0)

  const diffDays = Math.round((target - today) / 86400000)

  if (diffDays === 0) {
    return { type: 'today', label: 'Today' }
  }

  if (diffDays > 0) {
    return {
      type: 'future',
      label: diffDays === 1 ? 'In 1 day' : `In ${diffDays} days`,
    }
  }

  const past = Math.abs(diffDays)

  return {
    type: 'past',
    label: past === 1 ? 'Ended 1 day ago' : `Ended ${past} days ago`,
  }
}

/* -------------------------------------------------------------------
   Sorting: high priority notices float to the top. Once a notice's
   date has passed (status "past"), it drops to the bottom regardless
   of priority. Everything else keeps its original order.
------------------------------------------------------------------- */
function priorityWeight(tier) {
  const order = { red: 0, amber: 1, green: 2 }
  return order[tier] ?? 3
}

const sortedNotices = computed(() => {
  return notices.value
    .map((item, index) => ({ item, index, status: dateStatus(item) }))
    .sort((a, b) => {
      const aExpired = a.status.type === 'past' ? 1 : 0
      const bExpired = b.status.type === 'past' ? 1 : 0

      if (aExpired !== bExpired) return aExpired - bExpired

      const priorityDiff = priorityWeight(a.item.priority_tier) - priorityWeight(b.item.priority_tier)
      if (priorityDiff !== 0) return priorityDiff

      return a.index - b.index
    })
    .map((entry) => entry.item)
})

/* ---- tiny inline icon set (no external icon library required) ---- */
const svg = (paths, attrs = {}) =>
  h(
    'svg',
    { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, ...attrs },
    paths.map((d) => h('path', { d }))
  )

const IconMegaphone = () => svg(['m3 11 18-5v12L3 14v-3Z', 'M8 14v4a2 2 0 0 0 2 2h1'], { width: 22, height: 22 })
const IconMegaphoneSmall = () => svg(['m3 11 18-5v12L3 14v-3Z', 'M8 14v4a2 2 0 0 0 2 2h1'], { width: 16, height: 16 })
const IconPaperclip = () => svg(['M21.4 11.5 12.4 20.5a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8'], { width: 14, height: 14 })
const IconBus = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('rect', { x: 3, y: 4, width: 18, height: 12, rx: 2 }),
    h('path', { d: 'M3 11h18M7 16v2M17 16v2' }),
    h('circle', { cx: 7.5, cy: 18.5, r: 1.2 }),
    h('circle', { cx: 16.5, cy: 18.5, r: 1.2 }),
  ])
const IconClass = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
    h('path', { d: 'M4 4h9a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Z' }),
    h('path', { d: 'M16 4h4v16h-4' }),
  ])

const ICONS = {
  bus: IconBus,
  class: IconClass,
  megaphone: IconMegaphone,
}
function iconFor(key) {
  return ICONS[key] || IconMegaphone
}
</script>

<style scoped>
.notice-page {
  /* max-width: 800px; */
  margin: 0 auto;
  padding: 16px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: #1e2a3a;
}

.summary-card {
  display: flex;
  align-items: center;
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

.summary-count {
  font-size: 13px;
  font-weight: 700;
  color: #1a56db;
  background: #eaf1fd;
  padding: 6px 12px;
  border-radius: 999px;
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

.notice-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notice-card {
  background: #fff;
  border: 1px solid #f0f2f6;
  border-radius: 14px;
  padding: 16px;
}

.notice-top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.notice-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.notice-icon--red   { background: #fde2e2; color: #d9534f; }
.notice-icon--amber { background: #fdf1dd; color: #d69614; }
.notice-icon--green { background: #e4f7ea; color: #16a34a; }

.notice-headline {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.notice-title {
  font-weight: 700;
  font-size: 15px;
  color: #16233c;
}
.notice-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.tag {
  font-size: 11.5px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
}
.tag--category {
  background: #eef1f6;
  color: #6b7688;
}
.tag--red   { background: #fde2e2; color: #d9534f; }
.tag--amber { background: #fdf1dd; color: #d69614; }
.tag--green { background: #e4f7ea; color: #16a34a; }

.notice-date {
  font-size: 12px;
  color: #8a94a6;
  white-space: nowrap;
  flex-shrink: 0;
}

/* -------------------------------------------------------------------
   New: date status wrapper + badge (Today / In X days / Ended)
   Only new rules added below — nothing above this point was touched.
------------------------------------------------------------------- */
.notice-date-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
}

.date-status {
  font-size: 10.5px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  white-space: nowrap;
  letter-spacing: .2px;
}

.date-status--today {
  color: #fff;
  background: linear-gradient(135deg, #1a56db, #3b82f6);
  box-shadow: 0 2px 8px rgba(26, 86, 219, 0.4);
  animation: pulse-today 2s ease-in-out infinite;
}

.date-status--future {
  background: #eaf1fd;
  color: #1a56db;
}

.date-status--past {
  background: #f1f2f5;
  color: #8a94a6;
}

@keyframes pulse-today {
  0%, 100% { box-shadow: 0 2px 8px rgba(26, 86, 219, 0.4); }
  50% { box-shadow: 0 2px 12px rgba(26, 86, 219, 0.65); }
}

.notice-content {
  margin: 12px 0 0;
  font-size: 13.5px;
  color: #4c5a70;
  line-height: 1.6;
}

.notice-attachments {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
}
.attachment-link {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: #1a56db;
  background: #eaf1fd;
  padding: 6px 12px;
  border-radius: 8px;
  text-decoration: none;
}
</style>