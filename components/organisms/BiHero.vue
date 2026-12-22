<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
const props = defineProps<{ trial: string; price: string; ctaTo: string }>()
const { playing } = useMotion()
const videoSrc = '/videos/screen-bg.mp4'

/*
  Scroll senaryosu (ekran kaydındaki gibi):
  1) Sayfa açılınca sağda yuvarlak içinde video oynar, başlıktaki son kelime sürekli değişir.
  2) Aşağı kaydırdıkça yuvarlak büyür, tüm ekranı kaplar; başlık ve teklif kutusu yukarı çıkar.
  3) Tam ekran videonun üzerinde alıntı yazısı belirir; video bir süre sabit kalır, sonra sayfa devam eder.
*/

// ---- Değişen kelimeler (son satır) ----
const words = [
  { t: 'videolar', s: 1 },
  { t: 'müzik', s: 1 },
  { t: 'sanatçılar', s: 0.9 },
  { t: 'hayranlar', s: 0.95 },
  { t: 'canlı etkinlikler', s: 0.6 },
]
const idx = ref(0)
const word = computed(() => words[idx.value])
let timer: ReturnType<typeof setInterval> | null = null
function startTimer() {
  stopTimer()
  timer = setInterval(() => { idx.value = (idx.value + 1) % words.length }, 2400)
}
function stopTimer() { if (timer) clearInterval(timer); timer = null }
watch(playing, (v) => (v ? startTimer() : stopTimer()))

// ---- Scroll ile büyüyen yuvarlak ----
const stage = ref<HTMLElement | null>(null)
const clipEl = ref<HTMLElement | null>(null)
const contentEl = ref<HTMLElement | null>(null)
const quoteEl = ref<HTMLElement | null>(null)
let raf = 0

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

function update() {
  raf = 0
  const st = stage.value
  if (!st) return
  const vw = window.innerWidth
  const vh = window.innerHeight
  const top = st.offsetTop // üstteki şerit + navbar yüksekliği
  const D = vh * 1.5       // büyüme mesafesi
  const E = vh * 0.7       // tam ekranda bekleme mesafesi

  const h = Math.round(vh + D + E - top)
  if (st.style.height !== h + 'px') st.style.height = h + 'px'

  const s = window.scrollY
  const p = clamp01(s / D)
  const e = ease(p)

  // yuvarlağın ilk hali (CSS'teki eski disk ölçüleriyle aynı)
  const W0 = Math.min(763, Math.max(320, vw * 0.52))
  const r0 = W0 / 2
  const cx0 = vw + Math.min(120, Math.max(0, vw * 0.02)) - W0 / 2
  const cy0 = (vh - top) / 2 + 20
  const rEnd = Math.hypot(vw, vh) / 2 + 12

  const r = lerp(r0, rEnd, e)
  const cx = lerp(cx0, vw / 2, e)
  const cy = lerp(cy0, vh / 2, e)

  if (clipEl.value) {
    clipEl.value.style.clipPath = `circle(${r.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`
    const base = vw <= 700 ? 0.5 : 1
    clipEl.value.style.opacity = String(lerp(base, 1, e))
  }
  // başlık: sayfa kaydırılıyormuş gibi yukarı çıkar
  if (contentEl.value) {
    const ty = -Math.max(0, s - top)
    contentEl.value.style.transform = `translate3d(0, ${ty}px, 0)`
    contentEl.value.style.visibility = ty < -vh ? 'hidden' : 'visible'
  }
  // alıntı: video ekranı kaplayınca belirir
  if (quoteEl.value) {
    const q = clamp01((p - 0.62) / 0.28)
    quoteEl.value.style.opacity = String(q)
    quoteEl.value.style.transform = `translate3d(0, ${((1 - q) * 40).toFixed(1)}px, 0)`
  }
}
function schedule() { if (!raf) raf = requestAnimationFrame(update) }

onMounted(() => {
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  if (playing.value) startTimer()
  document.fonts?.ready.then(schedule)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  cancelAnimationFrame(raf)
  stopTimer()
})
</script>

