<template>
  <div class="login-page">
    <div class="login-card">
      <!-- Login Form -->
      <div v-if="!showForgotPassword && !showResetPassword">
        <div class="form-group">
          <label>Student Code</label>

<input
    type="text"
    v-model="mobile"
    placeholder="Enter your student code"
    @keyup.enter="login"
/>
        </div>

        <div class="form-group">
          <label>Password</label>
          <div class="password-box">
            <input
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
              placeholder="Enter your password"
              @keyup.enter="login"
            />
            <button type="button" class="show-btn" @click="showPassword = !showPassword">
              {{ showPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>

        <div class="forgot-password" @click="openForgotPassword">
          Forgot Password?
        </div>

        <button class="login-btn" @click="login" :disabled="loading">
          {{ loading ? 'Please Wait...' : 'Login' }}
        </button>
      </div>

      <!-- Step 1: Validate Student Code + Phone Number -->
      <div v-if="showForgotPassword && !otpSent && !otpVerified && !passwordResetStep">
        <h2 class="form-title">Forgot Password</h2>
        <p class="form-subtitle">
          Enter your Student Code and registered phone number to validate your account
        </p>

        <div class="form-group">
          <label>Student Code</label>
          <input
            type="text"
            v-model="resetStudentCode"
            placeholder="Enter your student code"
            @keyup.enter="sendOTP"
          />
        </div>

        <div class="form-group">
          <label>Registered Phone Number</label>
          <input
            type="tel"
            v-model="resetPhone"
            placeholder="Enter 10-digit registered phone number"
            maxlength="15"
            @keyup.enter="sendOTP"
          />
        </div>

        <p v-if="forgotError" class="forgot-error">{{ forgotError }}</p>

        <button class="login-btn" @click="sendOTP" :disabled="otpLoading">
          {{ otpLoading ? 'Validating & Sending OTP...' : 'Validate & Send OTP' }}
        </button>

        <div class="back-to-login" @click="goBackToLogin">
          ← Back to Login
        </div>
      </div>

      <!-- Step 2: OTP Verification -->
      <div v-if="showForgotPassword && otpSent && !otpVerified && !passwordResetStep">
        <h2 class="form-title">Verify OTP</h2>
        <p class="form-subtitle">
          Enter the 6-digit OTP sent to {{ maskedEmail || 'your registered email' }}
        </p>

        <div class="form-group">
          <label>OTP Code</label>
          <input
            type="text"
            v-model="otpCode"
            placeholder="Enter 6-digit OTP"
            maxlength="6"
            inputmode="numeric"
            @input="otpCode = otpCode.replace(/\D/g, '').slice(0, 6)"
            @keyup.enter="verifyOTP"
          />
        </div>

        <p v-if="forgotError" class="forgot-error">{{ forgotError }}</p>

        <button class="login-btn" @click="verifyOTP" :disabled="otpVerifying">
          {{ otpVerifying ? 'Verifying...' : 'Verify OTP' }}
        </button>

        <div
          class="resend-otp"
          :class="{ disabled: resendCooldown > 0 || otpLoading }"
          @click="resendOTP"
        >
          {{
            otpLoading
              ? 'Sending...'
              : resendCooldown > 0
                ? `Resend OTP in ${resendCooldown}s`
                : 'Resend OTP'
          }}
        </div>

        <div class="back-to-login" @click="goBackToLogin">
          ← Back to Login
        </div>
      </div>

      <!-- Step 3: Reset Password (Only after OTP Verified) -->
      <div v-if="showForgotPassword && otpVerified && passwordResetStep">
        <h2 class="form-title">Reset Password</h2>
        <p class="form-subtitle">
          Create a new password for {{ storedStudentCode }}
        </p>

        <div class="form-group">
          <label>New Password</label>
          <div class="password-box">
            <input
              :type="showNewPassword ? 'text' : 'password'"
              v-model="newPassword"
              placeholder="Enter new password (min 6 characters)"
              @keyup.enter="resetPassword"
            />
            <button type="button" class="show-btn" @click="showNewPassword = !showNewPassword">
              {{ showNewPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>

        <div class="form-group">
          <label>Confirm Password</label>
          <div class="password-box">
            <input
              :type="showConfirmPassword ? 'text' : 'password'"
              v-model="confirmPassword"
              placeholder="Confirm new password"
              @keyup.enter="resetPassword"
            />
            <button type="button" class="show-btn" @click="showConfirmPassword = !showConfirmPassword">
              {{ showConfirmPassword ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>

        <p v-if="forgotError" class="forgot-error">{{ forgotError }}</p>

        <button class="login-btn" @click="resetPassword" :disabled="resetLoading">
          {{ resetLoading ? 'Resetting...' : 'Reset Password' }}
        </button>

        <div class="back-to-login" @click="goBackToLogin">
          ← Back to Login
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import BASE_API from "../config/api";

const router = useRouter();

// Login fields
const mobile = ref("");
const password = ref("");
const loading = ref(false);
const showPassword = ref(false);

// Forgot Password fields
const showForgotPassword = ref(false);
const showResetPassword = ref(false);
const resetStudentCode = ref("");
const resetPhone = ref("");
const forgotError = ref("");
const maskedEmail = ref("");
const otpLoading = ref(false);
const otpVerifying = ref(false);
const otpSent = ref(false);
const otpVerified = ref(false);
const passwordResetStep = ref(false);
const resendCooldown = ref(0);
let resendTimer = null;

// Reset Password fields
const otpCode = ref("");
const newPassword = ref("");
const confirmPassword = ref("");
const resetLoading = ref(false);
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);

// Store data
const storedStudentCode = ref("");
const storedPhone = ref("");

// ==============================================
// LOGIN FUNCTION
// ==============================================
const login = async () => {

    // Validate student code
    if (mobile.value.trim() === "") {
        alert("Please enter your student code");
        return;
    }

    // Validate password
    if (password.value.trim() === "") {
        alert("Please enter your password");
        return;
    }

    loading.value = true;

    try {

        console.log("LOGIN STUDENT CODE:", mobile.value.trim());

        const response = await fetch(
            BASE_API + "auth/login.php",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    student_code: mobile.value.trim(),
                    password: password.value.trim()
                })
            }
        );

        const result = await response.json();

        console.log("LOGIN RESPONSE:", result);

        if (result.success) {

            /*
            |--------------------------------------------------------------------------
            | Store token
            |--------------------------------------------------------------------------
            */

            localStorage.setItem(
                "student_token",
                result.token
            );


            /*
            |--------------------------------------------------------------------------
            | Store encrypted SELECTED student ID
            |--------------------------------------------------------------------------
            |
            | This is the encrypted ID of the student who logged in.
            |
            */

            localStorage.setItem(
                "student_id",
                result.student_id
            );


            /*
            |--------------------------------------------------------------------------
            | Store student details
            |--------------------------------------------------------------------------
            */

            localStorage.setItem(
                "student",
                JSON.stringify(result.student)
            );


            /*
            |--------------------------------------------------------------------------
            | Store student code
            |--------------------------------------------------------------------------
            */

            localStorage.setItem(
                "student_code",
                result.student_code
            );


            console.log(
                "LOGIN SUCCESS"
            );

            console.log(
                "Encrypted Student ID:",
                result.student_id
            );

            console.log(
                "Student Code:",
                result.student_code
            );


            /*
            |--------------------------------------------------------------------------
            | Go Dashboard
            |--------------------------------------------------------------------------
            */

            router.push("/dashboard");

        } else {

            alert(
                result.message ||
                "Login failed. Please try again."
            );
        }

    } catch (error) {

        console.error(
            "Login Error:",
            error
        );

        alert(
            "Server Connection Failed. Please check your API connection."
        );

    } finally {

        loading.value = false;
    }
};

const clearResendTimer = () => {
  if (resendTimer) {
    clearInterval(resendTimer);
    resendTimer = null;
  }
  resendCooldown.value = 0;
};

const startResendCooldown = () => {
  clearResendTimer();
  resendCooldown.value = 30;
  resendTimer = setInterval(() => {
    resendCooldown.value -= 1;
    if (resendCooldown.value <= 0) {
      clearResendTimer();
    }
  }, 1000);
};

onBeforeUnmount(() => {
  clearResendTimer();
});

const openForgotPassword = () => {
  forgotError.value = "";
  resetStudentCode.value = mobile.value.trim();
  resetPhone.value = "";
  showForgotPassword.value = true;
};

// ==============================================
// GO BACK TO LOGIN
// ==============================================
const goBackToLogin = () => {
  clearResendTimer();
  showForgotPassword.value = false;
  showResetPassword.value = false;
  resetStudentCode.value = "";
  resetPhone.value = "";
  forgotError.value = "";
  maskedEmail.value = "";
  otpCode.value = "";
  newPassword.value = "";
  confirmPassword.value = "";
  storedStudentCode.value = "";
  storedPhone.value = "";
  otpSent.value = false;
  otpVerified.value = false;
  passwordResetStep.value = false;
  otpVerifying.value = false;
};

// ==============================================
// VALIDATE PHONE + STUDENT CODE & SEND OTP
// ==============================================
const sendOTP = async () => {
  forgotError.value = "";
  const code = resetStudentCode.value.trim();
  const digits = resetPhone.value.replace(/\D/g, "");
  const normalizedPhone = digits.length > 10 ? digits.slice(-10) : digits;

  if (!code) {
    forgotError.value = "Please enter your Student Code.";
    return;
  }

  if (normalizedPhone.length !== 10) {
    forgotError.value = "Please enter a valid 10-digit registered phone number.";
    return;
  }

  otpLoading.value = true;
  try {
    const response = await fetch(BASE_API + "auth/send-otp.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_code: code,
        phone: normalizedPhone
      }),
    });
    const result = await response.json();

    if (result.success) {
      storedStudentCode.value = result.student_code || code;
      storedPhone.value = normalizedPhone;
      maskedEmail.value = result.masked_email || "";
      otpSent.value = true;
      startResendCooldown();
    } else {
      forgotError.value = result.message || "Validation failed. Please check your Student Code and phone number.";
    }
  } catch (error) {
    console.error("Send OTP Error:", error);
    forgotError.value = "Server connection failed. Please try again.";
  } finally {
    otpLoading.value = false;
  }
};

