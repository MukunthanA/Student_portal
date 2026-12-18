<template>
  <header class="header">

    <!-- Background -->
    <div class="header-bg">
      <div class="wave wave1"></div>
      <div class="wave wave2"></div>
    </div>

    <!-- Content -->
    <div class="header-content">

      <!-- Left -->
      <button class="menu-btn" @click="$emit('toggle-sidebar')">
        <i class="fas fa-bars"></i>
      </button>

      <!-- Right -->
      <div class="right-section">

        <div class="divider"></div>

        <!-- Student -->
        <div ref="studentWrapperRef" class="student-wrapper">

          <div
            class="student"
            @click="toggleStudentDropdown"
          >

            <img
              class="avatar"
              :src="student.image || defaultAvatar"
              @error="student.image = defaultAvatar"
            />

            <div class="details">
              <h3>{{ student.name }}</h3>
              <p>
                {{ student.grade }}
                <span v-if="student.section">
                  - {{ student.section }}
                </span>
              </p>
            </div>

            <i
              class="fas fa-chevron-down arrow"
              :class="{ rotate: showDropdown }"
            ></i>

          </div>

          <!-- Siblings Dropdown -->
          <div
            v-if="showDropdown"
            class="student-dropdown"
          >

            <div class="dropdown-title">
              <span>Students</span>
            </div>

            <div
              v-if="siblings.length === 0"
              class="no-siblings"
            >
              No other students found
            </div>

            <div
              v-for="sibling in siblings"
              :key="sibling.id"
              class="student-option"
              :class="{ active: sibling.id == student.id }"
              @click.stop="selectStudent(sibling)"
            >

              <img
                class="dropdown-avatar"
                :src="sibling.image || defaultAvatar"
                @error="handleImageError"
              />

              <div class="dropdown-details">
                <div class="dropdown-name">
                  {{ sibling.name }}
                </div>

                <div class="dropdown-class">
                  {{ sibling.grade }}
                  <span v-if="sibling.section">
                    - {{ sibling.section }}
                  </span>
                </div>
              </div>

              <i
                v-if="sibling.id == student.id"
                class="fas fa-check selected-icon"
              ></i>

            </div>

          </div>

        </div>

      </div>

    </div>

  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import BASE_API from "../config/api";
const student = ref({
  id: "",
  student_code: "",
  name: "",
  grade: "",
  section: "",
  image: ""
});

const siblings = ref([]);
const showDropdown = ref(false);
const studentWrapperRef = ref(null);
const loadingSiblings = ref(false);

const defaultAvatar =
  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";


/* -----------------------------------------
   Toggle Dropdown
----------------------------------------- */
const toggleStudentDropdown = async () => {
  showDropdown.value = !showDropdown.value;
  if (showDropdown.value && !loadingSiblings.value) {
    await loadSiblings();
  }
};


/* -----------------------------------------
   Select Student
----------------------------------------- */
const selectStudent = async (selected) => {

    console.log(
        "SELECTED STUDENT:",
        selected
    );


    // -----------------------------------------
    // IMPORTANT
    // Store ENCRYPTED ID only
    // -----------------------------------------

    if (!selected.student_id) {

        console.error(
            "Encrypted student ID not found",
            selected
        );

        return;
    }


    localStorage.setItem(
        "student_id",
        selected.student_id
    );


    console.log(
        "STORED STUDENT ID:",
        localStorage.getItem("student_id")
    );


    // -----------------------------------------
    // Update stored student & header immediately
    // -----------------------------------------

    let previousStored = {};
    try {
        previousStored = JSON.parse(localStorage.getItem("student") || "{}") || {};
    } catch {
        previousStored = {};
    }

    const immediateStudent = {
        ...previousStored,
        id: selected.id,
        student_id: selected.student_id,
        student_code: selected.student_code || previousStored.student_code || "",
        name: selected.name || "",
        grade: selected.grade || "",
        grade_name: selected.grade || "",
        grade_id: selected.grade_id || "",
        section: selected.section || "",
        image: selected.image || "",
        photo: selected.image || ""
    };

    localStorage.setItem("student", JSON.stringify(immediateStudent));

    student.value = {
        id: selected.id,
        student_code: selected.student_code || "",
        name: selected.name || "",
        grade: selected.grade || "",
        section: selected.section || "",
        image: selected.image || ""
    };


    // -----------------------------------------
    // Fetch full student details before reload so
    // all views reading localStorage.student get
    // the switched sibling's complete details.
    // -----------------------------------------

    try {
        const token =
            localStorage.getItem("student_token") ||
            localStorage.getItem("token") ||
            localStorage.getItem("studentToken") ||
            "";

        if (token) {
            const response = await fetch(`${BASE_API}student/get_student.php`, {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                    "Student-Id": selected.student_id
                }
            });

            const result = await response.json();
            if (result && result.success && result.student) {
                localStorage.setItem("student", JSON.stringify(result.student));
            }
        }
    } catch (error) {
        console.warn("Could not prefetch selected student details:", error);
    }


    // -----------------------------------------
    // Close dropdown
    // -----------------------------------------

    showDropdown.value = false;


    // -----------------------------------------
    // Reload
    // -----------------------------------------

    window.location.reload();
};


