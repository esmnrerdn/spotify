<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
const { playing } = useMotion()
const roadImg = '/site/device-road.jpg'
const homeImg = '/site/device-home.jpg'
const tripImg = '/site/device-trip.jpg'

// Görsel eklemek istersen: dosyayı src/assets içine koy, import et ve img alanına ver.
const places = [
  { key: 'road', title: 'Yolda', text: "Spotify'ı Apple CarPlay, Android Auto veya aracındaki müzik sistemine bağla, yola konsantre ol.", img: roadImg, speed: 0.1 },
  { key: 'home', title: 'Evde', text: 'Akıllı telefon, TV ve oyun konsolu gibi cihazlarda dinle, tek bir ritmi kaçırmadan farklı cihazlara geçiş yap.', img: homeImg, speed: 0.03 },
  { key: 'trip', title: 'Seyahatte', text: 'Spotify akıllı saatlerde ve giyilebilir cihazlarda çalışır. Telefonunu almasan da müziğin hep yanında olur.', img: tripImg, speed: 0.16 },
]

// Kaydırınca sütunlar farklı hızlarda kayar (paralaks)
const root = ref<HTMLElement | null>(null)
const shift = ref([0, 0, 0])
let raf = 0
function update() {
  raf = 0
  if (!root.value) return
  const r = root.value.getBoundingClientRect()
  const mid = r.top + r.height / 2 - window.innerHeight / 2
  shift.value = places.map((p) => Math.round(mid * p.speed))
}
const schedule = () => { if (!raf) raf = requestAnimationFrame(update) }
onMounted(() => { update(); window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule) })
onBeforeUnmount(() => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); cancelAnimationFrame(raf) })
</script>

