<template>
  <div class="feedback-page">
    <div class="page-header">
      <div class="header-icon">
        <i class="bi bi-chat-square-heart-fill"></i>
      </div>
      <div>
        <h1>Parent Feedback</h1>
        <p>Write your feedback message for the class teacher and school admin.</p>
      </div>
    </div>

    <!-- Send Feedback Form (Message Only) -->
    <section class="card form-card">
      <form @submit.prevent="submitFeedback" class="feedback-form">
        <div class="form-group">
          <label for="fb-message">Feedback Message *</label>
          <textarea
            id="fb-message"
            v-model="message"
            rows="4"
            maxlength="1500"
            required
            placeholder="Write your feedback here..."
          ></textarea>
        </div>

        <p v-if="notice.message" class="notice" :class="notice.type">
          <i :class="notice.type === 'success' ? 'bi bi-check-circle-fill' : 'bi bi-exclamation-circle-fill'"></i>
          {{ notice.message }}
        </p>

        <div class="form-actions">
          <button type="submit" class="btn-submit" :disabled="submitting">
            <i :class="submitting ? 'bi bi-arrow-repeat spin' : 'bi bi-send-fill'"></i>
            {{ submitting ? 'Submitting...' : 'Submit Feedback' }}
          </button>
        </div>
      </form>
    </section>

    <!-- Posted Feedback Messages -->
    <section class="card history-card">
      <div class="history-top">
        <h2><i class="bi bi-clock-history"></i> Posted Feedback</h2>
        <span class="count-pill">{{ feedbacks.length }}</span>
      </div>

      <div v-if="loading" class="state-box">Loading feedback...</div>

      <div v-else-if="feedbacks.length === 0" class="state-box">
        <i class="bi bi-chat-dots"></i>
        <p>No feedback posted yet.</p>
      </div>

      <div v-else class="feedback-list">
        <article v-for="item in feedbacks" :key="item.id || item.created_at" class="feedback-item">
          <p class="item-message">{{ item.message }}</p>
          <span class="item-date">{{ formatDate(item.created_at) }}</span>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import apiFetch from "../config/apiClient";

const message = ref("");
const feedbacks = ref([]);
const loading = ref(true);
const submitting = ref(false);
const notice = ref({ type: "", message: "" });

function formatDate(raw) {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return String(raw);
  return d.toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

async function loadFeedbacks() {
  loading.value = true;
  try {
    const res = await apiFetch("student/get_feedback.php", { method: "GET" });
    const data = await res.json();
    if (data.success && Array.isArray(data.feedbacks)) {
      feedbacks.value = data.feedbacks;
    } else {
      feedbacks.value = [];
    }
  } catch (err) {
    console.error("Failed to load feedbacks:", err);
  } finally {
    loading.value = false;
  }
}

async function submitFeedback() {
  const msg = message.value.trim();
  if (!msg) {
    notice.value = { type: "error", message: "Please enter your feedback message." };
    return;
  }

  submitting.value = true;
  notice.value = { type: "", message: "" };

  try {
    const res = await apiFetch("student/submit_feedback.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg })
    });
    const data = await res.json();

    if (data.success) {
      notice.value = { type: "success", message: data.message || "Feedback submitted successfully!" };
      feedbacks.value = Array.isArray(data.feedbacks) ? data.feedbacks : feedbacks.value;
      message.value = "";
    } else {
      notice.value = { type: "error", message: data.message || "Failed to submit feedback." };
    }
  } catch (err) {
    console.error("Failed to submit feedback:", err);
    notice.value = { type: "error", message: "Server error. Please try again." };
  } finally {
    submitting.value = false;
  }
}

onMounted(() => {
  loadFeedbacks();
});
</script>

<style scoped>
.feedback-page {
  max-width: 920px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  font-family: Inter, system-ui, sans-serif;
}

.page-header {
  background: #ffffff;
  border-radius: 18px;
  padding: 18px 22px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
}

.header-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}

.page-header h1 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
}

.page-header p {
  margin: 4px 0 0;
  font-size: 0.84rem;
  color: #64748b;
}

.card {
  background: #ffffff;
  border-radius: 18px;
  padding: 20px 22px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
}

.feedback-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-group label {
  display: block;
  font-size: 0.86rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 8px;
}

.feedback-form textarea {
  width: 100%;
  border: 1.5px solid #cbd5e1;
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 0.9rem;
  font-family: inherit;
  outline: none;
  box-sizing: border-box;
  resize: vertical;
}

.feedback-form textarea:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
}

.notice {
  margin: 0;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 0.84rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.notice.success {
  background: #dcfce7;
  color: #15803d;
}

.notice.error {
  background: #fee2e2;
  color: #b91c1c;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
}

.btn-submit {
  border: none;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  padding: 10px 20px;
  border-radius: 12px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.btn-submit:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.history-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.history-top h2 {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.count-pill {
  background: #eff6ff;
  color: #1d4ed8;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
}

.state-box {
  text-align: center;
  padding: 28px 16px;
  color: #64748b;
  font-size: 0.88rem;
}

.state-box i {
  font-size: 28px;
  color: #cbd5e1;
  display: block;
  margin-bottom: 8px;
}

.feedback-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.feedback-item {
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 14px 16px;
  background: #f8fafc;
}

.item-message {
  margin: 0 0 6px;
  font-size: 0.9rem;
  line-height: 1.5;
  color: #1e293b;
  white-space: pre-wrap;
}

.item-date {
  font-size: 0.75rem;
  color: #64748b;
}

.spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