<template>
  <section ref="stage" class="stage">
    <div class="sticky">
      <!-- Yuvarlak içindeki video (scroll ile büyür) -->
      <div ref="clipEl" class="clip" aria-hidden="true">
        <AtomsHeroVideo v-if="videoSrc" :src="videoSrc" />
        <AtomsWaveBackdrop v-else tone="warm" />
      </div>

      <!-- Alıntı: video tam ekran olunca görünür -->
      <div ref="quoteEl" class="quote">
        <h2>Dünyanın müzik merkezi Spotify, sanatçılarla hayranları bir araya getirir.</h2>
        <p>Her ana uygun mükemmel şarkıyı keşfet, hayatına müzik kat.</p>
      </div>

      <!-- Başlık + teklif kutusu -->
      <div ref="contentEl" class="content">
        <h1 class="title">
          <span class="ln">Hepsi aynı çatı</span>
          <span class="ln">altında:</span>
          <span class="rot">
            <Transition name="word">
              <em :key="word.t" class="w" :style="{ fontSize: word.s + 'em' }">{{ word.t }}</em>
            </Transition>
          </span>
        </h1>

        <div class="offer">
          <p class="cancel">İstediğin zaman iptal et</p>
          <p class="free">{{ props.trial }}</p>
          <p class="then">Sonra ayda {{ props.price }}</p>
          <NuxtLink :to="props.ctaTo" class="btn-green">Premium'u edin</NuxtLink>
        </div>

        <NuxtLink to="/" class="btn-plans">Tüm planları görüntüle</NuxtLink>

        <p class="note">
          Yalnızca Premium Bireysel için geçerlidir. {{ props.trial }}, sonra ayda {{ props.price }}.
          Sadece Premium'u daha önce denemeyen kullanıcılar için geçerlidir.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage { position: relative; background: #121212; color: #fff; height: calc(320vh - 128px); }
.sticky { position: sticky; top: 0; height: 100vh; overflow: hidden; }

.clip { position: absolute; inset: 0; pointer-events: none; will-change: clip-path;
  clip-path: circle(380px at 70% 50%); }

/* ---------- Başlık alanı ---------- */
.content {
  position: absolute; left: 0; top: 0; z-index: 2; will-change: transform;
  padding: clamp(40px, 6vw, 88px) clamp(20px, 6.9vw, 102px) 40px;
  max-width: 100%;
}
.title {
  font-family: 'Archivo', 'Figtree', Arial, sans-serif;
  font-stretch: 125%; font-weight: 900;
  font-size: clamp(40px, 8.7vw, 128px);
  line-height: 1.2; letter-spacing: -0.02em;
  margin: 0 0 clamp(24px, 3vw, 44px); text-align: left;
}
.ln { display: block; }
/* değişen kelime: bir satır yüksekliğinde pencere, kelimeler aşağıdan yukarı kayar */
.rot { display: block; position: relative; height: 1.2em; overflow: hidden; }
.w { position: absolute; left: 0; top: 0; font-style: italic; white-space: nowrap; line-height: 1.2; }
.word-enter-active, .word-leave-active { transition: transform .55s cubic-bezier(.65, 0, .25, 1), opacity .55s; }
.word-enter-from { transform: translateY(100%); opacity: 0; }
.word-leave-to { transform: translateY(-100%); opacity: 0; }

.offer {
  width: min(360px, 100%);
  border: 1px solid #1ED760; border-radius: 8px;
  padding: 12px 16px 16px; background: rgba(0, 0, 0, .35); text-align: left;
}
.offer p { margin: 0; }
.cancel { color: #1ED760; font-size: 14px; font-weight: 700; }
.free { color: #fff; font-size: 20px; font-weight: 800; margin-top: 6px !important; }
.then { color: #b3b3b3; font-size: 14px; margin: 2px 0 12px !important; }

.btn-green, .btn-plans {
  display: flex; align-items: center; justify-content: center;
  border-radius: 999px; font-weight: 700; font-size: 16px;
  transition: transform .15s ease, border-color .15s ease;
}
.btn-green { height: 47px; background: #1ED760; color: #000; }
.btn-green:hover { transform: scale(1.04); }
.btn-plans { width: min(360px, 100%); height: 47px; margin-top: 14px; border: 1px solid #7c7c7c; color: #fff; }
.btn-plans:hover { transform: scale(1.04); border-color: #fff; }
.note { width: min(360px, 100%); margin: 18px 0 0; font-size: 12px; line-height: 1.5; color: #b3b3b3; }

/* ---------- Alıntı ---------- */
.quote {
  position: absolute; left: 0; bottom: 0; z-index: 2; opacity: 0; will-change: opacity, transform;
  max-width: min(100%, 62vw);
  padding: 0 clamp(20px, 6vw, 88px) clamp(40px, 7vw, 100px);
  background: none; pointer-events: none;
}
.quote h2 { font-size: clamp(20px, 2.9vw, 44px); line-height: 1.22; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 clamp(12px, 1.6vw, 24px); }
.quote p { font-size: clamp(16px, 2.2vw, 33px); line-height: 1.22; margin: 0; letter-spacing: -0.01em; }

@media (max-width: 700px) { .quote { max-width: 100%; } }
</style>
