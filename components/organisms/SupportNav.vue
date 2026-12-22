<script setup lang="ts">
// Organizma: destek sayfalarının üst menüsü (ilk projedeki SupportNav).
const menuOpen = ref(false)
const ddOpen = ref(false) // "Premium'u keşfet" açılır menüsü
const dd = ref<HTMLElement | null>(null)
const plans = [
  { title: 'Bireysel', desc: '1 hesap - Bir kişi için.', to: '/premium/bireysel' },
  { title: 'Duo', desc: '2 hesap - Aynı çatı altında yaşayan çiftler için.', to: '/' },
  { title: 'Aile', desc: '6 hesap - Aynı çatı altında yaşayan aile üyeleri için.', to: '/premium/aile' },
  { title: 'Öğrenci', desc: '1 hesap - Koşulları sağlayan öğrenciler için indirimli.', to: '/premium/ogrenci' },
]
function onDoc(e: MouseEvent) {
  if (dd.value && !dd.value.contains(e.target as Node)) ddOpen.value = false
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') ddOpen.value = false
}
onMounted(() => {
  document.addEventListener('click', onDoc)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDoc)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <header class="nav">
    <div class="left">
      <NuxtLink to="/" class="slogo" style="font-size: 30px"><img class="dot" src="/site/spotify-icon.png" alt="" /><span class="word">Spotify</span></NuxtLink>
      <div ref="dd" class="dd">
        <button class="link" :aria-expanded="ddOpen" aria-haspopup="true" @click="ddOpen = !ddOpen">Premium'u keşfet</button>
        <div v-if="ddOpen" class="panel" role="menu">
          <div class="ph">Premium'u keşfet</div>
          <NuxtLink v-for="p in plans" :key="p.title" :to="p.to" class="pi" role="menuitem" @click="ddOpen = false">
            <span><b>{{ p.title }}</b><small>{{ p.desc }}</small></span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </NuxtLink>
        </div>
      </div>
      <NuxtLink to="/indir" class="link">Uygulamayı yükle</NuxtLink>
    </div>
    <div class="right">
      <button class="globe" aria-label="Dil seç">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="1.7"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
      </button>
      <NuxtLink to="/kayit" class="link kay">Kaydol</NuxtLink>
      <NuxtLink to="/giris" class="pill">Oturum aç</NuxtLink>
      <button class="burger" :aria-expanded="menuOpen" aria-label="Menü" @click="menuOpen = !menuOpen">
        <span></span><span></span><span></span>
      </button>
    </div>
    <nav v-if="menuOpen" class="mmenu">
      <span class="mh">Premium'u keşfet</span>
      <NuxtLink v-for="p in plans" :key="p.title" :to="p.to" class="msub" @click="menuOpen = false">{{ p.title }}<small>{{ p.desc }}</small></NuxtLink>
      <NuxtLink to="/indir" @click="menuOpen = false">Uygulamayı yükle</NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
/* ilk projedeki SiteLogo */
.slogo { display: inline-flex; align-items: center; gap: 0.3em; color: #fff; font-weight: 800; letter-spacing: -0.04em; }
.slogo .dot { width: 1.2em; height: 1.2em; border-radius: 50%; display: inline-block; }
.nav { position: sticky; top: 0; z-index: 10; height: 72px; background: #0b0b0b; display: flex; align-items: center; justify-content: space-between; padding: 0 clamp(14px, 3.4vw, 50px); }
.left, .right { display: flex; align-items: center; gap: clamp(10px, 1.7vw, 25px); }
.link { color: #fff; font-weight: 700; font-size: clamp(12px, 1.1vw, 16px); white-space: nowrap; transition: color .15s; }
.link:hover { color: #1ED760; }
button.link { background: none; border: 0; padding: 0; font-family: inherit; cursor: pointer; }
.dd { position: relative; }
.panel { position: absolute; top: calc(100% + 26px); left: -100px; width: 440px; max-width: calc(100vw - 24px); background: #242424; border: 3px solid #2e77d0; border-radius: 6px; padding: 8px 6px 10px; box-shadow: 0 16px 32px rgba(0,0,0,.6); }
.ph { color: #fff; font-weight: 700; font-size: 16px; padding: 10px 8px 20px; }
.pi { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 8px; border-radius: 4px; color: #fff; }
.pi:hover { background: #2e2e2e; }
.pi b { display: block; font-weight: 400; font-size: 16px; }
.pi small { display: block; color: #b3b3b3; font-size: 14px; margin-top: 2px; }
.pi svg { width: 20px; height: 20px; fill: none; stroke: #b3b3b3; stroke-width: 1.6; flex-shrink: 0; }
.mh { color: #fff; font-weight: 700; padding: 12px 0 4px; }
.mmenu .msub { font-weight: 400; padding: 8px 0 8px 14px; }
.msub small { display: block; color: #b3b3b3; font-size: 13px; }
.globe { display: grid; place-items: center; width: 32px; height: 32px; }
.pill { display: inline-flex; align-items: center; height: 48px; padding: 0 clamp(16px, 2.2vw, 32px); border-radius: 999px; background: #1ED760; color: #000; font-weight: 800; font-size: clamp(13px, 1.1vw, 16px); white-space: nowrap; transition: transform .15s; }
.pill:hover { transform: scale(1.05); }
.burger { display: none; width: 36px; height: 36px; position: relative; }
.burger span { position: absolute; left: 6px; right: 6px; height: 2px; background: #fff; }
.burger span:nth-child(1) { top: 10px; } .burger span:nth-child(2) { top: 17px; } .burger span:nth-child(3) { top: 24px; }
.mmenu { position: absolute; top: 100%; left: 0; right: 0; background: #0b0b0b; display: flex; flex-direction: column; padding: 8px 20px 16px; border-top: 1px solid #222; }
.mmenu a { color: #fff; font-weight: 700; padding: 12px 0; }
@media (max-width: 860px) { .burger { display: block; } .left .link { display: none; } }
@media (max-width: 600px) {
  .nav { height: 60px; padding: 0 12px; }
  .pill { height: 38px; padding: 0 14px; }
  .globe { display: none; }
  .left { transform: scale(.85); transform-origin: left center; }
}
@media (max-width: 400px) { .kay { display: none; } }
</style>
