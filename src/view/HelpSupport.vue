<template>
  <div class="help-page">

    <!-- ================= Header ================= -->
    <div class="help-header">

      <button class="back-btn" @click="router.back()">
        <i class="bi bi-arrow-left"></i>
      </button>

      <div>
        <h1>Help & Support</h1>
        <p>We're here to help you</p>
      </div>

    </div>


    <!-- ================= Loading ================= -->
    <div v-if="loading" class="loading-section">

      <div class="loading-spinner"></div>

      <p>Loading support information...</p>

    </div>


    <!-- ================= Error ================= -->
    <div v-else-if="errorMessage" class="error-card">

      <i class="bi bi-exclamation-circle"></i>

      <h3>Unable to load support details</h3>

      <p>{{ errorMessage }}</p>

      <button @click="loadSupportDetails">
        Try Again
      </button>

    </div>


    <!-- ================= Content ================= -->
    <template v-else>

      <!-- School Hero -->

      <div class="school-card">

        <div class="school-icon">
          <i class="bi bi-mortarboard-fill"></i>
        </div>

        <div class="school-content">

          <span class="support-label">
            SCHOOL SUPPORT
          </span>

          <h2>
            {{ school.school_name || "School" }}
          </h2>

          <p v-if="school.school_code">
            School Code: {{ school.school_code }}
          </p>

          <div
            v-if="school.academic_year"
            class="academic-badge"
          >
            <i class="bi bi-calendar3"></i>

            Academic Year:
            {{ school.academic_year }}
          </div>

        </div>

      </div>


      <!-- ================= Contact ================= -->

      <div class="section-heading">

        <div>
          <h3>Contact Support</h3>
          <p>
            Contact your school for assistance
          </p>
        </div>

      </div>


      <div class="contact-grid">


        <!-- Phone -->

        <button
          v-if="school.phone"
          class="contact-card phone-card"
          @click="callSchool"
        >

          <div class="contact-icon phone">
            <i class="bi bi-telephone-fill"></i>
          </div>

          <div class="contact-content">

            <span>Call Us</span>

            <strong>
              {{ school.phone }}
            </strong>

            <small>
              Tap to make a call
            </small>

          </div>

          <i class="bi bi-chevron-right arrow"></i>

        </button>


        <!-- Email -->

        <button
          v-if="school.email"
          class="contact-card email-card"
          @click="emailSchool"
        >

          <div class="contact-icon email">
            <i class="bi bi-envelope-fill"></i>
          </div>

          <div class="contact-content">

            <span>Email Us</span>

            <strong>
              {{ school.email }}
            </strong>

            <small>
              Tap to send an email
            </small>

          </div>

          <i class="bi bi-chevron-right arrow"></i>

        </button>


        <!-- Website -->

        <button
          v-if="school.website"
          class="contact-card website-card"
          @click="openWebsite"
        >

          <div class="contact-icon website">
            <i class="bi bi-globe2"></i>
          </div>

          <div class="contact-content">

            <span>Website</span>

            <strong>
              {{ school.website }}
            </strong>

            <small>
              Visit school website
            </small>

          </div>

          <i class="bi bi-box-arrow-up-right arrow"></i>

        </button>

      </div>


      <!-- ================= School Information ================= -->

      <div class="info-card">

        <div class="info-title">

          <div class="title-icon">
            <i class="bi bi-building"></i>
          </div>

          <div>
            <h3>School Information</h3>
            <p>Contact and school details</p>
          </div>

        </div>


        <div class="info-list">


          <!-- School Name -->

          <div class="info-row">

            <div class="info-left">

              <div class="row-icon school">
                <i class="bi bi-mortarboard"></i>
              </div>

              <span>School Name</span>

            </div>

            <strong>
              {{ school.school_name || "N/A" }}
            </strong>

          </div>


          <!-- School Code -->

          <div
            v-if="school.school_code"
            class="info-row"
          >

            <div class="info-left">

              <div class="row-icon code">
                <i class="bi bi-upc-scan"></i>
              </div>

              <span>School Code</span>

            </div>

            <strong>
              {{ school.school_code }}
            </strong>

          </div>


          <!-- Academic Year -->

          <div
            v-if="school.academic_year"
            class="info-row"
          >

            <div class="info-left">

              <div class="row-icon year">
                <i class="bi bi-calendar-check"></i>
              </div>

              <span>Academic Year</span>

            </div>

            <strong>
              {{ school.academic_year }}
            </strong>

          </div>


          <!-- Established -->

          <div
            v-if="school.established_year"
            class="info-row"
          >

            <div class="info-left">

              <div class="row-icon established">
                <i class="bi bi-building-check"></i>
              </div>

              <span>Established</span>

            </div>

            <strong>
              {{ school.established_year }}
            </strong>

          </div>

        </div>

      </div>


      <!-- ================= Address ================= -->

      <div
        v-if="school.address"
        class="address-card"
      >

        <div class="address-icon">
          <i class="bi bi-geo-alt-fill"></i>
        </div>

        <div class="address-content">

          <span>School Address</span>

          <p>
            {{ school.address }}
          </p>

        </div>

      </div>


      <!-- ================= Help Note ================= -->

      <div class="help-note">

        <div class="help-note-icon">
          <i class="bi bi-info-circle-fill"></i>
        </div>

        <div>

          <strong>
            Need help with your account?
          </strong>

          <p>
            For login problems, password issues,
            attendance, fees, homework or other
            student portal queries, please contact
            your school using the details above.
          </p>

        </div>

      </div>

    </template>

  </div>