/* -----------------------------------------
   Load Student
----------------------------------------- */
const loadStudent = () => {

    try {

        const data = localStorage.getItem("student");

        if (!data) {
            console.warn("Student localStorage not found");
            return;
        }

        const s = JSON.parse(data);

        const selectedStudentId =
            localStorage.getItem("student_id");

        student.value = {
            id: s.id || selectedStudentId || "",
            student_code: s.student_code || "",
            name: s.name || s.student_name || "",
            grade:
                s.grade_name ||
                s.grade ||
                s.class ||
                s.class_name ||
                s.gradeName ||
                s.grade_name_text ||
                "",
            section: s.section || "",
            image: s.photo || s.image || ""
        };

        console.log(
            "CURRENT STUDENT ID:",
            localStorage.getItem("student_id")
        );

        console.log(
            "CURRENT STUDENT:",
            student.value
        );

    } catch (error) {

        console.error(
            "Failed to load student:",
            error
        );

    }
};


/* -----------------------------------------
   Load Siblings
----------------------------------------- */
const loadSiblings = async () => {

    loadingSiblings.value = true;

    try {

        // -----------------------------------------
        // Token
        // -----------------------------------------

        const token =
            localStorage.getItem("student_token") ||
            localStorage.getItem("token") ||
            localStorage.getItem("studentToken") ||
            "";


        // -----------------------------------------
        // ENCRYPTED STUDENT ID
        // -----------------------------------------
        // This is the only student ID stored locally
        // -----------------------------------------

        const encryptedStudentId =
            localStorage.getItem("student_id") || "";


        console.log(
            "Sibling API Student-Id:",
            encryptedStudentId
        );


        if (!token) {

            console.error(
                "Student token missing"
            );

            siblings.value = [];

            return;
        }


        if (!encryptedStudentId) {

            console.error(
                "Encrypted student ID missing"
            );

            siblings.value = [];

            return;
        }


        // -----------------------------------------
        // Headers
        // -----------------------------------------

        const headers = {

            "Accept":
                "application/json",

            "Authorization":
                `Bearer ${token}`,

            /*
             * IMPORTANT
             *
             * Your student_auth.php requires
             * this header.
             */
            "Student-Id":
                encryptedStudentId
        };


        // -----------------------------------------
        // API
        // -----------------------------------------

        const response = await fetch(
            `${BASE_API}student/get_siblings.php`,
            {
                method: "GET",
                headers
            }
        );


        const text =
            await response.text();


        console.log(
            "Sibling API Response:",
            text
        );


        // -----------------------------------------
        // JSON
        // -----------------------------------------

        let result;

        try {

            result =
                JSON.parse(text);

        } catch (error) {

            console.error(
                "Sibling API returned invalid JSON:",
                text
            );

            siblings.value = [];

            return;
        }


        // -----------------------------------------
        // Success
        // -----------------------------------------

        if (
    result.success &&
    Array.isArray(result.students)
) {

    siblings.value = result.students.map(s => ({

        id: s.id,

        student_id:
            s.student_id || "",

        student_code:
            s.student_code || "",

        name:
            s.name ||
            s.student_name ||
            "",

        // API now returns grade name here
        grade:
            s.grade_name ||
            s.grade ||
            s.class_name ||
            s.class ||
            s.gradeName ||
            s.grade_name_text ||
            "",

        grade_id:
            s.grade_id || "",

        section:
            s.section || "",

        image:
            s.image ||
            s.photo ||
            ""

    }));


    /*
    |--------------------------------------------------------------------------
    | UPDATE CURRENT HEADER STUDENT
    |--------------------------------------------------------------------------
    */

    const currentEncryptedId =
        localStorage.getItem("student_id");

    const currentStudent =
        siblings.value.find(s =>
            s.student_id === currentEncryptedId ||
            (result.current_student_id && String(s.id) === String(result.current_student_id))
        );


    if (currentStudent) {

        student.value = {
            ...student.value,

            id:
                currentStudent.id,

            student_code:
                currentStudent.student_code,

            name:
                currentStudent.name,

            // Grade NAME: Grade 2
            grade:
                currentStudent.grade ||
                student.value.grade ||
                "",

            section:
                currentStudent.section,

            image:
                currentStudent.image ||
                student.value.image
        };


        console.log(
            "HEADER STUDENT UPDATED:",
            student.value
        );
    }


    console.log(
        "SIBLINGS:",
        siblings.value
    );

}else {

            siblings.value = [];

            console.warn(
                "Sibling API:",
                result.message
            );
        }


    } catch (error) {

        console.error(
            "Failed to load sibling students:",
            error
        );

        siblings.value = [];
    } finally {

        loadingSiblings.value = false;
    }
};
/* -----------------------------------------
   Image Error
----------------------------------------- */
const handleImageError = (event) => {
  event.target.src = defaultAvatar;
};