<template>
  <section ref="root" class="dev" :class="{ paused: !playing }">
    <header class="head">
      <h2>Spotify'la istediğin yerde dinle</h2>
      <p>Spotify'ı 2.000'i aşkın cihazda kullanabilirsin. Yani sen neredeysen müziğin de orada.</p>
    </header>

    <!-- Her zaman 3 sütun; dar ekranda oranlı küçülür -->
    <div class="cols">
      <article v-for="(p, i) in places" :key="p.key" :class="['col', 'c' + i]" :style="{ transform: `translateY(${shift[i]}px)` }">
        <div :class="['pic', p.key]">
          <img v-if="p.img" :src="p.img" :alt="p.title" loading="lazy" />
          <template v-else>
            <!-- yer tutucu sahneler (CSS çizim) -->
            <template v-if="p.key === 'road'">
              <span class="sky"></span><span class="sun"></span><span class="car"></span><span class="window"></span>
              <span class="note n1">♪</span><span class="note n2">♫</span>
            </template>
            <template v-if="p.key === 'home'">
              <span class="wall"></span><span class="curtain"></span><span class="couch"></span><span class="tv"></span><span class="plant"></span>
            </template>
            <template v-if="p.key === 'trip'">
              <span class="sky"></span><span class="island"></span><span class="sea"></span><span class="wave"></span><span class="rock"></span>
            </template>
          </template>
        </div>
        <h3>{{ p.title }}</h3>
        <p>{{ p.text }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.dev { background: #05775B; color: #fff; padding: clamp(48px, 8vw, 118px) 0 clamp(60px, 9vw, 130px); overflow: hidden; }
.head { text-align: center; padding: 0 20px; margin-bottom: clamp(36px, 7.4vw, 108px); }
h2 { margin: 0; font-size: clamp(24px, 4.5vw, 66px); line-height: 1.1; font-weight: 800; letter-spacing: -0.05em; }
.head p { margin: clamp(10px, 2vw, 30px) auto 0; max-width: 980px; font-size: clamp(12px, 1.6vw, 23px); line-height: 1.35; letter-spacing: -0.01em; }

.cols { display: grid; grid-template-columns: minmax(0, 445fr) minmax(0, 453fr) minmax(0, 529fr); gap: clamp(8px, 1.45vw, 21px); align-items: start; will-change: transform; }
.col { will-change: transform; }
.c1 { margin-top: 8vw; }
.c2 { margin-top: .6vw; }
.pic { position: relative; overflow: hidden; border-radius: 0 clamp(8px, 1.6vw, 24px) clamp(8px, 1.6vw, 24px) 0; aspect-ratio: 445 / 333; }
.c1 .pic { border-radius: clamp(8px, 1.6vw, 24px); aspect-ratio: 453 / 340; }
.c2 .pic { border-radius: clamp(8px, 1.6vw, 24px) 0 0 clamp(8px, 1.6vw, 24px); aspect-ratio: 529 / 375; }
.pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pic span { position: absolute; display: block; }
h3 { margin: clamp(6px, 1vw, 14px) 0 clamp(2px, .4vw, 6px); padding: 0 clamp(6px, 1.1vw, 16px); font-size: clamp(12px, 1.65vw, 24px); font-weight: 800; letter-spacing: -0.03em; }
.col p { margin: 0; padding: 0 clamp(6px, 1.1vw, 16px); font-size: clamp(9px, 1.15vw, 17px); line-height: 1.35; }

/* --- Yolda: araba camından gökyüzü --- */
.road { background: #2f6fd0; }
.road .sky { inset: 0; background: linear-gradient(180deg, #1b4fb8, #5f9ae6 60%, #a9c7ef); }
.road .sun { width: 26%; aspect-ratio: 1; right: 12%; top: 10%; border-radius: 50%; background: radial-gradient(circle, #fff6d0, #ffd36a 45%, transparent 70%); }
.road .car { left: -10%; right: -10%; bottom: -30%; height: 62%; border-radius: 50% 50% 0 0 / 40% 40% 0 0; background: linear-gradient(180deg, #e9ecef, #b9c0c8 50%, #8b939c); }
.road .window { left: 8%; right: 30%; bottom: 20%; height: 28%; border-radius: 40% 40% 6% 6%; background: linear-gradient(180deg, #23272e, #3d4550); box-shadow: inset 0 0 0 4px #cfd5db; }
.road .note { color: #fff; font-size: clamp(14px, 2.6vw, 38px); text-shadow: 0 2px 10px rgba(0,0,0,.3); animation: bob 3s ease-in-out infinite alternate; }
.n1 { left: 22%; top: 18%; } .n2 { left: 40%; top: 30%; animation-delay: -1.5s !important; }
@keyframes bob { to { transform: translateY(-30%); } }

/* --- Evde: oturma odası --- */
.home { background: #e9dcc8; }
.home .wall { inset: 0; background: linear-gradient(180deg, #f2e6d3, #e0cdb2); }
.home .curtain { left: 10%; right: 10%; top: 0; height: 42%; background: repeating-linear-gradient(90deg, #fbf3e4 0 7%, #efe1c9 7% 9%); border-bottom: 3px solid #d9c6a7; }
.home .tv { left: 34%; top: 46%; width: 32%; height: 18%; border-radius: 4px; background: linear-gradient(135deg, #1ed760, #0b7a3a); box-shadow: 0 0 0 4px #222; animation: glow 4s ease-in-out infinite alternate; }
.home .couch { left: -5%; right: -5%; bottom: -8%; height: 40%; border-radius: 30% 30% 0 0; background: linear-gradient(180deg, #c45b3c, #9b3f26); }
.home .plant { right: 6%; bottom: 20%; width: 14%; height: 38%; border-radius: 50% 50% 10% 10%; background: radial-gradient(ellipse at 50% 30%, #4f9a4a, #2f6a2c 70%); }
@keyframes glow { to { filter: hue-rotate(40deg) brightness(1.15); } }

/* --- Seyahatte: deniz kenarı --- */
.trip { background: #4b8fc9; }
.trip .sky { inset: 0 0 50% 0; background: linear-gradient(180deg, #7fb2dc, #b8d6ef); }
.trip .island { left: 35%; top: 40%; width: 40%; height: 12%; border-radius: 50% 50% 0 0; background: #5f7f92; }
.trip .sea { inset: 50% 0 0 0; background: linear-gradient(180deg, #2d79b8, #1b5d97); }
.trip .wave { left: 0; right: 0; top: 66%; height: 10%; background: repeating-linear-gradient(90deg, rgba(255,255,255,.75) 0 6%, transparent 6% 14%); filter: blur(2px); animation: drift 6s linear infinite; }
.trip .rock { left: -10%; right: -10%; bottom: -12%; height: 34%; border-radius: 40% 60% 0 0; background: linear-gradient(180deg, #c8a27a, #a27d58); }
@keyframes drift { to { background-position: 120px 0; } }

.paused .pic span { animation-play-state: paused !important; }
</style>
