<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
const { playing } = useMotion()
const figureImg = '/site/falling-figure.png'

/* ---- Turuncu kart: video ↔ ses (tıklayınca 3B dönerek geçer, ayrıca kendiliğinden) ---- */
const audio = ref(false)
const flipping = ref(false)
let hover = false as boolean
function toggleMode() {
  if (flipping.value) return
  flipping.value = true
  setTimeout(() => { audio.value = !audio.value }, 230)
  setTimeout(() => { flipping.value = false }, 260)
}

/* ---- Mor kart: günün saatine göre değişen daylist ---- */
const moods = [
  { t: "Gece geç saatlerde 80'ler soft rock", c: 'm-night' },
  { t: 'Sabah erken saatlerde funky poppy', c: 'm-morning' },
  { t: 'Akşamüstleri lit banger', c: 'm-evening' },
  { t: 'Geceleri angst slam', c: 'm-late' },
]
const mood = ref(0)
const nextMood = () => { mood.value = (mood.value + 1) % moods.length }

let t1: ReturnType<typeof setInterval> | null = null
let t2: ReturnType<typeof setInterval> | null = null
function start() {
  stop()
  t1 = setInterval(() => { if (!hover) toggleMode() }, 4500)
  t2 = setInterval(nextMood, 2600)
}
function stop() { if (t1) clearInterval(t1); if (t2) clearInterval(t2) }
watch(playing, (v) => (v ? start() : stop()))
onMounted(() => { if (playing.value) start() })
onBeforeUnmount(stop)
</script>

<template>
  <section class="sec" :class="{ paused: !playing }">
    <!-- Üstteki illüstrasyon -->
    <div class="art" aria-hidden="true">
      <img :src="figureImg" alt="" />
    </div>

    <header class="head">
      <h2>Dinlediklerine özel hazırlandı</h2>
      <p>Yeni müzikleri ilk sen keşfet, en sevdiğin sanatçıları daha yakından takip et.</p>
    </header>

    <MoleculesCardStack>
      <!-- Turuncu: dinle / izle -->
      <MoleculesFeatureCard from="#D03800" to="#C43200" premium title="İster dinle, ister izle. Tek dokunuşla geçiş yap">
        <div
          class="player"
          :class="{ audio, flipping }"
          role="button"
          tabindex="0"
          :aria-label="audio ? 'Videoya geç' : 'Sese geç'"
          @click="toggleMode"
          @keydown.enter="toggleMode"
          @mouseenter="hover = true"
          @mouseleave="hover = false"
        >
          <svg v-if="!audio" class="ico" viewBox="0 0 48 40" aria-hidden="true">
            <rect x="3" y="3" width="42" height="34" rx="6" fill="none" stroke="#ff9b74" stroke-width="3.5" />
            <path d="M20 13l11 7-11 7z" fill="#ff9b74" />
          </svg>
          <svg v-else class="ico note" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M18 34V8h22v26" fill="none" stroke="#ff9b74" stroke-width="3.5" stroke-linejoin="round" />
            <circle cx="12.5" cy="35" r="5.5" fill="none" stroke="#ff9b74" stroke-width="3.5" />
            <circle cx="34.5" cy="34" r="5.5" fill="none" stroke="#ff9b74" stroke-width="3.5" />
          </svg>
          <span class="pill">
            <template v-if="!audio">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 12V3h7v8.5" fill="none" stroke="#000" stroke-width="1.5" /><circle cx="4.3" cy="12" r="1.8" fill="none" stroke="#000" stroke-width="1.5" /><circle cx="11.3" cy="11.5" r="1.8" fill="none" stroke="#000" stroke-width="1.5" /></svg>
              Sese geç
            </template>
            <template v-else>
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="3" width="13" height="10" rx="2" fill="none" stroke="#000" stroke-width="1.5" /><path d="M6.5 6l3.5 2-3.5 2z" fill="#000" /></svg>
              Videoya geç
            </template>
          </span>
        </div>
      </MoleculesFeatureCard>

      <!-- Yeşil: Yıl Sonu Özeti — poster sayfa kaydırıldıkça yukarı kayar -->
      <MoleculesFeatureCard from="#557607" to="#4C6B04" title="Spotify Yıl Sonu Özetin">
        <div class="wrapped">
          <div class="poster">
            <!-- 1. bölüm: istatistikler -->
            <div class="op op-top"><span class="op-in"></span></div>
            <svg class="swoosh sw1" viewBox="0 0 260 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 6 C60 70 150 70 260 20 M0 40 C90 90 200 60 260 70" fill="none" stroke="#222" stroke-width=".8" vector-effect="non-scaling-stroke" />
            </svg>
            <div class="cols">
              <div><b>En Çok Dinlediğin Sanatçılar</b><svg class="scrib" viewBox="0 0 60 30" aria-hidden="true"><path d="M2 5c10-4 20 4 30-1s18 3 26-2M4 15c8 3 16-5 24 0s16-4 24 1M2 25c10-3 18 4 28-1" fill="none" stroke="#222" stroke-width="1.2" /></svg></div>
              <div><b>En Çok Dinlediğin Şarkılar</b><svg class="scrib" viewBox="0 0 60 30" aria-hidden="true"><path d="M2 6c8 3 16-4 26 0s16-3 22 1M6 16c10-3 16 4 26-1M2 25c8 2 16-4 24 0s14-2 20 1" fill="none" stroke="#222" stroke-width="1.2" /></svg></div>
            </div>
            <div class="mins"><small>Dinlenen Dakika</small><strong>92,876</strong></div>

            <!-- 2. bölüm: yıl + fotoğraf + op-art -->
            <div class="op op-bot"><span class="op-in"></span></div>
            <svg class="swoosh sw2" viewBox="0 0 260 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 110 C40 60 70 20 140 10 S250 40 260 60 M30 0 C80 40 160 90 260 100" fill="none" stroke="#222" stroke-width=".8" vector-effect="non-scaling-stroke" />
            </svg>
            <span class="year">2025</span>
            <div class="photo" aria-hidden="true"><span class="sil"></span></div>
          </div>
        </div>
      </MoleculesFeatureCard>

      <!-- Mor: daylist (kendiliğinden değişir, tıklayınca sonrakine geçer) -->
      <MoleculesFeatureCard from="#674DFE" to="#5D44F0" title="daylist ile moduna uygun müzikleri çal">
        <div class="phone">
          <div class="rows"><i></i><i></i></div>
          <button class="tile t-main" type="button" aria-label="Sonraki daylist" @click="nextMood">
            <span v-for="(m, i) in moods" :key="m.c" :class="['bg', m.c, { on: i === mood }]"></span>
            <span class="grain"></span>
            <Transition name="lbl" mode="out-in">
              <span :key="mood" class="lbl">{{ moods[mood].t }}</span>
            </Transition>
          </button>
          <div class="tile t-small"><span>country aşk şarkıları akşam</span></div>
          <div class="tile t-sun"><span>joy ethereal sabah</span></div>
        </div>
      </MoleculesFeatureCard>
    </MoleculesCardStack>
  </section>
