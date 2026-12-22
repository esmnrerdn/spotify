<script setup lang="ts">
// İlk projeden (components/landing/WhatIsDuo.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
const cards = '/site/duo-cards.jpg'
</script>

<template>
  <section id="nedir" class="what">
    <div class="grid">
      <!-- Sol: yan yana iki mobil kart (Made for Daniel / Made for Monica) -->
      <img class="art" :src="cards" alt="Made for Daniel ve Made for Monica ekranları" />

      <!-- Sağ: metin ve buton -->
      <div class="text">
        <h2>Premium Duo nedir?</h2>
        <p>
          Premium Duo, birlikte yaşayan 2 kişinin<br class="br-d" />
          yararlanabileceği indirimli bir plandır.
        </p>
        <a href="#" class="btn">Bilgi edin</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Somon/turuncu tanıtım alanı. Görsel ve metin her zaman yan yana, ekranla oranlı küçülür. */
.what { background: var(--orange); padding: clamp(36px, 9.5vw, 140px) min(20px, 2vw); }
.grid {
  max-width: 1140px; margin: 0 auto;
  display: grid; grid-template-columns: minmax(0, 456fr) minmax(0, 624fr);
  gap: clamp(14px, 4vw, 60px); align-items: center;
}
.art { display: block; width: 100%; max-width: 456px; height: auto; aspect-ratio: 16 / 9; }

h2 {
  font-size: clamp(15px, 3.86vw, 44px); line-height: 1.05;
  font-weight: 800; letter-spacing: -0.045em; text-align: left;
}
p { margin-top: clamp(8px, 2.4vw, 28px); font-size: clamp(11px, 1.84vw, 21px); line-height: 1.45; }
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  margin-top: clamp(14px, 4.4vw, 64px);
  height: clamp(30px, 3.2vw, 47px); padding: 0 clamp(14px, 2.2vw, 31px);
  border: 1.5px solid #000; border-radius: 999px; color: #000;
  font-size: clamp(11px, 1.15vw, 17px); font-weight: 700; text-decoration: none;
  transition: transform .15s ease;
}
.btn:hover { transform: scale(1.06); }
.btn:active { transform: scale(1.02); }

/* Dar ekranda sabit satır sonları kalkar */
@media (max-width: 1100px) { .br-d { display: none; } }
</style>
