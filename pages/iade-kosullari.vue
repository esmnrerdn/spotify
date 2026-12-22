<script setup lang="ts">
// İade ve değişim koşulları (SSG).
usePageSeo({ title: 'İade ve değişim koşulları', description: '14 gün içinde iade, beden değişimi ve dijital ürünlerde iade kuralları.' })
const steps = [
  { t: 'Talep oluştur', d: 'Hesabım › Siparişlerim sayfasından iade etmek istediğin ürünü seç.' },
  { t: 'Paketle', d: 'Ürünü orijinal ambalajında, faturasıyla birlikte paketle.' },
  { t: 'Kargoya ver', d: 'Sana verilen iade koduyla anlaşmalı kargo şubesine ücretsiz teslim et.' },
  { t: 'Ücret iadesi', d: 'Ürün depomuza ulaştıktan sonra 3 iş günü içinde ödemen kartına iade edilir.' },
]
</script>

<template>
  <div class="container prose legal">
    <h1>İade ve değişim koşulları</h1>
    <p>Bu sayfa ders projesi için hazırlanmış örnek koşulları içerir.</p>
    <div class="steps">
      <div v-for="(s, i) in steps" :key="s.t" class="step">
        <span class="step__n">{{ i + 1 }}</span>
        <h3>{{ s.t }}</h3>
        <p>{{ s.d }}</p>
      </div>
    </div>
    <h2>Fiziksel ürünler</h2>
    <ul>
      <li>Teslimattan itibaren <strong>14 gün</strong> içinde iade talebi oluşturabilirsin.</li>
      <li>Ürün kullanılmamış, etiketi sökülmemiş ve orijinal ambalajında olmalıdır.</li>
      <li>Ambalajı açılmış plak, CD ve kasetler yalnızca üretim hatası durumunda iade alınır.</li>
    </ul>
    <h2>Beden değişimi</h2>
    <p>Tişört ve kapüşonlularda ilk beden değişimi ücretsizdir. İstediğin beden stokta yoksa ücret iadesi yapılır.</p>
    <h2>Dijital ürünler</h2>
    <p>Sesli kitaplar, hediye kartı kodları ve e-biletler teslim edildikten sonra iade edilemez. Konser ertelenir veya iptal edilirse bilet bedeli otomatik olarak iade edilir.</p>
    <p>Daha fazla bilgi için <NuxtLink to="/destek/iade-kosullari">yardım makalesine</NuxtLink> göz atabilirsin.</p>
  </div>
</template>

<style scoped>
.legal {
  max-width: 900px;
  padding-top: 64px;
  padding-bottom: 96px;
}
.legal h1 {
  font-size: clamp(36px, 5vw, 56px);
  letter-spacing: -0.04em;
  line-height: 1.05;
  margin-bottom: 12px;
}
.steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 32px 0 16px;
}
.step {
  padding: 20px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
}
.step__n {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--green);
  color: #000;
  font-weight: 800;
  margin-bottom: 12px;
}
.step h3 {
  margin: 0 0 6px;
}
.step p {
  font-size: 14px;
}
@media (max-width: 1023px) {
  .steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 767px) {
  .steps {
    grid-template-columns: 1fr;
  }
}
</style>
