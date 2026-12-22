<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
const { playing } = useMotion()

// Hareketli ses dalgası + yumuşak ışık. videoSrc verilirse yerine video oynar.
const props = defineProps({
  videoSrc: { type: String, default: '' },
  tone: { type: String, default: 'green' }, // 'green' | 'warm'
})

const W = 1440 // bir periyodun genişliği; SVG iki periyot çizer, -%50 kayınca döngü kusursuz olur
function wave(cycles: number, amp: number, phase: number, mid = 200) {
  let d = ''
  for (let x = 0; x <= W * 2; x += 12) {
    const y = mid + amp * Math.sin((x / W) * Math.PI * 2 * cycles + phase)
      + amp * 0.35 * Math.sin((x / W) * Math.PI * 2 * cycles * 2.3 + phase * 1.7)
    d += (x === 0 ? 'M' : 'L') + x + ',' + y.toFixed(1)
  }
  return d
}
const layers = [
  { d: wave(2, 46, 0), o: 0.55, w: 2.2, t: 22 },
  { d: wave(3, 34, 1.2), o: 0.40, w: 1.6, t: 30 },
  { d: wave(1, 62, 2.4), o: 0.30, w: 2.6, t: 38 },
  { d: wave(4, 22, 3.1), o: 0.28, w: 1.2, t: 26 },
  { d: wave(2, 74, 4.2), o: 0.18, w: 3.2, t: 46 },
]

const video = ref<HTMLVideoElement | null>(null)
function sync() {
  if (!video.value) return
  playing.value ? video.value.play().catch(() => {}) : video.value.pause()
}
watch(playing, sync)
onMounted(sync)
</script>

<template>
  <div class="bd" :class="[tone, { paused: !playing }]" aria-hidden="true">
    <video
      v-if="props.videoSrc"
      ref="video"
      class="vid"
      :src="props.videoSrc"
      autoplay muted loop playsinline
    ></video>
    <template v-else>
      <div class="glow g1"></div>
      <div class="glow g2"></div>
      <svg class="waves" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id="wg-green" x1="0" x2="1">
            <stop offset="0" stop-color="#1ED760" stop-opacity="0" />
            <stop offset=".5" stop-color="#1ED760" />
            <stop offset="1" stop-color="#1ED760" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="wg-warm" x1="0" x2="1">
            <stop offset="0" stop-color="#e8e2d8" stop-opacity="0" />
            <stop offset=".5" stop-color="#e8e2d8" />
            <stop offset="1" stop-color="#e8e2d8" stop-opacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <div v-for="(l, i) in layers" :key="i" class="lane" :style="{ '--t': l.t + 's', '--o': l.o, '--dir': i % 2 ? 'reverse' : 'normal' }">
        <svg :viewBox="`0 0 ${W * 2} 400`" preserveAspectRatio="none">
          <path :d="l.d" fill="none" :stroke="`url(#wg-${tone})`" :stroke-width="l.w" vector-effect="non-scaling-stroke" />
        </svg>
      </div>
    </template>
    <div class="shade"></div>
  </div>
</template>

<style scoped>
.bd { position: absolute; inset: 0; overflow: hidden; background: #0a0a0a; }
.vid { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.15) 40%, rgba(0,0,0,.6)); }

.glow { position: absolute; border-radius: 50%; filter: blur(70px); animation: pulse 9s ease-in-out infinite alternate; }
.g1 { width: 46%; aspect-ratio: 1; left: -6%; top: 10%; background: radial-gradient(circle, rgba(30,215,96,.30), transparent 70%); }
.g2 { width: 40%; aspect-ratio: 1; right: -4%; bottom: -20%; background: radial-gradient(circle, rgba(30,215,96,.20), transparent 70%); animation-duration: 12s; animation-delay: -4s; }
.warm .g1 { background: radial-gradient(circle, rgba(232,226,216,.28), transparent 70%); }
.warm .g2 { background: radial-gradient(circle, rgba(232,226,216,.16), transparent 70%); }
@keyframes pulse {
  from { transform: scale(.85) translateY(0); opacity: .55; }
  to   { transform: scale(1.15) translateY(-6%); opacity: 1; }
}

.waves { position: absolute; width: 0; height: 0; }
.lane { position: absolute; left: 0; right: 0; top: 18%; bottom: 18%; overflow: hidden; opacity: var(--o); }
.lane svg { position: absolute; left: 0; top: 0; width: 200%; height: 100%; animation: flow var(--t) linear infinite var(--dir); }
@keyframes flow { from { transform: translateX(0); } to { transform: translateX(-50%); } }

.paused .glow, .paused .lane svg { animation-play-state: paused; }
</style>