/* -----------------------------------------
   Close dropdown when clicking outside
----------------------------------------- */
const handleOutsideClick = (event) => {

  const wrapper = studentWrapperRef.value;

  if (
    wrapper &&
    !wrapper.contains(event.target)
  ) {
    showDropdown.value = false;
  }
};


onMounted(async () => {

    loadStudent();

    await loadSiblings();

    document.addEventListener(
        "click",
        handleOutsideClick
    );

});


onBeforeUnmount(() => {

  document.removeEventListener(
    "click",
    handleOutsideClick
  );

});
</script>

<style scoped>

.header {
    position: relative;
    height: 70px;
    overflow: visible;
    z-index: 100;
}
.student-wrapper {
    position: relative;
    z-index: 1000;
}
.student-dropdown {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;

    width: 280px;

    background: #ffffff;

    border-radius: 16px;

    box-shadow:
        0 12px 35px rgba(0, 0, 0, 0.15);

    border: 1px solid #e5e7eb;

    overflow: hidden;

    z-index: 99999!important;
}


.dropdown-title {
    padding: 14px 16px;

    font-size: 14px;

    font-weight: 700;

    color: #1f2937;

    border-bottom: 1px solid #eef0f4;

    background: #f8fafc;
}


.student-option {
    display: flex;

    align-items: center;

    gap: 12px;

    width: 100%;

    padding: 13px 15px;

    cursor: pointer;

    transition:
        background 0.2s ease,
        transform 0.2s ease;

    background: #ffffff;
}


.student-option:hover {
    background: #f5f8ff;
}


.student-option.active {
    background: #eef4ff;
}


.dropdown-details {
    flex: 1;

    min-width: 0;
}


.dropdown-name {
    font-size: 14px;

    font-weight: 700;

    color: #1f2937;

    white-space: nowrap;

    overflow: hidden;

    text-overflow: ellipsis;
}


.dropdown-class {
    margin-top: 4px;

    font-size: 12px;

    font-weight: 600;

    color: #2563eb;
}


.selected-icon {
    width: 22px;
    height: 22px;

    display: flex;

    align-items: center;
    justify-content: center;

    border-radius: 50%;

    background: #2563eb;

    color: white;

    font-size: 11px;
}


.no-siblings {
    padding: 18px;

    text-align: center;

    font-size: 13px;

    color: #6b7280;
}
.dropdown-avatar{
    width: 50px;
}
/* ================= BACKGROUND ================= */
/* =========================================================
   HEADER
========================================================= */

