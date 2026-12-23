<template>
  <transition name="bday-fade">
    <div v-if="show" class="bday-overlay" @click.self="closePopup">
      <!-- Floating Balloons -->
      <div class="balloons-layer" aria-hidden="true">
        <div
          v-for="b in balloons"
          :key="b.id"
          class="balloon"
          :style="{
            left: b.left + '%',
            backgroundColor: b.color,
            animationDuration: b.duration + 's',
            animationDelay: b.delay + 's',
            transform: `scale(${b.scale})`
          }"
        >
          <span class="balloon-shine"></span>
          <span class="balloon-knot" :style="{ borderBottomColor: b.color }"></span>
          <span class="balloon-string"></span>
        </div>
      </div>

      <!-- Blasting Confetti Poppers -->
      <div class="confetti-layer" aria-hidden="true">
        <span
          v-for="c in confettiPieces"
          :key="c.id"
          class="confetti-piece"
          :class="c.shape"
          :style="{
            left: c.originX + '%',
            bottom: c.originY + '%',
            backgroundColor: c.color,
            width: c.size + 'px',
            height: (c.shape === 'ribbon' ? c.size * 2.2 : c.size) + 'px',
            '--dx': c.dx + 'vw',
            '--dy': c.dy + 'vh',
            '--rot': c.rot + 'deg',
            animationDuration: c.duration + 's',
            animationDelay: c.delay + 's'
          }"
        ></span>
      </div>

      <!-- Celebration Card -->
      <div class="bday-card" role="dialog" aria-modal="true" aria-label="Happy Birthday">
        <button type="button" class="bday-close" @click="closePopup" aria-label="Close">
          &times;
        </button>

        <div class="bday-emoji-top">🎉 🎂 🎉</div>

        <h2 class="bday-title">Happy Birthday!</h2>
        <p class="bday-name">{{ studentName || "Dear Student" }}</p>

        <p class="bday-message">
          Wishing you a joyful day filled with laughter, learning, and wonderful surprises.
          May this new year bring you success and happiness!
        </p>

        <div class="bday-actions">
          <button type="button" class="bday-btn-pop" @click="blastAgain">
            🎊 Pop Again!
          </button>
          <button type="button" class="bday-btn-primary" @click="closePopup">
            Thank You!
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  student: {
    type: Object,
    default: () => ({})
  }
});

const show = ref(false);
const burstKey = ref(0);

const studentName = computed(() => String(props.student?.name || "").trim());

const colors = [
  "#ff4d6d",
  "#ffb703",
  "#3a86ff",
  "#06d6a0",
  "#8338ec",
  "#fb5607",
  "#ff006e",
  "#ffd166"
];

const balloons = computed(() =>
  Array.from({ length: 14 }, (_, i) => ({
    id: `b-${i}-${burstKey.value}`,
    left: 4 + (i * 7) % 92,
    color: colors[i % colors.length],
    duration: 5.5 + (i % 4) * 1.1,
    delay: (i % 5) * 0.35,
    scale: 0.8 + (i % 3) * 0.16
  }))
);

const confettiPieces = computed(() => {
  const pieces = [];
  const total = 70;
  for (let i = 0; i < total; i++) {
    const fromLeft = i < total / 2;
    const spreadAngle = fromLeft
      ? 20 + Math.random() * 50
      : 110 + Math.random() * 50;
    const power = 25 + Math.random() * 55;
    const rad = (spreadAngle * Math.PI) / 180;
    const dx = Math.cos(rad) * power;
    const dy = -Math.abs(Math.sin(rad) * (power + 25));
    pieces.push({
      id: `c-${i}-${burstKey.value}`,
      originX: fromLeft ? 4 : 96,
      originY: 6,
      color: colors[i % colors.length],
      shape: i % 3 === 0 ? "circle" : i % 3 === 1 ? "ribbon" : "square",
      size: 6 + (i % 4) * 2,
      dx: dx.toFixed(1),
      dy: dy.toFixed(1),
      rot: Math.round((Math.random() - 0.5) * 1080),
      duration: (1.9 + Math.random() * 1.4).toFixed(2),
      delay: (Math.random() * 0.35).toFixed(2)
    });
  }
  return pieces;
});

function parseMonthDay(dobRaw) {
  if (!dobRaw) return null;
  const s = String(dobRaw).trim();
  if (!s || s.startsWith("0000-00-00")) return null;

  // YYYY-MM-DD or YYYY/MM/DD (optionally with time)
  let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (m) {
    return { month: Number(m[2]), day: Number(m[3]) };
  }

  // DD-MM-YYYY or DD/MM/YYYY
  m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if (m) {
    return { month: Number(m[2]), day: Number(m[1]) };
  }

  const parsed = new Date(s);
  if (Number.isNaN(parsed.getTime())) return null;
  return { month: parsed.getMonth() + 1, day: parsed.getDate() };
}

function getTodayIsoAndParts() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  return {
    iso: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
    month: m,
    day: d
  };
}

