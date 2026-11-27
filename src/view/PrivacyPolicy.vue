<template>
  <div class="privacy-wrapper">
    <div class="privacy-page">
      <!-- Header -->
      <div class="page-header">
        <button class="back-btn" @click="goBack">
          <i class="bi bi-arrow-left"></i>
        </button>
        <h1>Privacy Policy</h1>
        <div class="header-spacer"></div>
      </div>

      <!-- Last Updated -->
      <div class="last-updated">
        <i class="bi bi-clock-history"></i>
        <span>Last Updated: January 1, 2024</span>
      </div>

      <!-- Content -->
      <div class="privacy-content">
        <div class="policy-section">
          <h2>1. Introduction</h2>
          <p>
            Welcome to our School Management System. We respect your privacy and are committed to 
            protecting your personal data. This privacy policy will inform you about how we look 
            after your personal data when you use our application and tell you about your privacy 
            rights and how the law protects you.
          </p>
        </div>

        <div class="policy-section">
          <h2>2. Information We Collect</h2>
          <p>We may collect and process the following data about you:</p>
          <ul>
            <li><strong>Personal Identification Information:</strong> Name, student ID, date of birth, gender, blood group</li>
            <li><strong>Contact Information:</strong> Email address, phone numbers (student, mother, father)</li>
            <li><strong>Academic Information:</strong> Class, section, roll number, school name</li>
            <li><strong>Usage Data:</strong> How you interact with our application, features you use</li>
            <li><strong>Device Information:</strong> Device type, operating system, browser type</li>
          </ul>
        </div>

        <div class="policy-section">
          <h2>3. How We Use Your Information</h2>
          <p>We use your personal data for the following purposes:</p>
          <ul>
            <li>To provide and maintain our school management services</li>
            <li>To manage student profiles and academic records</li>
            <li>To send notifications about homework, attendance, and school events</li>
            <li>To improve our application and user experience</li>
            <li>To comply with legal obligations</li>
          </ul>
        </div>

        <div class="policy-section">
          <h2>4. Data Storage and Security</h2>
          <p>
            We store your data securely using industry-standard encryption and security measures. 
            Your personal information is stored on secure servers and is only accessible to authorized 
            personnel. We regularly review our security procedures to ensure your data remains safe.
          </p>
        </div>

        <div class="policy-section">
          <h2>5. Data Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share 
            your data with:
          </p>
          <ul>
            <li>School authorities and teachers for academic purposes</li>
            <li>Service providers who assist in operating our application</li>
            <li>Law enforcement when required by law</li>
          </ul>
        </div>

        <div class="policy-section">
          <h2>6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to processing of your data</li>
            <li>Data portability</li>
          </ul>
        </div>

        <div class="policy-section">
          <h2>7. Cookies</h2>
          <p>
            We use cookies to enhance your experience on our application. Cookies are small files 
            stored on your device that help us remember your preferences and improve our services. 
            You can choose to disable cookies in your browser settings.
          </p>
        </div>

        <div class="policy-section">
          <h2>8. Third-Party Links</h2>
          <p>
            Our application may contain links to third-party websites. We are not responsible for 
            the privacy practices or content of these external sites. We encourage you to review 
            their privacy policies before providing any personal information.
          </p>
        </div>

        <div class="policy-section">
          <h2>9. Children's Privacy</h2>
          <p>
            Our application is designed for use by students under the supervision of parents, 
            guardians, or school authorities. We do not knowingly collect personal information 
            from children without parental consent. If you believe we have collected such data, 
            please contact us immediately.
          </p>
        </div>

        <div class="policy-section">
          <h2>10. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of any changes 
            by posting the new policy on this page and updating the "Last Updated" date. We encourage 
            you to review this policy periodically.
          </p>
        </div>

        <div class="policy-section">
          <h2>11. Contact Us</h2>
          <p>
            If you have any questions about this privacy policy or our data practices, please 
            contact us:
          </p>
          <div class="contact-info">
            <p><i class="bi bi-envelope"></i> Email: privacy@schoolmanagement.com</p>
            <p><i class="bi bi-telephone"></i> Phone: +1 (555) 123-4567</p>
            <p><i class="bi bi-geo-alt"></i> Address: 123 Education Street, Learning City, 10001</p>
          </div>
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

.privacy-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #f8fafc;
}

.privacy-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 30px 24px 60px;
}

/* Header */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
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

/* Last Updated */
.last-updated {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #6b7280;
  font-size: 13px;
  margin-bottom: 30px;
  padding: 8px 14px;
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid #eef0f2;
}

.last-updated i {
  font-size: 16px;
}

/* Privacy Content */
.privacy-content {
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #eef0f2;
  padding: 30px 28px;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
}

.policy-section {
  margin-bottom: 28px;
}

.policy-section:last-child {
  margin-bottom: 0;
}

.policy-section h2 {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
}

.policy-section p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4b5563;
  margin-bottom: 10px;
}

.policy-section ul {
  list-style: none;
  padding-left: 0;
  margin-top: 8px;
}

.policy-section ul li {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4b5563;
  padding: 4px 0 4px 24px;
  position: relative;
}

.policy-section ul li::before {
  content: "•";
  position: absolute;
  left: 4px;
  color: #2563eb;
  font-weight: 700;
}

.policy-section ul li strong {
  color: #1a1a2e;
}

/* Contact Info */
.contact-info {
  background: #f8fafc;
  border-radius: 12px;
  padding: 16px 20px;
  margin-top: 8px;
}

.contact-info p {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
  font-size: 14px;
  color: #1a1a2e;
}

.contact-info p:last-child {
  margin-bottom: 0;
}

.contact-info p i {
  color: #2563eb;
  font-size: 16px;
  width: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .privacy-page {
    padding: 20px 16px 40px;
  }

  .page-header h1 {
    font-size: 20px;
  }

  .privacy-content {
    padding: 22px 18px;
  }

  .policy-section h2 {
    font-size: 16px;
  }

  .policy-section p,
  .policy-section ul li {
    font-size: 13.5px;
  }

  .contact-info {
    padding: 14px 16px;
  }
}

@media (max-width: 480px) {
  .privacy-page {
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

  .privacy-content {
    padding: 18px 14px;
    border-radius: 12px;
  }

  .policy-section {
    margin-bottom: 20px;
  }

  .policy-section h2 {
    font-size: 15px;
  }

  .policy-section p,
  .policy-section ul li {
    font-size: 13px;
  }

  .policy-section ul li {
    padding: 3px 0 3px 20px;
  }

  .contact-info p {
    font-size: 13px;
  }
}
</style>