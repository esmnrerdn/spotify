<script setup lang="ts">
// İlk projeden (views/DownloadView.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
const heroImg = '/site/download-hero.jpg'
const bandImg = '/site/download-band.jpg'
const appStore = '/site/badge-appstore.png'
const googlePlay = '/site/badge-googleplay.png'
const microsoft = '/site/badge-microsoft.png'

const stores = [
  { img: appStore, alt: "App Store'dan indirin", w: 149 },
  { img: googlePlay, alt: "Google Play'den alın", w: 133 },
  { img: microsoft, alt: "Microsoft'tan edinin", w: 109 },
]
const devices = ['Cep Telefonu', 'Bilgisayar', 'Tablet', 'Araç', 'PlayStation®', 'Xbox', 'TV', 'Hoparlör', 'Web Player']
</script>

<template>
  <div class="legacy landing download">

    <!-- 1. Hero: fotoğraf üzerinde yazılar -->
    <section class="hero" :style="{ backgroundImage: `url(${heroImg})` }">
      <h1>Spotify'ı İndir</h1>
      <p>Cihazında milyonlarca şarkı ve podcast çal.</p>
      <a href="#mobil" class="btn">İndir</a>
    </section>

    <!-- 2. Mobil + mağaza rozetleri -->
    <section id="mobil" class="mobile">
      <h2>Mobil cihazında ve tablette de dinleyebilirsin</h2>
      <p>Telefonunda veya tabletinde Spotify'ı ücretsiz, kolay ve eğlenceli bir şekilde kullan.</p>
      <div class="stores">
        <a v-for="s in stores" :key="s.alt" href="#" :style="{ width: `clamp(${Math.round(s.w * 0.7)}px, ${(s.w / 14.7).toFixed(2)}vw, ${s.w}px)` }">
          <img :src="s.img" :alt="s.alt" />
        </a>
      </div>
    </section>

    <!-- 3. Mor bant: her yerde dinle -->
    <section class="band" :style="{ backgroundImage: `url(${bandImg})` }">
      <div class="band-text">
        <h2>Tek hesapla her yerde dinle</h2>
        <ul>
          <li v-for="d in devices" :key="d">
            <NuxtLink v-if="d === 'Web Player'" to="/web-player">{{ d }}</NuxtLink>
            <a v-else href="#">{{ d }}</a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.landing { font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif; background: #fff; color: #000; }
h1, h2 { font-weight: 800; letter-spacing: -0.045em; line-height: 1.1; }

/* ---------- Hero ---------- */
.hero {
  position: relative; height: clamp(300px, 35.9vw, 640px);
  background-size: cover; background-position: center;
  display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
  padding-bottom: clamp(18px, 4vw, 70px); text-align: center; color: #fff;
}
.hero h1 { font-size: clamp(30px, 4vw, 66px); text-shadow: 0 2px 18px rgba(0,0,0,.25); }
.hero p { margin-top: clamp(8px, 1.6vw, 26px); font-size: clamp(15px, 2.2vw, 36px); font-weight: 800; letter-spacing: -0.03em; text-shadow: 0 2px 18px rgba(0,0,0,.3); padding: 0 12px; }
.btn {
  margin-top: clamp(14px, 2.2vw, 36px); display: inline-flex; align-items: center; justify-content: center;
  height: clamp(38px, 3.3vw, 54px); padding: 0 clamp(22px, 2.4vw, 38px); border-radius: 999px;
  background: #fff; color: #000; font-weight: 800; font-size: clamp(14px, 1.2vw, 19px); transition: transform .15s ease;
}
.btn:hover { transform: scale(1.06); }

/* ---------- Mobil ---------- */
.mobile { text-align: center; padding: clamp(40px, 5vw, 80px) clamp(12px, 2vw, 20px) clamp(36px, 4.4vw, 70px); }
.mobile h2 { font-size: clamp(20px, 2.6vw, 42px); }
.mobile p { margin-top: clamp(14px, 2.2vw, 34px); font-size: clamp(12px, 1.2vw, 19px); }
.stores { display: flex; justify-content: center; gap: clamp(8px, 1.5vw, 22px); margin-top: clamp(16px, 2vw, 30px); }
.stores a { display: block; transition: transform .15s ease; }
.stores a:hover { transform: scale(1.05); }
.stores img { display: block; width: 100%; height: auto; }

/* ---------- Mor bant ---------- */
.band {
  position: relative; height: clamp(220px, 29.1vw, 520px); background-color: #3705db;
  background-size: cover; background-position: center;
  display: flex; align-items: flex-end; justify-content: center; text-align: center; color: #fff;
  padding-bottom: clamp(10px, 1.2vw, 20px);
}
.band h2 { font-size: clamp(20px, 2.6vw, 42px); }
.band ul { list-style: none; padding: 0 8px; margin: clamp(6px, 1vw, 16px) 0 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 4px clamp(8px, 1.1vw, 18px); }
.band a { color: #fff; font-weight: 800; font-size: clamp(11px, 1.2vw, 19px); letter-spacing: -0.02em; }
.band a:hover { text-decoration: underline; }
</style>
