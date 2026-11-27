<template>
  <div class="profile-wrapper">

    <!-- ================= Mobile Top Bar ================= -->
    

    <div class="profile-page">

      <!-- ================= Loading ================= -->
      <div v-if="loading" class="skeleton-card"></div>

      <!-- ================= Error ================= -->
      <div v-else-if="!student" class="empty-state">
        <i class="bi bi-person-x empty-icon"></i>
        <h3>Couldn't load profile</h3>
        <p>Please try again or log in again.</p>
      </div>

      <template v-else>

        <div class="content-columns">

          <!-- ============ Left Column ============ -->
          <div class="main-column">

            <!-- Profile Card -->
            <div class="profile-card">
              <img
                v-if="student.image || student.photo"
                class="avatar-img"
                :src="student.image || student.photo"
              />
              <div v-else class="avatar-fallback">
                {{ getInitials(student.name) }}
              </div>

              <div class="profile-details">
                <h2>{{ student.name || 'Student Name' }}</h2>
                <p class="grade-line">
  {{ student.grade_value || student.class || student.class_name || student.grade || 'Class' }}
  - {{ student.section || '-' }}
</p>
                <p class="school-line">{{ student.school_name || student.school || 'School' }}</p>
                <p class="roll-line">Roll No: {{ student.roll_no || student.roll_number || 'N/A' }}</p>
              </div>
            </div>

            <!-- Student Information -->
            <div class="info-section">
              <div class="info-heading">
                <i class="bi bi-person section-title-icon"></i>
                <h3>Student Information</h3>
              </div>

              <div class="info-list">
                <div class="info-row" v-for="field in infoFields" :key="field.label">
                  <div class="info-row-left">
                    <span class="info-icon" :style="{ background: field.bg, color: field.color }">
                      <i :class="['bi', field.icon]"></i>
                    </span>
                    <span class="info-label">{{ field.label }}</span>
                  </div>
                  <span class="info-value">{{ field.value }}</span>
                </div>
              </div>
            </div>

          </div>

          <!-- ============ Right Column ============ -->
          <div class="side-column">

            <h3 class="side-heading">Quick Actions</h3>

            <div class="quick-actions-grid">
              <button class="quick-action-card green" @click="openPasswordModal">
                <span class="quick-action-icon">
                  <i class="bi bi-shield-lock-fill"></i>
                </span>
                <span class="quick-action-text">
                  <strong>Change Password</strong>
                  <small>Update your account password</small>
                </span>
                <i class="bi bi-chevron-right quick-action-arrow"></i>
              </button>

              <button class="quick-action-card orange" @click="goToHelp">
                <span class="quick-action-icon">
                  <i class="bi bi-question-circle-fill"></i>
                </span>
                <span class="quick-action-text">
                  <strong>Help &amp; Support</strong>
                  <small>Get help and support</small>
                </span>
                <i class="bi bi-chevron-right quick-action-arrow"></i>
              </button>
            </div>

            <h3 class="side-heading">App Information</h3>

            <div class="app-info-list">
              <button
                class="app-info-row"
                v-for="item in appInfoItems"
                :key="item.label"
                @click="item.action"
              >
                <span class="app-info-left">
                  <i :class="['bi', item.icon]"></i>
                  <span>{{ item.label }}</span>
                </span>
                <i class="bi bi-chevron-right"></i>
              </button>
            </div>

          </div>

        </div>

        <!-- Logout -->
        <button class="logout-btn" @click="logout">
          <i class="bi bi-box-arrow-right"></i> Logout
        </button>

      </template>

    </div>

    <!-- ================= Mobile Bottom Nav ================= -->
  

  </div>

  <!-- ================= Change Password Modal ================= -->

<div
  v-if="showPasswordModal"
  class="password-modal-overlay"
  @click.self="closePasswordModal"
