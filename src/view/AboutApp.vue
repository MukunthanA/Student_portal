<template>
  <div class="about-wrapper">
    <div class="about-page">
      <!-- Header -->
      <div class="page-header">
        <button class="back-btn" @click="goBack">
          <i class="bi bi-arrow-left"></i>
        </button>
        <h1>About App</h1>
        <div class="header-spacer"></div>
      </div>

      <!-- Content -->
      <div class="about-content">
        <!-- App Logo & Info -->
        <div class="app-info-card">
          <div class="app-logo">
            <i class="bi bi-mortarboard-fill"></i>
          </div>
          <h2>School Management System</h2>
          <p class="app-tagline">Smart Learning, Better Future</p>
          <div class="app-version">
            <span class="version-badge">Version 2.0.1</span>
            <span class="build-badge">Build #2024.01</span>
          </div>
        </div>

        <!-- App Description -->
        <div class="about-section">
          <h3><i class="bi bi-info-circle"></i> About</h3>
          <p>
            The School Management System is a comprehensive mobile application designed to 
            streamline communication between schools, students, and parents. Our platform provides 
            real-time access to homework, attendance, transport tracking, and academic progress.
          </p>
          <p>
            Built with modern technology and user-centered design, we aim to make education 
            management easier and more efficient for everyone involved.
          </p>
        </div>

        <!-- Features -->
        <div class="about-section">
          <h3><i class="bi bi-star"></i> Key Features</h3>
          <div class="features-grid">
            <div class="feature-item">
              <div class="feature-icon" style="background: #DBEAFE; color: #2563EB;">
                <i class="bi bi-book"></i>
              </div>
              <div class="feature-text">
                <h4>Homework Management</h4>
                <p>View and track daily homework assignments</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon" style="background: #DCFCE7; color: #16A34A;">
                <i class="bi bi-calendar-check"></i>
              </div>
              <div class="feature-text">
                <h4>Attendance Tracking</h4>
                <p>Monitor attendance records and reports</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon" style="background: #FEF3C7; color: #F59E0B;">
                <i class="bi bi-truck"></i>
              </div>
              <div class="feature-text">
                <h4>Transport Tracking</h4>
                <p>Real-time school bus location tracking</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon" style="background: #EDE9FE; color: #7C3AED;">
                <i class="bi bi-person"></i>
              </div>
              <div class="feature-text">
                <h4>Student Profile</h4>
                <p>Complete student information management</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon" style="background: #FCE4EC; color: #E11D48;">
                <i class="bi bi-bell"></i>
              </div>
              <div class="feature-text">
                <h4>Real-time Notifications</h4>
                <p>Instant updates on important events</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon" style="background: #E0F7FA; color: #0891B2;">
                <i class="bi bi-shield"></i>
              </div>
              <div class="feature-text">
                <h4>Secure & Private</h4>
                <p>Enterprise-grade security for your data</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Technology Stack -->
        <div class="about-section">
          <h3><i class="bi bi-code-square"></i> Technology Stack</h3>
          <div class="tech-stack">
            <div class="tech-item">
              <span class="tech-name">Vue.js</span>
              <span class="tech-version">3.x</span>
            </div>
            <div class="tech-item">
              <span class="tech-name">Vue Router</span>
              <span class="tech-version">4.x</span>
            </div>
            <div class="tech-item">
              <span class="tech-name">Bootstrap Icons</span>
              <span class="tech-version">1.11</span>
            </div>
            <div class="tech-item">
              <span class="tech-name">API Client</span>
              <span class="tech-version">RESTful</span>
            </div>
          </div>
        </div>

        <!-- Developers -->
        <div class="about-section">
          <h3><i class="bi bi-people"></i> Development Team</h3>
          <p>
            This application is developed and maintained by our dedicated team of engineers 
            and designers who are passionate about education technology.
          </p>
          <div class="team-grid">
            <div class="team-member">
              <div class="team-avatar">👨‍💻</div>
              <div class="team-info">
                <h4>Lead Developer</h4>
                <p>Full Stack Engineering</p>
              </div>
            </div>
            <div class="team-member">
              <div class="team-avatar">👩‍🎨</div>
              <div class="team-info">
                <h4>UI/UX Designer</h4>
                <p>User Experience Design</p>
              </div>
            </div>
            <div class="team-member">
              <div class="team-avatar">🧑‍🔧</div>
              <div class="team-info">
                <h4>QA Engineer</h4>
                <p>Quality Assurance</p>
              </div>
            </div>
            <div class="team-member">
              <div class="team-avatar">📊</div>
              <div class="team-info">
                <h4>Product Manager</h4>
                <p>Product Strategy & Roadmap</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact & Links -->
        <div class="about-section">
          <h3><i class="bi bi-link-45deg"></i> Useful Links</h3>
          <div class="links-grid">
            <router-link to="/privacy-policy" class="link-item">
              <i class="bi bi-shield-check"></i>
              Privacy Policy
              <i class="bi bi-chevron-right link-arrow"></i>
            </router-link>
            <router-link to="/terms" class="link-item">
              <i class="bi bi-file-text"></i>
              Terms & Conditions
              <i class="bi bi-chevron-right link-arrow"></i>
            </router-link>
            <router-link to="/help-support" class="link-item">
              <i class="bi bi-question-circle"></i>
              Help & Support
              <i class="bi bi-chevron-right link-arrow"></i>
            </router-link>
          </div>
        </div>

        <!-- Footer -->
        <div class="about-footer">
          <p class="copyright">
            &copy; 2024 School Management System. All rights reserved.
          </p>
          <p class="made-with">
            Made with ❤️ for education
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const goBack = () => {
  router.back();
};
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.about-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #f8fafc;
}

