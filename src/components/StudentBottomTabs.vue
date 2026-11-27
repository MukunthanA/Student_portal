<template>
  <nav class="bottom-nav" role="navigation" aria-label="Bottom navigation">
    <router-link
      v-for="item in navItems"
      :key="item.to"
      :to="item.to"
      class="nav-item"
      active-class="active"
      exact-active-class="exact-active"
    >
      <i :class="['bi', item.icon]"></i>
      <span>{{ item.label }}</span>
    </router-link>
  </nav>
</template>

<script setup>
const navItems = [
  { to: '/dashboard', icon: 'bi-house-door-fill', label: 'Home' },
  { to: '/attendance', icon: 'bi-calendar-check', label: 'Attendance' },
  { to: '/StudentTransport', icon: 'bi-truck', label: 'Transport' },
  { to: '/StudentProfile', icon: 'bi-person', label: 'Profile' }
]
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 92%;
  max-width: 480px;
  background: #ffffff;
  border-radius: 22px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  z-index: 1000;
  padding: 14px 8px;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.nav-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  flex: 1;
  text-decoration: none;
  color: #8a93a3;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 4px 4px;
  border-radius: 16px;
  position: relative;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.nav-item i {
  font-size: 22px;
  line-height: 1;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-item span {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 12px;
  letter-spacing: 0.1px;
  color: inherit;
}

.nav-item:hover {
  color: #1565ff;
}

.nav-item.active {
  color: #1565ff;
}

.nav-item.active span {
  font-weight: 600;
}

.nav-item:active {
  transform: scale(0.96);
}

/* Hide on desktop */
@media (min-width: 768px) {
  .bottom-nav {
    display: none;
  }
}

/* Mobile responsive adjustments */
@media (max-width: 480px) {
  .bottom-nav {
    width: 95%;
    bottom: 16px;
    padding: 12px 6px;
  }

  .nav-item i {
    font-size: 20px;
  }

  .nav-item span {
    font-size: 11px;
  }
}

/* Safe area support for notch phones */
@supports (padding: max(0px)) {
  .bottom-nav {
    padding-bottom: max(12px, env(safe-area-inset-bottom));
  }
}
</style>