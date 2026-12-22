<script setup lang="ts">
// İlk projeden (components/landing/BestOption.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
// Varsayılan metinler Duo sayfası için; Aile sayfası kendi metnini verir.
defineProps({
  title: { type: String, default: 'İki kişi için en uygun seçenek' },
  text: { type: String, default: 'İki kişi için iki ayrı Spotify Premium hesabı ve hepsi için ₺159 tutarında tek bir fatura.' },
})
</script>

<template>
  <section class="best">
    <h2>{{ title }}</h2>
    <p>{{ text }}</p>
  </section>
</template>

<style scoped>
/* Somon/turuncu şerit */
.best { background: var(--orange); text-align: center; padding: clamp(32px, 4.9vw, 72px) min(20px, 2vw) clamp(36px, 5.4vw, 80px); }
h2 {
  font-size: clamp(18px, 3.86vw, 44px); line-height: 1.05;
  font-weight: 800; letter-spacing: -0.045em;
}
p { margin-top: clamp(14px, 2vw, 30px); font-size: clamp(11px, 1.84vw, 21px); line-height: 1.5; }
</style>