// ==============================================
// VERIFY OTP FUNCTION
// ==============================================
const verifyOTP = async () => {
  forgotError.value = "";
  const code = otpCode.value.replace(/\D/g, "").trim();

  if (code.length !== 6) {
    forgotError.value = "Please enter a valid 6-digit OTP.";
    return;
  }

  otpVerifying.value = true;
  try {
    const response = await fetch(BASE_API + "auth/verify-otp.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_code: storedStudentCode.value,
        phone: storedPhone.value,
        otp: code
      }),
    });
    const result = await response.json();

    if (result.success) {
      otpVerified.value = true;
      passwordResetStep.value = true;
    } else {
      forgotError.value = result.message || "Invalid or expired OTP. Please try again.";
    }
  } catch (error) {
    console.error("Verify OTP Error:", error);
    forgotError.value = "Server connection failed. Please try again.";
  } finally {
    otpVerifying.value = false;
  }
};

// ==============================================
// RESEND OTP FUNCTION
// ==============================================
const resendOTP = async () => {
  if (resendCooldown.value > 0 || otpLoading.value) {
    return;
  }

  forgotError.value = "";
  if (!storedStudentCode.value || !storedPhone.value) {
    forgotError.value = "Please enter your Student Code and phone number first.";
    return;
  }

  otpLoading.value = true;
  try {
    const response = await fetch(BASE_API + "auth/send-otp.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_code: storedStudentCode.value,
        phone: storedPhone.value
      }),
    });
    const result = await response.json();

    if (result.success) {
      maskedEmail.value = result.masked_email || maskedEmail.value;
      startResendCooldown();
    } else {
      forgotError.value = result.message || "Failed to resend OTP.";
    }
  } catch (error) {
    console.error("Resend OTP Error:", error);
    forgotError.value = "Server connection failed.";
  } finally {
    otpLoading.value = false;
  }
};

