<template>
  <div class="terms-wrapper">
    <div class="terms-page">
      <!-- Header -->
      <div class="page-header">
        <button class="back-btn" @click="goBack">
          <i class="bi bi-arrow-left"></i>
        </button>
        <h1>Terms & Conditions</h1>
        <div class="header-spacer"></div>
      </div>

      <!-- Last Updated -->
      <div class="last-updated">
        <i class="bi bi-clock-history"></i>
        <span>Last Updated: January 1, 2024</span>
      </div>

      <!-- Content -->
      <div class="terms-content">
        <div class="terms-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By using our School Management System application, you agree to comply with and be 
            bound by these Terms & Conditions. If you do not agree to these terms, please do not 
            use our application.
          </p>
        </div>

        <div class="terms-section">
          <h2>2. User Accounts</h2>
          <p>
            To use our application, you must create a student account. You are responsible for:
          </p>
          <ul>
            <li>Maintaining the confidentiality of your login credentials</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized use</li>
          </ul>
        </div>

        <div class="terms-section">
          <h2>3. User Responsibilities</h2>
          <p>As a user of our application, you agree to:</p>
          <ul>
            <li>Provide accurate and complete information</li>
            <li>Keep your profile information updated</li>
            <li>Use the application for educational purposes only</li>
            <li>Not share your account credentials with others</li>
            <li>Not attempt to gain unauthorized access to other users' data</li>
          </ul>
        </div>

        <div class="terms-section">
          <h2>4. Intellectual Property</h2>
          <p>
            All content, features, and functionality of our application, including but not limited 
            to text, graphics, logos, icons, and software, are owned by us and are protected by 
            copyright, trademark, and other intellectual property laws.
          </p>
          <p>
            You may not reproduce, distribute, modify, or create derivative works of any content 
            without our express written permission.
          </p>
        </div>

        <div class="terms-section">
          <h2>5. Data Privacy</h2>
          <p>
            We take your privacy seriously. Our data collection and usage practices are described 
            in our <a href="/privacy-policy" class="inline-link">Privacy Policy</a>. By using our 
            application, you consent to our data practices as described in that policy.
          </p>
        </div>

        <div class="terms-section">
          <h2>6. Prohibited Activities</h2>
          <p>You agree not to engage in any of the following:</p>
          <ul>
            <li>Using the application for any unlawful purpose</li>
            <li>Attempting to interfere with or disrupt the application</li>
            <li>Transmitting viruses or malicious code</li>
            <li>Harassing or threatening other users</li>
            <li>Impersonating another person or entity</li>
          </ul>
        </div>

        <div class="terms-section">
          <h2>7. Termination</h2>
          <p>
            We reserve the right to suspend or terminate your account at any time, without notice, 
            for conduct that we believe violates these terms or is harmful to other users, us, or 
            third parties, or for any other reason.
          </p>
          <p>
            Upon termination, your right to use the application will immediately cease, and we may 
            delete or archive your account data.
          </p>
        </div>

        <div class="terms-section">
          <h2>8. Disclaimer of Warranties</h2>
          <p>
            Our application is provided "as is" and "as available" without any warranties of any 
            kind, either express or implied. We do not warrant that the application will be 
            uninterrupted, error-free, or free of viruses or other harmful components.
          </p>
          <p>
            We make no warranties about the accuracy, reliability, completeness, or timeliness of 
            the content, services, or materials provided through the application.
          </p>
        </div>

        <div class="terms-section">
          <h2>9. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, we shall not be liable for any indirect, 
            incidental, special, consequential, or punitive damages, including but not limited to 
            loss of profits, data, or goodwill, arising from or related to your use of the 
            application.
          </p>
        </div>

        <div class="terms-section">
          <h2>10. Indemnification</h2>
          <p>
            You agree to indemnify and hold us harmless from any claims, losses, damages, 
            liabilities, and expenses (including legal fees) arising from your use of the 
            application or your violation of these terms.
          </p>
        </div>

        <div class="terms-section">
          <h2>11. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. We will notify you of any 
            changes by posting the new terms on this page and updating the "Last Updated" date. 
            Your continued use of the application after such changes constitutes your acceptance 
            of the new terms.
          </p>
        </div>

        <div class="terms-section">
          <h2>12. Governing Law</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of the 
            jurisdiction in which the school operates, without regard to its conflict of law 
            provisions.
          </p>
        </div>

        <div class="terms-section">
          <h2>13. Contact Information</h2>
          <p>
            If you have any questions or concerns about these terms, please contact us:
          </p>
          <div class="contact-info">
            <p><i class="bi bi-envelope"></i> Email: legal@schoolmanagement.com</p>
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

.terms-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #f8fafc;
}

.terms-page {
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

/* Terms Content */
.terms-content {
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #eef0f2;
  padding: 30px 28px;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.05);
}

.terms-section {
  margin-bottom: 28px;
}

.terms-section:last-child {
  margin-bottom: 0;
}

.terms-section h2 {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
}

.terms-section p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4b5563;
  margin-bottom: 10px;
}

.terms-section ul {
  list-style: none;
  padding-left: 0;
  margin-top: 8px;
}

.terms-section ul li {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4b5563;
  padding: 4px 0 4px 24px;
  position: relative;
}

.terms-section ul li::before {
  content: "•";
  position: absolute;
  left: 4px;
  color: #2563eb;
  font-weight: 700;
}

.terms-section ul li strong {
  color: #1a1a2e;
}

.inline-link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 500;
}

.inline-link:hover {
  text-decoration: underline;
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
  .terms-page {
    padding: 20px 16px 40px;
  }

  .page-header h1 {
    font-size: 20px;
  }

  .terms-content {
    padding: 22px 18px;
  }

  .terms-section h2 {
    font-size: 16px;
  }

  .terms-section p,
  .terms-section ul li {
    font-size: 13.5px;
  }

  .contact-info {
    padding: 14px 16px;
  }
}

@media (max-width: 480px) {
  .terms-page {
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

  .terms-content {
    padding: 18px 14px;
    border-radius: 12px;
  }

  .terms-section {
    margin-bottom: 20px;
  }

  .terms-section h2 {
    font-size: 15px;
  }

  .terms-section p,
  .terms-section ul li {
    font-size: 13px;
  }

  .terms-section ul li {
    padding: 3px 0 3px 20px;
  }

  .contact-info p {
    font-size: 13px;
  }
}
</style>