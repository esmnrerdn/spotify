<script setup lang="ts">
const { playing } = useMotion()
const orbImg = '/site/world-orb.jpg'
</script>

<template>
  <section class="world" :class="{ paused: !playing }">
    <div class="orb">
      <!-- neon ışıklı arka plan görseli (yazısız) -->
      <img :src="orbImg" alt="" aria-hidden="true" />
      <div class="text">
        <h2>Tüm dünya burada dinliyor.</h2>
        <p>Premium'la eğlenceye katıl.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.world { position: relative; background: #101010; color: #fff; text-align: center; padding: clamp(40px, 6vw, 90px) 0 clamp(20px, 3vw, 40px); overflow: hidden; }
/* görsel ve yazı birlikte oranlı küçülür */
.orb { position: relative; width: clamp(260px, 46vw, 680px); aspect-ratio: 1360 / 1454; margin: 0 auto; }
.orb img { display: block; width: 100%; height: 100%; object-fit: cover;
  animation: pulse 3.5s ease-in-out infinite alternate; }
@keyframes pulse { from { opacity: .82; } to { opacity: 1; } }
.paused .orb img { animation-play-state: paused; }

/* yazılar görselin üstünde, orijinaldeki yerlerinde (sayfa genişliğinde) */
.text { position: absolute; left: 50%; top: 68%; width: 100vw; translate: -50% 0; }
h2 { margin: 0; font-size: clamp(26px, 5.3vw, 78px); line-height: 1.05; font-weight: 800; letter-spacing: -0.05em; text-shadow: 0 2px 20px rgba(0,0,0,.35); }
.text p { margin: clamp(14px, 3vw, 44px) 0 0; font-size: clamp(13px, 1.6vw, 23px); }
</style>