</template>


<script setup>

import {
  ref,
  onMounted
} from "vue";

import {
  useRouter
} from "vue-router";

import apiFetch from "../config/apiClient";


const router = useRouter();


const loading = ref(false);

const errorMessage = ref("");

const school = ref({
  school_name: "",
  school_code: "",
  email: "",
  phone: "",
  address: "",
  website: "",
  established_year: "",
  academic_year: ""
});


// ======================================================
// LOAD SUPPORT DETAILS
// ======================================================

const loadSupportDetails = async () => {

  loading.value = true;

  errorMessage.value = "";

  try {

    const response = await apiFetch(
      "student/get_help_support.php",
      {
        method: "GET"
      }
    );


    const result =
      await response.json();


    console.log(
      "HELP SUPPORT API:",
      result
    );


    if (result.success) {

      school.value =
        result.school || {};

    } else {

      errorMessage.value =
        result.message ||
        "Unable to load school information.";

    }


  } catch (error) {

    console.error(
      "Help support error:",
      error
    );

    errorMessage.value =
      "Something went wrong while loading support information.";

  } finally {

    loading.value = false;

  }

};


// ======================================================
// PHONE
// ======================================================

const callSchool = () => {

  if (!school.value.phone) {
    return;
  }

  window.location.href =
    `tel:${school.value.phone}`;

};


// ======================================================
// EMAIL
// ======================================================

const emailSchool = () => {

  if (!school.value.email) {
    return;
  }

  const subject =
    encodeURIComponent(
      "Student Portal Support"
    );

  window.location.href =
    `mailto:${school.value.email}?subject=${subject}`;

};


// ======================================================
// WEBSITE
// ======================================================

const openWebsite = () => {

  if (!school.value.website) {
    return;
  }

  let url =
    school.value.website.trim();


  if (
    !url.startsWith("http://") &&
    !url.startsWith("https://")
  ) {

    url =
      `https://${url}`;

  }


  window.open(
    url,
    "_blank",
    "noopener,noreferrer"
  );

};


onMounted(() => {

  loadSupportDetails();

});

</script>


<style scoped>

* {
  box-sizing: border-box;
}

.help-page {
  min-height: 100vh;
  background: #f5f7fc;
  padding: 30px;
}


/* ======================================================
   HEADER
====================================================== */