.header {
    position: relative;
    height: 70px;
    overflow: visible;
    z-index: 100;
}


/* =========================================================
   HEADER BACKGROUND
========================================================= */

.header-bg {
    position: absolute;
    inset: 0;
    overflow: hidden;
    z-index: 0;

    background: linear-gradient(
        135deg,
        #79A9FF 0%,
        #8DB7FF 45%,
        #D7E6FF 100%
    );
}


/* =========================================================
   WAVE
========================================================= */

.wave {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
}


/* Main white wave */

.wave1 {
    width: 145%;
    height: 85px;

    left: -22%;
    bottom: -58px;

    background: #ffffff;

    z-index: 2;
}


/* Light blue inner wave */

.wave2 {
    width: 145%;
    height: 72px;

    right: -20%;
    bottom: -48px;

    background: #EEF4FF;

    z-index: 1;
}
/* ================= CONTENT ================= */

.header-content{
    position:relative;
    z-index:5;
    height:100%;
    display:flex;
    align-items:flex-start;
    justify-content:flex-end;
    padding:18px 22px;
}

/* ================= MENU ================= */

/* ================= MENU ================= */

.menu-btn{
    display: none;          /* Hide on desktop */
    width:42px;
    height:42px;
    border:none;
    border-radius:12px;
    background:transparent;
    font-size:22px;
    cursor:pointer;
    color:#25324A;
    align-items:center;
    justify-content:center;
}

/* ================= RIGHT ================= */

.right-section{
    display:flex;
    align-items:center;
    gap:18px;
}

/* ================= BELL ================= */

.notification-btn{
    position:relative;
    width:42px;
    height:42px;
    border:none;
    background:transparent;
    cursor:pointer;
    font-size:22px;
    color:#25324A;
}

.badge{
    position:absolute;
    top:2px;
    right:2px;
    width:18px;
    height:18px;
    background:#ff4d4f;
    color:white;
    border-radius:50%;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:10px;
    font-weight:700;
}

.divider{
    width:1px;
    height:36px;
    background:#D8D8D8;
}

/* ================= PROFILE ================= */

.student{
    display:flex;
    align-items:center;
    gap:12px;
    cursor:pointer;
    user-select:none;
}

.avatar{
    width:52px;
    height:52px;
    border-radius:50%;
    object-fit:cover;
    border:3px solid white;
}

.details{
    display:flex;
    flex-direction:column;
}

.details h3{
    margin:0;
    font-size:15px;
    font-weight:700;
    color:#1F2937;
}

.details p{
    margin:3px 0 0;
    font-size:13px;
    color:#2563EB;
    font-weight:600;
}

.arrow{
    font-size:13px;
    color:#666;
    margin-left:4px;
    transition:transform 0.2s ease;
}

.arrow.rotate{
    transform:rotate(180deg);
}

/* ================= MOBILE ================= */

@media (max-width: 768px) {

    .header {
        height: 110px;
        overflow: visible;
    }

    .header-bg {
        overflow: hidden;
    }

    .header-content {
        position: relative;
        z-index: 10;

        height: 100%;

        display: flex;
        align-items: flex-start;
        justify-content: space-between !important;

        padding: 16px;
    }

    .menu-btn {
        display: flex;

        width: 42px;
        height: 42px;

        border: none;
        border-radius: 12px;

        background: transparent;

        font-size: 22px;

        cursor: pointer;

        color: #25324A;

        align-items: center;
        justify-content: center;
    }


    /* Mobile main wave */

    .wave2 {
        width: 165%;
        height: 100px;
                left: -15%;
        bottom: -57px;
        background: #ffffff;
    }


    /* Mobile secondary wave */

    .wave1 {
        width: 165%;
        height: 85px;
        right: -39%;
        bottom: -52px;
        background: #EEF4FF;
    }


    .avatar {
        width: 44px;
        height: 44px;
    }

    .details h3 {
        font-size: 14px;
    }

    .details p {
        font-size: 12px;
    }

    .divider {
        display: none;
    }

    .right-section {
        gap: 10px;
    }
}
</style>