// ==============================================
// RESET PASSWORD FUNCTION
// ==============================================
const resetPassword = async () => {
  forgotError.value = "";

  if (!newPassword.value.trim()) {
    forgotError.value = "Please enter a new password.";
    return;
  }

  if (newPassword.value.length < 6) {
    forgotError.value = "Password must be at least 6 characters long.";
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    forgotError.value = "Passwords do not match. Please try again.";
    return;
  }

  resetLoading.value = true;
  try {
    const response = await fetch(BASE_API + "auth/reset-password.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_code: storedStudentCode.value,
        phone: storedPhone.value,
        otp: otpCode.value.replace(/\D/g, "").trim(),
        password: newPassword.value.trim()
      }),
    });
    const result = await response.json();

    if (result.success) {
      const code = result.student_code || storedStudentCode.value;
      alert("Password reset successfully! Please login with your new password.");
      mobile.value = code;
      password.value = "";
      goBackToLogin();
    } else {
      forgotError.value = result.message || "Failed to reset password. Please try again.";
    }
  } catch (error) {
    console.error("Reset Password Error:", error);
    forgotError.value = "Server connection failed. Please try again.";
  } finally {
    resetLoading.value = false;
  }
};
</script>

<style scoped>
/* ----- global reset & base ----- */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.login-page {
  width: 100%;
  min-height: 100vh;
  background-color: #e3edfb;
  background-image: url("../assets/images/login.png");
  background-repeat: no-repeat;
  background-size: 700px;
  background-position: top center;
  padding: 24px;
  position: relative;
}