function checkBirthday() {
  const dob = props.student?.dob;
  const md = parseMonthDay(dob);
  if (!md) return;

  const today = getTodayIsoAndParts();
  if (md.month !== today.month || md.day !== today.day) return;

  const studentKey = String(
    props.student?.student_id ||
    props.student?.id ||
    localStorage.getItem("student_id") ||
    props.student?.student_code ||
    "student"
  );
  const storageKey = `bday_shown_${studentKey}_${today.iso}`;
  if (localStorage.getItem(storageKey) === "1") return;

  burstKey.value += 1;
  show.value = true;
}

function blastAgain() {
  burstKey.value += 1;
}

function closePopup() {
  const today = getTodayIsoAndParts();
  const studentKey = String(
    props.student?.student_id ||
    props.student?.id ||
    localStorage.getItem("student_id") ||
    props.student?.student_code ||
    "student"
  );
  localStorage.setItem(`bday_shown_${studentKey}_${today.iso}`, "1");
  show.value = false;
}

watch(
  () => [props.student?.dob, props.student?.id, props.student?.student_id],
  () => {
    checkBirthday();
  },
  { immediate: true }
);
</script>

<style scoped>
.bday-overlay {
  position: fixed;
  inset: 0;
  z-index: 100000;
  background: rgba(15, 23, 42, 0.58);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overflow: hidden;
}

/* Balloons */
.balloons-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.balloon {
  position: absolute;
  bottom: -120px;
  width: 52px;
  height: 64px;
  border-radius: 50% 50% 48% 48% / 55% 55% 45% 45%;
  box-shadow: inset -8px -10px 18px rgba(0, 0, 0, 0.14);
  animation: floatUp linear infinite;
}

.balloon-shine {
  position: absolute;
  top: 12px;
  left: 11px;
  width: 11px;
  height: 18px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.45);
  transform: rotate(22deg);
}

.balloon-knot {
  position: absolute;
  bottom: -7px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-bottom: 8px solid;
}

.balloon-string {
  position: absolute;
  top: 68px;
  left: 50%;
  width: 1.5px;
  height: 68px;
  background: rgba(255, 255, 255, 0.65);
  transform: translateX(-50%);
}

@keyframes floatUp {
  0% {
    bottom: -140px;
    opacity: 0.95;
  }
  100% {
    bottom: 115vh;
    opacity: 0.85;
  }
}

/* Confetti Poppers */
.confetti-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.confetti-piece {
  position: absolute;
  border-radius: 2px;
  opacity: 0;
  animation: popBlast ease-out forwards;
}

.confetti-piece.circle {
  border-radius: 50%;
}

.confetti-piece.ribbon {
  border-radius: 4px;
}

@keyframes popBlast {
  0% {
    opacity: 1;
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
  70% {
    opacity: 1;
    transform: translate(var(--dx), var(--dy)) rotate(calc(var(--rot) * 0.7)) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(calc(var(--dx) * 1.15), calc(var(--dy) + 38vh)) rotate(var(--rot)) scale(0.85);
  }
}

/* Card */
.bday-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 440px;
  background: linear-gradient(180deg, #fffdf7 0%, #ffffff 100%);
  border-radius: 26px;
  padding: 32px 26px 26px;
  text-align: center;
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.35);
  border: 2px solid #fde68a;
  animation: cardPop 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  font-family: Inter, system-ui, sans-serif;
}

@keyframes cardPop {
  0% {
    opacity: 0;
    transform: scale(0.8) translateY(24px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.bday-close {
  position: absolute;
  top: 12px;
  right: 14px;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #f1f5f9;
  color: #475569;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.bday-close:hover {
  background: #e2e8f0;
  color: #0f172a;
}

.bday-emoji-top {
  font-size: 40px;
  margin-bottom: 8px;
  animation: bounce 1.3s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-7px);
  }
}

.bday-title {
  margin: 0;
  font-size: 1.85rem;
  font-weight: 800;
  background: linear-gradient(90deg, #ff4d6d, #f59e0b, #2563eb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bday-name {
  margin: 6px 0 12px;
  font-size: 1.2rem;
  font-weight: 700;
  color: #0f172a;
}

.bday-message {
  margin: 0 0 22px;
  font-size: 0.9rem;
  line-height: 1.55;
  color: #475569;
}

.bday-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;
}

.bday-btn-pop {
  border: 1.5px solid #f59e0b;
  background: #fffbeb;
  color: #b45309;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
}

.bday-btn-pop:hover {
  background: #fef3c7;
}

.bday-btn-primary {
  border: none;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  padding: 10px 22px;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.3);
}

.bday-btn-primary:hover {
  filter: brightness(1.06);
}

.bday-fade-enter-active,
.bday-fade-leave-active {
  transition: opacity 0.25s ease;
}

.bday-fade-enter-from,
.bday-fade-leave-to {
  opacity: 0;
}
</style>
