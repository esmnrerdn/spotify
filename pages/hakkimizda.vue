<script setup lang="ts">
// Hakkımızda (SSG — statik HTML olarak üretilir).
usePageSeo({ title: 'Hakkımızda', description: 'Spotify Mağaza klonu hakkında: projenin amacı, kapsamı ve kullanılan teknolojiler.' })
const stats = [
  { n: '108', l: 'örnek ürün' },
  { n: '11', l: 'kategori' },
  { n: '8', l: 'kurgusal sanatçı' },
  { n: '30+', l: 'sayfa ve pencere' },
]
</script>

<template>
  <div>
    <section class="hero">
      <div class="container">
        <h1>Müziği dinlemenin ötesine taşıyoruz</h1>
        <p>Spotify Mağaza; sevdiğin sanatçıların plaklarını, merch ürünlerini, sesli kitapları ve konser biletlerini müziği dinlediğin yere getiriyor.</p>
      </div>
    </section>
    <div class="container prose page">
      <img class="orb" src="/site/world-orb.jpg" alt="Işıklı Spotify simgesi" width="1360" height="1454" loading="lazy" />
      <div class="stats">
        <div v-for="s in stats" :key="s.l" class="stat"><strong>{{ s.n }}</strong><span>{{ s.l }}</span></div>
      </div>
      <h2>Bu proje nedir?</h2>
      <p>Bu site, Web Programlama dersi dönem projesi kapsamında hazırlanan bir ön yüz klonudur. Spotify’ın web sitesi ve web oynatıcısı örnek alınarak; ana sayfa, Premium planları, destek merkezi ve bir e-ticaret mağazası bölümü yeniden geliştirilmiştir.</p>
      <p>Mağazadaki sanatçılar, albümler, ürünler, fiyatlar ve metinlerin tamamı <strong>kurgusaldır</strong>. Ürün görselleri kodla üretilen özgün yer tutuculardır. Tanıtım görselleri (fotoğraflar, rozetler, simge) Spotify web sitesinden alınmıştır; ders hocasının izniyle kullanılmıştır. Metinler ve veriler özgündür.</p>
      <h2>Kullanılan teknolojiler</h2>
      <ul>
        <li><strong>Nuxt 3 ve Vue 3</strong> (Composition API, TypeScript strict mod)</li>
        <li><strong>Pinia</strong> ile durum yönetimi (sepet, kimlik, favoriler, katalog, arayüz, ödeme)</li>
        <li><strong>Express</strong> ile yazılmış yerel katalog API’si (JSON veri dosyaları)</li>
        <li><strong>Firebase Authentication ve Cloud Firestore</strong> ile kullanıcıya özel veriler</li>
        <li><strong>Atomic Design</strong> bileşen mimarisi ve sayfa bazında SSR / SSG / CSR</li>
      </ul>
      <h2>Ticari değildir</h2>
      <p>Site yalnızca eğitim amaçlıdır, yayımlanmaz ve ticari olarak kullanılmaz. Ödeme adımları simülasyondur; hiçbir karttan ücret alınmaz ve kart numaraları saklanmaz.</p>
      <p><NuxtLink to="/iletisim">İletişim sayfasından</NuxtLink> proje hakkında geri bildirim gönderebilirsin.</p>
    </div>
  </div>
</template>

<style scoped>
.orb {
  display: block;
  width: 100%;
  max-width: 320px;
  height: auto;
  margin: 0 auto 32px;
  border-radius: 50%;
}
.hero {
  padding: 96px 0 64px;
  background: linear-gradient(#1e3264, #121212);
}
.hero h1 {
  max-width: 820px;
  font-size: clamp(36px, 5vw, 64px);
  letter-spacing: -0.04em;
  line-height: 1.05;
}
.hero p {
  max-width: 640px;
  margin-top: 16px;
  font-size: 18px;
  color: rgba(255, 255, 255, 0.85);
}
.page {
  max-width: 860px;
  padding-top: 32px;
  padding-bottom: 96px;
}
.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}
.stat {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
}
.stat strong {
  font-size: 36px;
  letter-spacing: -0.03em;
  color: var(--green);
}
.stat span {
  color: var(--text-sub);
  font-size: 14px;
}
@media (max-width: 767px) {
  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