.login-card {
  width: 100%;
  max-width: 460px;
  background: #ffffff;
  padding: 36px 32px 28px;
  margin-left: 32vw;
  margin-top: 35vh;
  border-radius: 28px;
  box-shadow: 0 16px 40px rgba(0, 20, 60, 0.08);
}

/* Form title and subtitle */
.form-title {
  text-align: center;
  font-size: 24px;
  font-weight: 700;
  color: #0b2b5c;
  margin-bottom: 8px;
  letter-spacing: -0.3px;
}

.form-subtitle {
  text-align: center;
  font-size: 15px;
  color: #4a5a72;
  margin-bottom: 24px;
  line-height: 1.5;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #1f2a44;
  margin-bottom: 6px;
  letter-spacing: 0.2px;
}

.form-group input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #e2e9f5;
  border-radius: 14px;
  font-size: 15px;
  background: #fafcff;
  transition: border 0.15s ease, box-shadow 0.15s ease;
  outline: none;
  color: #1a2639;
}

.form-group input:focus {
  border-color: #2a6df4;
  box-shadow: 0 0 0 4px rgba(42, 109, 244, 0.12);
  background: #ffffff;
}

.form-group input::placeholder {
  color: #9aabc0;
  font-weight: 400;
}

.password-box {
  display: flex;
  align-items: center;
  background: #fafcff;
  border-radius: 14px;
  border: 1.5px solid #e2e9f5;
  transition: border 0.15s ease, box-shadow 0.15s ease;
}

.password-box:focus-within {
  border-color: #2a6df4;
  box-shadow: 0 0 0 4px rgba(42, 109, 244, 0.12);
}

.password-box input {
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  padding: 14px 16px;
  flex: 1;
}

.password-box input:focus {
  box-shadow: none !important;
  border: none !important;
}

.show-btn {
  background: transparent;
  border: none;
  padding: 0 16px 0 8px;
  font-size: 14px;
  font-weight: 600;
  color: #2a6df4;
  cursor: pointer;
  white-space: nowrap;
  letter-spacing: 0.2px;
  transition: color 0.15s;
}

.show-btn:hover {
  color: #1a4fc3;
}

.forgot-password {
  text-align: right;
  margin: 8px 0 22px;
  font-size: 14px;
  font-weight: 500;
  color: #2a6df4;
  cursor: pointer;
  transition: color 0.15s;
}

.forgot-password:hover {
  color: #1a4fc3;
  text-decoration: underline;
}

.back-to-login {
  text-align: center;
  margin-top: 16px;
  font-size: 14px;
  font-weight: 500;
  color: #2a6df4;
  cursor: pointer;
  transition: color 0.15s;
}

.back-to-login:hover {
  color: #1a4fc3;
  text-decoration: underline;
}

.resend-otp {
  text-align: center;
  margin-top: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #6d7e98;
  cursor: pointer;
  transition: color 0.15s;
}

.resend-otp:hover {
  color: #2a6df4;
  text-decoration: underline;
}

.resend-otp.disabled {
  color: #9aabc0;
  cursor: not-allowed;
  text-decoration: none;
}

.forgot-error {
  margin: -4px 0 14px;
  padding: 10px 12px;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
}

.login-btn {
  width: 100%;
  padding: 16px;
  background: #1a4fc3;
  border: none;
  border-radius: 16px;
  color: #ffffff;
  font-size: 17px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  box-shadow: 0 8px 18px rgba(26, 79, 195, 0.25);
  letter-spacing: 0.3px;
}

.login-btn:hover {
  background: #0f3f9e;
  transform: scale(1.01);
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* Animation for loading states */
@keyframes pulse {
  0% { opacity: 1; }
  50% { opacity: 0.7; }
  100% { opacity: 1; }
}

.login-btn:disabled {
  animation: pulse 1.5s ease-in-out infinite;
}

/* Responsive */
@media (min-width: 768px) {
  .login-card {
    max-width: 480px;
    padding: 40px 38px 32px;
    border-radius: 32px;
  }
}

@media (max-width: 480px) {
  .login-card {
    padding: 24px 18px 20px;
    border-radius: 24px;
    margin: 35vh 0;
  }
  .login-page {
    background-size: 580px !important;
    background-position-y: 113px;
  }
  .form-title {
    font-size: 20px;
  }
  .form-subtitle {
    font-size: 13px;
  }
}
</style>