>
  <div class="password-modal">

    <!-- Header -->
    <div class="password-modal-header">

      <div class="password-modal-title">
        <div class="password-modal-icon">
          <i class="bi bi-shield-lock-fill"></i>
        </div>

        <div>
          <h3>Change Password</h3>
          <p>Update your account password</p>
        </div>
      </div>

      <button
        type="button"
        class="password-modal-close"
        @click="closePasswordModal"
      >
        <i class="bi bi-x-lg"></i>
      </button>

    </div>


    <!-- Success Message -->
    <div
      v-if="passwordSuccess"
      class="password-success-message"
    >
      <i class="bi bi-check-circle-fill"></i>

      <span>
        {{ passwordSuccess }}
      </span>
    </div>


    <!-- Error Message -->
    <div
      v-if="passwordError"
      class="password-error-message"
    >
      <i class="bi bi-exclamation-circle-fill"></i>

      <span>
        {{ passwordError }}
      </span>
    </div>


    <!-- Current Password -->

    <div class="password-form-group">

      <label>
        Current Password
      </label>

      <div class="password-input-wrapper">

        <i class="bi bi-lock input-icon"></i>

        <input
          v-model="passwordForm.current_password"
          :type="showCurrentPassword ? 'text' : 'password'"
          placeholder="Enter current password"
          autocomplete="current-password"
        />

        <button
          type="button"
          class="password-eye-btn"
          @click="showCurrentPassword = !showCurrentPassword"
        >
          <i
            :class="
              showCurrentPassword
                ? 'bi bi-eye-slash'
                : 'bi bi-eye'
            "
          ></i>
        </button>

      </div>

    </div>


    <!-- New Password -->

    <div class="password-form-group">

      <label>
        New Password
      </label>

      <div class="password-input-wrapper">

        <i class="bi bi-key input-icon"></i>

        <input
          v-model="passwordForm.new_password"
          :type="showNewPassword ? 'text' : 'password'"
          placeholder="Enter new password"
          autocomplete="new-password"
        />

        <button
          type="button"
          class="password-eye-btn"
          @click="showNewPassword = !showNewPassword"
        >
          <i
            :class="
              showNewPassword
                ? 'bi bi-eye-slash'
                : 'bi bi-eye'
            "
          ></i>
        </button>

      </div>

      <small class="password-hint">
        Password must contain at least 6 characters.
      </small>

    </div>


    <!-- Confirm Password -->

    <div class="password-form-group">

      <label>
        Confirm New Password
      </label>

      <div class="password-input-wrapper">

        <i class="bi bi-shield-check input-icon"></i>

        <input
          v-model="passwordForm.confirm_password"
          :type="showConfirmPassword ? 'text' : 'password'"
          placeholder="Confirm new password"
          autocomplete="new-password"
          @keyup.enter="changePassword"
        />

        <button
          type="button"
          class="password-eye-btn"
          @click="showConfirmPassword = !showConfirmPassword"
        >
          <i
            :class="
              showConfirmPassword
                ? 'bi bi-eye-slash'
                : 'bi bi-eye'
            "
          ></i>
        </button>

      </div>

    </div>


    <!-- Footer -->

    <div class="password-modal-footer">

      <button
        type="button"
        class="password-cancel-btn"
        @click="closePasswordModal"
        :disabled="passwordUpdating"
      >
        Cancel
      </button>

      <button
        type="button"
        class="password-update-btn"
        @click="changePassword"
        :disabled="passwordUpdating"
      >

        <span
          v-if="passwordUpdating"
          class="password-spinner"
        ></span>

        <i
          v-else
          class="bi bi-shield-check"
        ></i>

        {{
          passwordUpdating
            ? "Updating..."
            : "Update Password"
        }}

      </button>

    </div>

  </div>
</div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import apiFetch from "../config/apiClient";

const router = useRouter();
const student = ref(null);
const loading = ref(false);
const notificationCount = ref(3);
// =====================================================
// Change Password
// =====================================================

const showPasswordModal = ref(false);

const passwordUpdating = ref(false);

const passwordError = ref("");

const passwordSuccess = ref("");

const showCurrentPassword = ref(false);
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);

const passwordForm = ref({
  current_password: "",
  new_password: "",
  confirm_password: ""
});