.help-header {
  max-width: 1050px;
  margin: 0 auto 25px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.back-btn {
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 12px;
  background: #ffffff;
  color: #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  cursor: pointer;
  box-shadow: 0 3px 12px rgba(0,0,0,0.06);
}

.help-header h1 {
  font-size: 25px;
  font-weight: 800;
  color: #172033;
  margin: 0;
}

.help-header p {
  color: #7b8497;
  font-size: 13.5px;
  margin: 3px 0 0;
}


/* ======================================================
   SCHOOL HERO
====================================================== */

.school-card {
  max-width: 1050px;
  margin: auto;
  background: linear-gradient(
    135deg,
    #2563eb,
    #4f7df3
  );
  border-radius: 20px;
  padding: 28px;
  display: flex;
  align-items: center;
  gap: 20px;
  color: #ffffff;
  box-shadow:
    0 10px 30px rgba(37, 99, 235, 0.18);
}

.school-icon {
  width: 75px;
  height: 75px;
  border-radius: 20px;
  background: rgba(255,255,255,0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
  flex-shrink: 0;
}

.support-label {
  font-size: 10px;
  letter-spacing: 1px;
  font-weight: 800;
  opacity: .8;
}

.school-content h2 {
  margin: 4px 0;
  font-size: 24px;
}

.school-content p {
  margin: 0;
  font-size: 13px;
  opacity: .9;
}

.academic-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255,255,255,.17);
  padding: 7px 12px;
  border-radius: 20px;
  margin-top: 12px;
  font-size: 12px;
}


/* ======================================================
   SECTION
====================================================== */

.section-heading {
  max-width: 1050px;
  margin: 28px auto 14px;
}

.section-heading h3 {
  margin: 0;
  font-size: 18px;
  color: #172033;
}

.section-heading p {
  margin: 3px 0 0;
  color: #8a94a7;
  font-size: 12.5px;
}


/* ======================================================
   CONTACT CARDS
====================================================== */

.contact-grid {
  max-width: 1050px;
  margin: auto;
  display: grid;
  grid-template-columns:
    repeat(3, 1fr);
  gap: 15px;
}

.contact-card {
  border: none;
  background: #ffffff;
  border-radius: 16px;
  padding: 18px;
  display: flex;
  align-items: center;
  gap: 13px;
  text-align: left;
  cursor: pointer;
  box-shadow:
    0 3px 15px rgba(15,23,42,.05);
  transition: .2s;
  min-width: 0;
}

.contact-card:hover {
  transform: translateY(-3px);
  box-shadow:
    0 8px 25px rgba(15,23,42,.09);
}

