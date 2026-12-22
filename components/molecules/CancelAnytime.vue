<script setup lang="ts">
// İlk projeden (components/landing/CancelAnytime.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
// Varsayılan metin Duo sayfası için; Aile sayfası kendi metnini ve rozet rengini verir.
defineProps({
  text: { type: String, default: 'Aylık üyeliği istediğin zaman çevrimiçi iptal et.' },
  pill: { type: String, default: '#62402e' },
})
</script>

<template>
  <section class="cancel">
    <div class="toggle" aria-hidden="true" :style="{ background: pill }"><span class="knob">✕</span></div>
    <h2>İstediğin zaman iptal et</h2>
    <p>{{ text }}</p>
  </section>
</template>

<style scoped>
/* En alt açık alan */
.cancel { background: var(--light); text-align: center; padding: clamp(32px, 4.9vw, 72px) min(20px, 2vw) clamp(36px, 5.4vw, 80px); }

/* Koyu kahverengi hap rozet ve içindeki beyaz ✕ */
.toggle { position: relative; width: 56px; height: 30px; margin: 0 auto 18px; border-radius: 999px; background: #62402e; }
.knob {
  position: absolute; right: 3px; top: 3px; width: 24px; height: 24px; border-radius: 50%;
  background: #fff; color: #000; font-size: 11px; display: grid; place-items: center;
}

h2 {
  font-size: clamp(18px, 3.86vw, 44px); line-height: 1.05;
  font-weight: 800; letter-spacing: -0.045em;
}
p { margin-top: clamp(14px, 2.2vw, 33px); font-size: clamp(11px, 1.84vw, 21px); line-height: 1.5; }
</style>