.about-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px 24px 60px;
}

/* Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid #eef0f2;
}

.back-btn {
  background: #ffffff;
  border: 1px solid #eef0f2;
  border-radius: 12px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: 0.2s;
  font-size: 18px;
  color: #1a1a2e;
}

.back-btn:hover {
  background: #f1f5f9;
  transform: translateX(-2px);
}

.page-header h1 {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a2e;
}

.header-spacer {
  width: 44px;
}

/* About Content */
.about-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* App Info Card */
.app-info-card {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  border-radius: 20px;
  padding: 40px 30px;
  text-align: center;
  color: white;
}

.app-logo {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.app-logo i {
  font-size: 40px;
}

.app-info-card h2 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 4px;
}

.app-tagline {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 16px;
}

.app-version {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.version-badge,
.build-badge {
  padding: 4px 14px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

/* About Sections */
.about-section {
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #eef0f2;
  padding: 24px 28px;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
}

.about-section h3 {
  font-size: 17px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.about-section h3 i {
  color: #2563eb;
  font-size: 18px;
}

.about-section p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4b5563;
  margin-bottom: 12px;
}

.about-section p:last-child {
  margin-bottom: 0;
}

/* Features Grid */
.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #eef0f2;
}

.feature-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.feature-text h4 {
  font-size: 13.5px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 2px;
}

.feature-text p {
  font-size: 12.5px;
  color: #6b7280;
  line-height: 1.5;
  margin-bottom: 0;
}

/* Tech Stack */
.tech-stack {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.tech-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #eef0f2;
}

.tech-name {
  font-size: 13.5px;
  font-weight: 500;
  color: #1a1a2e;
}

.tech-version {
  font-size: 12px;
  color: #6b7280;
  background: #ffffff;
  padding: 2px 10px;
  border-radius: 12px;
  border: 1px solid #eef0f2;
}

/* Team Grid */
.team-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  margin-top: 6px;
}

.team-member {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: #f8fafc;
  border-radius: 12px;
  border: 1px solid #eef0f2;
}

.team-avatar {
  font-size: 28px;
  flex-shrink: 0;
}

.team-info h4 {
  font-size: 13.5px;
  font-weight: 600;
  color: #1a1a2e;
}

.team-info p {
  font-size: 12.5px;
  color: #6b7280;
  margin-bottom: 0;
}

/* Links Grid */
.links-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.link-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #eef0f2;
  color: #1a1a2e;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: 0.2s;
}

.link-item:hover {
  background: #f1f5f9;
  border-color: #2563eb;
}

.link-item i:first-child {
  color: #2563eb;
  font-size: 16px;
}

.link-arrow {
  margin-left: auto;
  color: #9ca3af;
  font-size: 14px;
}

/* About Footer */
.about-footer {
  text-align: center;
  padding: 16px 0;
}

.about-footer p {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 4px;
}

.about-footer .made-with {
  font-size: 13px;
  color: #9ca3af;
}

/* Responsive */
@media (max-width: 768px) {
  .about-page {
    padding: 20px 16px 40px;
  }

  .page-header h1 {
    font-size: 20px;
  }

  .app-info-card {
    padding: 30px 20px;
  }

  .app-info-card h2 {
    font-size: 20px;
  }

  .about-section {
    padding: 20px 18px;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .team-grid {
    grid-template-columns: 1fr;
  }

  .tech-stack {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .about-page {
    padding: 14px 12px 30px;
  }

  .page-header h1 {
    font-size: 18px;
  }

  .back-btn {
    width: 38px;
    height: 38px;
    font-size: 16px;
  }

  .header-spacer {
    width: 38px;
  }

  .app-info-card {
    padding: 24px 16px;
    border-radius: 16px;
  }

  .app-logo {
    width: 64px;
    height: 64px;
  }

  .app-logo i {
    font-size: 32px;
  }

  .app-info-card h2 {
    font-size: 18px;
  }

  .about-section {
    padding: 16px 14px;
    border-radius: 12px;
  }

  .about-section h3 {
    font-size: 15px;
  }

  .about-section p {
    font-size: 13.5px;
  }

  .feature-item {
    padding: 12px;
  }

  .feature-icon {
    width: 34px;
    height: 34px;
    font-size: 15px;
  }

  .feature-text h4 {
    font-size: 13px;
  }

  .team-member {
    padding: 12px;
  }

  .link-item {
    padding: 10px 14px;
    font-size: 13px;
  }

  .about-footer p {
    font-size: 12px;
  }
}
</style>