</template>

<style scoped>
.sec { background: #0a0a0a; color: #fff; padding: clamp(48px, 8vw, 120px) 0 clamp(48px, 8vw, 120px); }

/* --- illüstrasyon --- */
.art { width: clamp(150px, 19vw, 280px); margin: 0 auto clamp(30px, 7vw, 100px); }
.art img { display: block; width: 100%; height: auto; animation: float 6s ease-in-out infinite alternate; }
@keyframes float { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-8%) rotate(3deg); } }
.paused .art img, .paused :deep(*) { animation-play-state: paused !important; }

.head { text-align: center; padding: 0 20px; margin-bottom: clamp(32px, 5.5vw, 82px); }
h2 { margin: 0; font-size: clamp(26px, 4.4vw, 66px); line-height: 1.1; font-weight: 800; letter-spacing: -0.05em; }
.head p { margin: clamp(10px, 2.6vw, 38px) auto 0; max-width: 820px; font-size: clamp(13px, 1.55vw, 23px); line-height: 1.35; letter-spacing: -0.01em; }

/* --- turuncu: oynatıcı (video ↔ ses) --- */
.player {
  position: absolute; left: 3.5%; top: 16%; width: 92%; height: 64%; cursor: pointer;
  border-radius: 1.6cqw;
  background: radial-gradient(circle at 75% 25%, #b83c00, #7a2400 55%, #4a1200);
  box-shadow: 0 0 0 .45cqw #ff9b74, 0 0 2.6cqw .4cqw rgba(255, 140, 100, .6), inset 0 0 5cqw rgba(0,0,0,.3);
  transform: perspective(70cqw) rotateY(0deg);
  transition: left .5s cubic-bezier(.65,0,.35,1), top .5s cubic-bezier(.65,0,.35,1), width .5s cubic-bezier(.65,0,.35,1),
              height .5s cubic-bezier(.65,0,.35,1), transform .23s ease-in, box-shadow .4s;
}
/* ses modu: kare albüm kapağı, ışık yalnızca üst-sağ kenarda */
.player.audio {
  left: 21%; top: 7%; width: 63%; height: 78%;
  background: radial-gradient(circle at 70% 20%, #b83c00, #7f2600 55%, #5a1700);
  box-shadow: .25cqw -.25cqw 0 0 #ff9b74, .4cqw -.4cqw 2cqw rgba(255,140,100,.55), 0 1.6cqw 3cqw rgba(0,0,0,.35);
}
.player.flipping { transform: perspective(70cqw) rotateY(-75deg); }
.player:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
.ico { position: absolute; left: 50%; top: 50%; width: 11%; translate: -50% -50%; filter: drop-shadow(0 0 .6cqw rgba(255,155,116,.8)); }
.ico.note { width: 18%; }
.pill {
  position: absolute; right: 4%; bottom: -1.4cqw; display: inline-flex; align-items: center; gap: .4em;
  padding: .8cqw 1.7cqw; border-radius: 999px; background: #ff9b74; color: #000;
  font-size: max(7px, 1.35cqw); font-weight: 800; white-space: nowrap;
  transition: right .5s cubic-bezier(.65,0,.35,1), transform .15s;
}
.player.audio .pill { right: 50%; translate: 50% 0; bottom: 1.4cqw; }
.pill:hover { transform: scale(1.06); }
.pill svg { width: 1.1em; height: 1.1em; }

/* --- yeşil: özet posteri --- */
.wrapped {
  position: absolute; left: 13.5%; top: 6%; width: 85%; height: 100%; overflow: hidden;
  border-radius: 4cqw 4cqw 0 0; background: #ecebe4; color: #111;
}
/* --sp (0→1) CardStack'ten gelir: kart yapışıkken kaydırdıkça poster yukarı kayar */
.poster { position: absolute; left: 0; top: 0; width: 100%; height: 210%;
  transform: translateY(calc(var(--sp, 0) * -52.4%)); transition: transform .12s linear; }

/* op-art: yatay çizgiler; dairenin içinde çizgiler yarım adım kaymış. Çizgiler zamanla mora dönüp geri gelir */
.op { position: absolute; overflow: hidden;
  --ink: #232323;
  background: repeating-linear-gradient(180deg, var(--ink) 0 2.3cqw, #ecebe4 2.3cqw 4.6cqw); }
.op-in { position: absolute; border-radius: 50%; left: 50%; translate: -50% 0;
  background: repeating-linear-gradient(180deg, #ecebe4 0 2.3cqw, var(--ink) 2.3cqw 4.6cqw); }
.op-top { left: 34%; top: 0; width: 66%; height: 12%; }
.op-top .op-in { top: 12%; width: 74%; aspect-ratio: 1; }
.op-bot { left: 34%; top: 50%; width: 66%; height: 50%; animation: ink 6s ease-in-out infinite; }
.op-bot .op-in { top: 4%; width: 92%; aspect-ratio: 1; }
@keyframes ink { 0%, 25% { --ink: #232323; } 45%, 80% { --ink: #8b85ff; } 100% { --ink: #232323; } }
@property --ink { syntax: '<color>'; inherits: true; initial-value: #232323; }

.swoosh { position: absolute; left: 0; width: 100%; pointer-events: none; }
.sw1 { top: 6%; height: 9%; }
.sw2 { top: 50%; height: 30%; z-index: 1; }
.cols { position: absolute; left: 6%; right: 6%; top: 14.5%; display: grid; grid-template-columns: 1fr 1fr; gap: 6%; }
.cols b { display: block; font-size: max(5px, 1cqw); font-weight: 700; line-height: 1.25; margin-bottom: .6cqw; }
.scrib { display: block; width: 70%; height: auto; }
.mins { position: absolute; left: 6%; top: 25%; }
.mins small { display: block; font-size: max(5px, 1cqw); font-weight: 700; }
.mins strong { display: block; font-size: max(10px, 3.2cqw); font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; }

.year {
  position: absolute; left: 2%; top: 51%; z-index: 1; writing-mode: vertical-rl; rotate: 180deg;
  font-family: 'Archivo', 'Figtree', sans-serif; font-stretch: 125%; font-weight: 900;
  font-size: max(20px, 9.5cqw); line-height: .9; letter-spacing: -0.03em;
  color: #6ea51b; -webkit-text-stroke: .18cqw #1f3605;
}
.photo {
  position: absolute; left: 19%; top: 54%; width: 58%; height: 27.5%; z-index: 2; overflow: hidden;
  background: radial-gradient(circle at 50% 35%, #c3111a, #7c0409 80%);
}
/* yer tutucu silüet — kendi fotoğrafınla değiştirebilirsin */
.sil { position: absolute; left: 50%; bottom: 0; translate: -50% 0; width: 70%; height: 90%;
  background:
    radial-gradient(circle at 50% 32%, #2a0c0a 0 23%, transparent 24%),
    radial-gradient(ellipse 50% 36% at 50% 100%, #2a0c0a 0 99%, transparent 100%);
  opacity: .8; }

/* --- mor: daylist --- */
.phone {
  position: absolute; left: 14%; top: 5%; width: 85%; height: 105%;
  border-radius: 2.6cqw 2.6cqw 0 0;
  background: linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,.05));
  box-shadow: 0 0 3cqw rgba(0,0,0,.18), inset 0 0 0 1px rgba(255,255,255,.08);
}
.tile { position: absolute; border-radius: 1cqw; color: #fff; font-weight: 700; display: flex; align-items: flex-end; overflow: hidden;
  box-shadow: 0 1cqw 2.4cqw rgba(0,0,0,.25); }
.tile > span:not(.bg):not(.grain) { position: relative; padding: 7% 8%; line-height: 1.3; }
.t-main { left: 18%; top: 10%; width: 61%; height: 54%; border: 0; padding: 0; cursor: pointer; text-align: left; font: inherit; color: #fff; font-weight: 700; }
.t-main .bg { position: absolute; inset: 0; opacity: 0; transition: opacity 1.1s ease; }
.t-main .bg.on { opacity: 1; }
.m-night   { background: radial-gradient(circle at 72% 18%, #9c9aa6 0%, #3a3a46 22%, #101014 55%, #050506 100%); }
.m-morning { background: radial-gradient(circle at 35% 18%, #ff9a3c 0%, #c9a0e8 32%, #6f9cff 62%, #1f6bff 100%); }
.m-evening { background: radial-gradient(circle at 75% 62%, #ff8f2e 0%, #b46e8a 30%, #7a63b0 62%, #5c4f9a 100%); }
.m-late    { background: linear-gradient(170deg, #2c3c74 0%, #1f2c5c 55%, #18244f 100%); }
.grain { position: absolute; inset: 0; opacity: .18; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
.lbl { font-size: max(7px, 1.5cqw); max-width: 72%; padding: 8% 9% !important; opacity: .92; }
.lbl-enter-active, .lbl-leave-active { transition: opacity .45s ease, transform .45s ease; }
.lbl-enter-from { opacity: 0; transform: translateY(20%); }
.lbl-leave-to { opacity: 0; transform: translateY(-20%); }
.t-small { left: 5%; top: 17%; width: 26%; height: 25%; font-size: max(4px, .55cqw); z-index: 1; align-items: flex-start;
  background: radial-gradient(circle at 30% 80%, #ff9a3c 0%, #ff6fae 45%, #b06bff 100%); }
.t-sun { left: 73%; top: 24%; width: 33%; height: 38%; font-size: max(4px, .7cqw); z-index: 1; justify-content: center; text-align: center;
  background: radial-gradient(circle at 50% 45%, #ffd400 0%, #ff9f1c 26%, #ff8fb1 52%, #8fc2ff 78%, #5b93ff 100%); }
.rows { position: absolute; left: 5%; right: 5%; top: 78%; }
.rows::before { content: ''; position: absolute; left: 0; top: 0; width: 20%; aspect-ratio: 1; border-radius: .6cqw; background: rgba(255,255,255,.18); }
.rows i { display: block; height: 1.1cqw; width: 62%; margin: 1.2cqw 0 0 28%; border-radius: 999px; background: rgba(255,255,255,.22); }
</style>