/* =====================================================
   Fetch profile via the provided token-based API
===================================================== */
const loadProfile = async () => {

    loading.value = true;

    try {

        const response = await apiFetch(
            "student/get_student.php",
            {
                method: "GET"
            }
        );

        const result = await response.json();

        console.log("Profile API:", result);

        if (result.success) {

            student.value = result.student || {};

            localStorage.setItem(
                "student",
                JSON.stringify(student.value)
            );

        } else {

            console.log(result.message);

            student.value = null;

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

        console.error("Profile API Error:", err);

        student.value = null;

    } finally {

        loading.value = false;

    }

};

/* =====================================================
   UI helpers
===================================================== */
const getInitials = (name) => {
  if (!name) return "S";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

const formatDate = (value) => {
  if (!value) return "N/A";
  const d = new Date(value);
  if (isNaN(d)) return value;
  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleDateString("en", { month: "short" });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
};

// Maps the raw student row into the display rows shown in
// "Student Information", tolerating a few possible column-name variants.
const infoFields = computed(() => {
  if (!student.value) return [];
  const s = student.value;

  return [
    {
      label: "Date of Birth",
      value: formatDate(s.date_of_birth || s.dob),
      icon: "bi-calendar-event",
      bg: "#DBEAFE",
      color: "#2563EB",
    },
    {
      label: "Gender",
      value: s.gender || "N/A",
      icon: "bi-gender-ambiguous",
      bg: "#DCFCE7",
      color: "#16A34A",
    },
    {
      label: "Blood Group",
      value: s.blood_group || "N/A",
      icon: "bi-droplet-fill",
      bg: "#FEE2E2",
      color: "#DC2626",
    },
    {
      label: "Mobile Number",
      value: s.student_phone || s.mother_phone || s.father_phone || "N/A",
      icon: "bi-telephone-fill",
      bg: "#EDE9FE",
      color: "#7C3AED",
    },
    {
      label: "Email Address",
      value: s.student_email || "N/A",
      icon: "bi-envelope-fill",
      bg: "#FFEDD5",
      color: "#F97316",
    },
    {
      label: "Address",
      value: s.address || "N/A",
      icon: "bi-geo-alt-fill",
      bg: "#DBEAFE",
      color: "#2563EB",
    },
  ];
});

const appInfoItems = [
  { label: "Privacy Policy", icon: "bi-file-earmark-text", action: () => router.push("/PrivacyPolicy") },
  { label: "Terms & Conditions", icon: "bi-shield-check", action: () => router.push("/TermsConditions") },
  { label: "About App", icon: "bi-info-circle", action: () => router.push("/AboutApp") },
];

const openPasswordModal = () => {

  passwordError.value = "";
  passwordSuccess.value = "";

  passwordForm.value = {
    current_password: "",
    new_password: "",
    confirm_password: ""
  };

  showCurrentPassword.value = false;
  showNewPassword.value = false;
  showConfirmPassword.value = false;

  showPasswordModal.value = true;
};


const closePasswordModal = () => {

  if (passwordUpdating.value) {
    return;
  }

  showPasswordModal.value = false;

  passwordError.value = "";
  passwordSuccess.value = "";

  passwordForm.value = {
    current_password: "",
    new_password: "",
    confirm_password: ""
  };
};
const changePassword = async () => {

  passwordError.value = "";
  passwordSuccess.value = "";


  // ============================================
  // Validation
  // ============================================

  if (!passwordForm.value.current_password) {

    passwordError.value =
      "Please enter your current password.";

    return;
  }


  if (!passwordForm.value.new_password) {

    passwordError.value =
      "Please enter a new password.";

    return;
  }


  if (passwordForm.value.new_password.length < 6) {

    passwordError.value =
      "New password must contain at least 6 characters.";

    return;
  }


  if (
    passwordForm.value.new_password !==
    passwordForm.value.confirm_password
  ) {

    passwordError.value =
      "New password and confirm password do not match.";

    return;
  }


  if (
    passwordForm.value.current_password ===
    passwordForm.value.new_password
  ) {

    passwordError.value =
      "New password must be different from current password.";

    return;
  }


  passwordUpdating.value = true;


  try {

    const response = await apiFetch(
      "student/change_password.php",
      {
        method: "POST",

        body: JSON.stringify({
          current_password:
            passwordForm.value.current_password,

          new_password:
            passwordForm.value.new_password,

          confirm_password:
            passwordForm.value.confirm_password
        })
      }
    );


    const result = await response.json();

    console.log(
      "CHANGE PASSWORD RESPONSE:",
      result
    );


    if (result.success) {

      passwordSuccess.value =
        result.message ||
        "Password changed successfully.";


      passwordForm.value = {
        current_password: "",
        new_password: "",
        confirm_password: ""
      };


      // Close automatically
      setTimeout(() => {

        showPasswordModal.value = false;

        passwordSuccess.value = "";

      }, 1500);


    } else {

      passwordError.value =
        result.message ||
        "Unable to change password.";

    }


  } catch (error) {

    console.error(
      "Change password error:",
      error
    );

    passwordError.value =
      "Something went wrong. Please try again.";

  } finally {

    passwordUpdating.value = false;

  }

};
const goToHelp = () => router.push("/HelpSupport");

const logout = () => {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("student");
    localStorage.removeItem("student_token");
    router.push("/");
  }
};

onMounted(() => {
  loadProfile();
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

.profile-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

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
.profile-page {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 30px 28px 48px;
}

.skeleton-card {
  height: 220px;
  border-radius: 16px;
  background: linear-gradient(90deg, #ececec, #f8f8f8, #ececec);
  background-size: 300%;
  animation: skeleton 1.2s infinite;
}

@keyframes skeleton {
  0% { background-position: 100%; }
  100% { background-position: -100%; }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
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

/* ============================================================
   COLUMNS
   ============================================================ */
.content-columns {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.main-column {
  flex: 1.4;
  min-width: 0;
}

.side-column {
  flex: 1;
  min-width: 0;
}

/* ----- Profile Card ----- */
.profile-card {
  display: flex;
  align-items: center;
  gap: 20px;
  background: #ffffff;
  border: 1px solid #eef0f2;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
  padding: 22px;
  margin-bottom: 20px;
}

.avatar-img,
.avatar-fallback {
  width: 84px;
  height: 84px;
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
  font-size: 30px;
}

.profile-details h2 {
  font-size: 20px;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 4px;
  word-break: break-word;
}

.grade-line {
  font-size: 14.5px;
  font-weight: 700;
  color: #2563eb;
  margin-bottom: 4px;
  word-break: break-word;
}

.school-line {
  font-size: 13.5px;
  color: #6b7280;
  margin-bottom: 2px;
  word-break: break-word;
}

.roll-line {
  font-size: 13.5px;
  color: #6b7280;
  word-break: break-word;
}

/* ----- Student Information ----- */
.info-section {
  background: #ffffff;
  border: 1px solid #eef0f2;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
  padding: 20px;
}

.info-heading {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.section-title-icon {
  font-size: 17px;
  color: #2563eb;
}

.info-heading h3 {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a2e;
}

.info-list {
  display: flex;
  flex-direction: column;
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 4px;
  border-bottom: 1px solid #f2f3f5;
}

.info-row:last-child {
  border-bottom: none;
}

.info-row-left {
  /* width: 100%; */
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.info-icon {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
}

.info-label {
  font-size: 14px;
  color: #374151;
  font-weight: 500;
  white-space: nowrap;
}

.info-value {
  font-size: 14px;
  color: #1a1a2e;
  font-weight: 600;
  text-align: right;
  white-space: pre-line;
  word-break: break-word;
  max-width: 55%;
}

/* ----- Side Column Headings ----- */
.side-heading {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
  margin-top: 24px;
}

.side-column .side-heading:first-child {
  margin-top: 0;
}

/* ----- Quick Actions ----- */
.quick-actions-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.quick-action-card {
  display: flex;
  align-items: center;
  gap: 14px;
  border: none;
  border-radius: 14px;
  padding: 16px;
  cursor: pointer;
  text-align: left;
  transition: transform 0.2s ease;
  width: 100%;
}

.quick-action-card:hover {
  transform: translateY(-2px);
}

.quick-action-card.green {
  background: #e9f9ef;
}

.quick-action-card.orange {
  background: #fef3e2;
}

.quick-action-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.quick-action-card.green .quick-action-icon {
  color: #16a34a;
}

.quick-action-card.orange .quick-action-icon {
  color: #f97316;
}

.quick-action-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.quick-action-text strong {
  font-size: 14.5px;
  color: #1a1a2e;
  word-break: break-word;
}

.quick-action-text small {
  font-size: 12.5px;
  color: #6b7280;
  word-break: break-word;
}

.quick-action-arrow {
  flex-shrink: 0;
  color: #9ca3af;
  font-size: 15px;
}

.quick-action-card.green .quick-action-arrow {
  color: #16a34a;
}

.quick-action-card.orange .quick-action-arrow {
  color: #f97316;
}

/* ----- App Information ----- */
.app-info-list {
  background: #ffffff;
  border: 1px solid #eef0f2;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
  overflow: hidden;
}

.app-info-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: none;
  border-bottom: 1px solid #f2f3f5;
  padding: 15px 16px;
  cursor: pointer;
  font-size: 14px;
  color: #1a1a2e;
  font-weight: 500;
}

.app-info-row:last-child {
  border-bottom: none;
}

.app-info-row:hover {
  background: #f9fafb;
}

.app-info-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.app-info-left i {
  color: #6b7280;
  font-size: 16px;
  flex-shrink: 0;
}

.app-info-left span {
  word-break: break-word;
}

.app-info-row > i {
  color: #9ca3af;
  font-size: 14px;
  flex-shrink: 0;
}

/* ----- Logout ----- */
.logout-btn {
  width: 100%;
  max-width: 480px;
  margin: 26px auto 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: #ffffff;
  border: 1px solid #fee2e2;
  color: #dc2626;
  font-weight: 700;
  font-size: 14.5px;
  padding: 14px;
  border-radius: 12px;
  cursor: pointer;
  transition: 0.2s;
}

.logout-btn:hover {
  background: #fef2f2;
}

/* ============================================================
   MOBILE BOTTOM NAV
   ============================================================ */




.nav-item i { font-size: 20px; }
.nav-item.active { color: #1b4fd6; }

/* ============================================================
   RESPONSIVE BREAKPOINTS - Only responsive changes, no colors changed
   ============================================================ */

/* Tablet & Medium Screens */
@media (max-width: 992px) {
  .content-columns {
    flex-direction: column;
  }

  .main-column,
  .side-column {
    width: 100%;
  }

  .quick-actions-grid {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .quick-action-card {
    flex: 1;
    min-width: 200px;
  }
}

/* Tablet Portrait */
@media (max-width: 768px) {
  .profile-page {
    padding: 18px 16px 24px;
  }

  .profile-card {
    padding: 18px;
    flex-direction: column;
    text-align: center;
    gap: 14px;
  }

  .avatar-img,
  .avatar-fallback {
    width: 72px;
    height: 72px;
    font-size: 26px;
  }

  .profile-details h2 {
    font-size: 18px;
  }

  .grade-line,
  .school-line,
  .roll-line {
    font-size: 13px;
  }

  .info-section {
    padding: 16px;
  }

  .info-row {
    /* flex-direction: column; */
    align-items: flex-start;
    gap: 6px;
    padding: 12px 4px;
  }

  .info-value {
    text-align: left;
    max-width: 100%;
    width: 100%;
    padding-left: 46px;
  }

  .info-label {
    white-space: normal;
  }

  .quick-actions-grid {
    flex-direction: column;
  }

  .quick-action-card {
    flex: none;
    width: 100%;
  }

  .side-heading {
    font-size: 15px;
    margin-top: 20px;
  }

  .app-info-row {
    padding: 13px 14px;
    font-size: 13px;
  }

  .logout-btn {
    max-width: 100%;
    margin: 20px auto 0;
    padding: 12px;
    font-size: 13.5px;
  }

  

  .profile-page {
    padding-bottom: 80px;
  }
}

/* Mobile Large */
@media (max-width: 480px) {
  .profile-page {
    padding: 14px 12px 20px;
  }

  .profile-card {
    padding: 14px;
    border-radius: 14px;
    gap: 12px;
  }

  .avatar-img,
  .avatar-fallback {
    width: 64px;
    height: 64px;
    font-size: 22px;
  }

  .profile-details h2 {
    font-size: 16px;
  }

  .grade-line {
    font-size: 12.5px;
  }

  .school-line,
  .roll-line {
    font-size: 12px;
  }

  .info-section {
    padding: 14px;
    border-radius: 14px;
  }

  .info-heading h3 {
    font-size: 14px;
  }

  .section-title-icon {
    font-size: 15px;
  }

  .info-row {
    padding: 10px 2px;
  }

  .info-icon {
    width: 30px;
    height: 30px;
    font-size: 13px;
  }

  .info-label {
    font-size: 13px;
  }

  .info-value {
    font-size: 13px;
    padding-left: 40px;
  }

  .side-heading {
    font-size: 14px;
    margin-top: 18px;
  }

  .quick-action-card {
    padding: 12px;
    border-radius: 12px;
    gap: 10px;
  }

  .quick-action-icon {
    width: 34px;
    height: 34px;
    font-size: 15px;
  }

  .quick-action-text strong {
    font-size: 13px;
  }

  .quick-action-text small {
    font-size: 11.5px;
  }

  .quick-action-arrow {
    font-size: 13px;
  }

  .app-info-row {
    padding: 11px 12px;
    font-size: 12.5px;
  }

  .app-info-left i {
    font-size: 14px;
  }

  .app-info-row > i {
    font-size: 12px;
  }

  .logout-btn {
    font-size: 13px;
    padding: 11px;
    border-radius: 10px;
  }

  .empty-state {
    padding: 40px 15px;
  }

  .empty-icon {
    font-size: 38px;
  }

  .empty-state h3 {
    font-size: 16px;
  }
}

/* Mobile Small */
@media (max-width: 360px) {
  .profile-page {
    padding: 10px 8px 16px;
  }

  .profile-card {
    padding: 12px;
    border-radius: 12px;
    gap: 10px;
  }

  .avatar-img,
  .avatar-fallback {
    width: 56px;
    height: 56px;
    font-size: 18px;
  }

  .profile-details h2 {
    font-size: 15px;
  }

  .grade-line {
    font-size: 11.5px;
  }

  .school-line,
  .roll-line {
    font-size: 11px;
  }

  .info-section {
    padding: 12px;
    border-radius: 12px;
  }

  .info-heading h3 {
    font-size: 13px;
  }

  .info-row {
    padding: 8px 2px;
    gap: 4px;
  }

  .info-icon {
    width: 26px;
    height: 26px;
    font-size: 11px;
  }

  .info-label {
    font-size: 12px;
  }

  .info-value {
    font-size: 12px;
    padding-left: 34px;
  }

  .side-heading {
    font-size: 13px;
    margin-top: 14px;
    margin-bottom: 8px;
  }

  .quick-action-card {
    padding: 10px;
    border-radius: 10px;
    gap: 8px;
  }

  .quick-action-icon {
    width: 30px;
    height: 30px;
    font-size: 13px;
  }

  .quick-action-text strong {
    font-size: 12px;
  }

  .quick-action-text small {
    font-size: 10.5px;
  }

  .quick-action-arrow {
    font-size: 12px;
  }

  .app-info-row {
    padding: 10px 10px;
    font-size: 11.5px;
  }

  .app-info-left i {
    font-size: 12px;
  }

  .app-info-row > i {
    font-size: 11px;
  }

  .logout-btn {
    font-size: 12px;
    padding: 10px;
    border-radius: 8px;
  }

  .nav-item {
    font-size: 10px;
    padding: 2px 4px;
  }

  .nav-item i {
    font-size: 16px;
  }

  
}

/* Landscape Phone Mode */
@media (max-height: 500px) and (orientation: landscape) {
  .profile-page {
    padding: 12px 16px 16px;
  }

  .profile-card {
    padding: 12px;
    gap: 12px;
    flex-direction: row;
  }

  .avatar-img,
  .avatar-fallback {
    width: 56px;
    height: 56px;
  }

  .profile-details h2 {
    font-size: 16px;
  }

  .info-row {
    padding: 8px 4px;
  }

  .quick-action-card {
    padding: 10px;
  }
}

/* Print Styles */
@media print {

  .logout-btn {
    display: none !important;
  }

  .profile-card,
  .info-section,
  .app-info-list {
    box-shadow: none !important;
    border: 1px solid #ddd;
  }

  .profile-page {
    padding: 20px;
  }

  .profile-wrapper {
    background: white;
  }
}

/* High DPI Screens */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .profile-card,
  .info-section,
  .app-info-list {
    border-width: 0.5px;
  }
}
/* ============================================================
   CHANGE PASSWORD MODAL
============================================================ */

.password-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 9999;
}

.password-modal {
  width: 100%;
  max-width: 470px;
  background: #ffffff;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.18);
  animation: passwordModalOpen 0.25s ease;
}

@keyframes passwordModalOpen {
  from {
    opacity: 0;
    transform: translateY(15px) scale(0.97);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}


/* Header */

.password-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 24px;
}

.password-modal-title {
  display: flex;
  align-items: center;
  gap: 13px;
}

.password-modal-icon {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: #e9f9ef;
  color: #16a34a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.password-modal-title h3 {
  font-size: 18px;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 3px;
}

.password-modal-title p {
  font-size: 12.5px;
  color: #6b7280;
}

.password-modal-close {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: #f3f4f6;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: 0.2s;
}

.password-modal-close:hover {
  background: #fee2e2;
  color: #dc2626;
}


/* Form */

.password-form-group {
  margin-bottom: 18px;
}

.password-form-group label {
  display: block;
  font-size: 13.5px;
  font-weight: 700;
  color: #374151;
  margin-bottom: 8px;
}

.password-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.password-input-wrapper input {
  width: 100%;
  height: 48px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 0 45px 0 43px;
  font-size: 14px;
  color: #1f2937;
  outline: none;
  background: #ffffff;
  transition: 0.2s;
}

.password-input-wrapper input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.08);
}

.password-input-wrapper input::placeholder {
  color: #9ca3af;
}

.input-icon {
  position: absolute;
  left: 15px;
  color: #9ca3af;
  font-size: 15px;
  z-index: 2;
}

.password-eye-btn {
  position: absolute;
  right: 12px;
  border: none;
  background: transparent;
  color: #6b7280;
  font-size: 17px;
  cursor: pointer;
  padding: 5px;
}

.password-hint {
  display: block;
  margin-top: 6px;
  font-size: 11.5px;
  color: #9ca3af;
}


/* Messages */

.password-error-message,
.password-success-message {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 11px 13px;
  border-radius: 10px;
  margin-bottom: 18px;
  font-size: 13px;
  font-weight: 600;
}

.password-error-message {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

.password-success-message {
  background: #f0fdf4;
  color: #16a34a;
  border: 1px solid #bbf7d0;
}


/* Footer */

.password-modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 25px;
  padding-top: 18px;
  border-top: 1px solid #f1f5f9;
}

.password-cancel-btn,
.password-update-btn {
  height: 43px;
  padding: 0 20px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.password-cancel-btn {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  color: #4b5563;
}

.password-update-btn {
  border: none;
  background: #2563eb;
  color: #ffffff;
}

.password-update-btn:hover {
  background: #1d4ed8;
}

.password-update-btn:disabled,
.password-cancel-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}


/* Spinner */

.password-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: passwordSpin 0.7s linear infinite;
}

@keyframes passwordSpin {
  to {
    transform: rotate(360deg);
  }
}


/* Mobile */

@media (max-width: 480px) {

  .password-modal-overlay {
    padding: 12px;
    align-items: flex-end;
  }

  .password-modal {
    max-width: 100%;
    padding: 20px 16px;
    border-radius: 20px 20px 12px 12px;
  }

  .password-modal-title h3 {
    font-size: 16px;
  }

  .password-modal-footer {
    flex-direction: column-reverse;
  }

  .password-cancel-btn,
  .password-update-btn {
    width: 100%;
  }
}
</style>