.contact-icon {
  width: 46px;
  height: 46px;
  border-radius: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.contact-icon.phone {
  background: #dcfce7;
  color: #16a34a;
}

.contact-icon.email {
  background: #ede9fe;
  color: #7c3aed;
}

.contact-icon.website {
  background: #dbeafe;
  color: #2563eb;
}

.contact-content {
  flex: 1;
  min-width: 0;
}

.contact-content span {
  display: block;
  font-size: 11px;
  color: #8b95a7;
}

.contact-content strong {
  display: block;
  font-size: 13px;
  color: #172033;
  margin: 2px 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.contact-content small {
  color: #a0a8b7;
  font-size: 10.5px;
}

.arrow {
  color: #a5adbb;
}


/* ======================================================
   INFORMATION
====================================================== */

.info-card {
  max-width: 1050px;
  margin: 25px auto 0;
  background: #ffffff;
  border-radius: 18px;
  padding: 22px;
  box-shadow:
    0 3px 15px rgba(15,23,42,.05);
}

.info-title {
  display: flex;
  gap: 12px;
  align-items: center;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f2f5;
}

.title-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: #eef4ff;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.info-title h3 {
  margin: 0;
  color: #172033;
  font-size: 16px;
}

.info-title p {
  margin: 2px 0 0;
  color: #929aaa;
  font-size: 11.5px;
}

.info-row {
  padding: 15px 3px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid #f2f4f7;
}

.info-row:last-child {
  border-bottom: none;
}

.info-left {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #596274;
  font-size: 13px;
}

.row-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.row-icon.school {
  background: #dbeafe;
  color: #2563eb;
}

.row-icon.code {
  background: #ede9fe;
  color: #7c3aed;
}

.row-icon.year {
  background: #dcfce7;
  color: #16a34a;
}

.row-icon.established {
  background: #ffedd5;
  color: #f97316;
}

.info-row strong {
  color: #20293a;
  font-size: 13px;
  text-align: right;
}


/* ======================================================
   ADDRESS
====================================================== */

.address-card {
  max-width: 1050px;
  margin: 16px auto 0;
  padding: 20px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
  border-radius: 16px;
  display: flex;
  gap: 14px;
}

.address-icon {
  width: 42px;
  height: 42px;
  background: #ffedd5;
  color: #f97316;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.address-content span {
  font-size: 12px;
  color: #9a6b3c;
  font-weight: 700;
}

.address-content p {
  color: #4b5563;
  font-size: 13px;
  line-height: 1.6;
  margin: 4px 0 0;
}


/* ======================================================
   NOTE
====================================================== */

.help-note {
  max-width: 1050px;
  margin: 16px auto;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 15px;
  padding: 17px;
  display: flex;
  gap: 12px;
}

.help-note-icon {
  color: #2563eb;
  font-size: 18px;
}

.help-note strong {
  color: #1e3a8a;
  font-size: 13px;
}

.help-note p {
  margin: 4px 0 0;
  color: #64748b;
  font-size: 12px;
  line-height: 1.6;
}


/* ======================================================
   LOADING
====================================================== */

.loading-section {
  min-height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8b95a7;
  gap: 12px;
}

.loading-spinner {
  width: 35px;
  height: 35px;
  border: 3px solid #dbeafe;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin .7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}


/* ======================================================
   ERROR
====================================================== */

.error-card {
  max-width: 500px;
  margin: 80px auto;
  text-align: center;
  background: #ffffff;
  border-radius: 18px;
  padding: 35px;
}

.error-card i {
  font-size: 35px;
  color: #ef4444;
}

.error-card h3 {
  margin: 12px 0 5px;
}

.error-card p {
  color: #8b95a7;
  font-size: 13px;
}

.error-card button {
  margin-top: 15px;
  border: none;
  background: #2563eb;
  color: white;
  padding: 10px 20px;
  border-radius: 9px;
  cursor: pointer;
}


/* ======================================================
   TABLET
====================================================== */

@media (max-width: 900px) {

  .contact-grid {
    grid-template-columns: 1fr;
  }

}


/* ======================================================
   MOBILE
====================================================== */

@media (max-width: 600px) {

  .help-page {
    padding: 16px 12px 85px;
  }

  .help-header {
    margin-bottom: 18px;
  }

  .back-btn {
    width: 38px;
    height: 38px;
    font-size: 16px;
  }

  .help-header h1 {
    font-size: 20px;
  }

  .help-header p {
    font-size: 12px;
  }


  .school-card {
    padding: 18px;
    border-radius: 16px;
    gap: 14px;
  }

  .school-icon {
    width: 55px;
    height: 55px;
    font-size: 25px;
    border-radius: 15px;
  }

  .school-content h2 {
    font-size: 17px;
  }

  .school-content p {
    font-size: 11.5px;
  }

  .academic-badge {
    font-size: 10.5px;
    padding: 5px 9px;
  }


  .section-heading {
    margin-top: 22px;
  }

  .section-heading h3 {
    font-size: 16px;
  }


  .contact-card {
    padding: 14px;
  }

  .contact-icon {
    width: 40px;
    height: 40px;
  }


  .info-card {
    padding: 15px;
  }

  .info-row {
    padding: 12px 0;
  }

  .info-left {
    font-size: 12px;
  }

  .info-row strong {
    font-size: 12px;
    max-width: 50%;
    word-break: break-word;
  }


  .address-card {
    padding: 15px;
  }


  .help-note {
    padding: 14px;
  }

}


/* ======================================================
   VERY SMALL MOBILE
====================================================== */

@media (max-width: 360px) {

  .school-card {
    align-items: flex-start;
  }

  .school-icon {
    width: 45px;
    height: 45px;
    font-size: 20px;
  }

  .school-content h2 {
    font-size: 15px;
  }

  .contact-content strong {
    font-size: 11.5px;
  }

  .contact-content small {
    display: none;
  }

}

</style>