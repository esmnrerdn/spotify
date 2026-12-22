<script setup lang="ts">
// İlk projeden (views/FreeView.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
const heroImg = '/site/free-hero.jpg'
const illuImg = '/site/free-illu.jpg'
const stripImg = '/site/free-strip.jpg'

// "Ücretsiz Mobil Uygulama" sayfası (spotify.com/tr/free benzeri).
// Görseller ekran kaydından alındı (yazısız kısımları).
const features = [
  { icon: 'play', t: 'Favorilerini çal', d: "Sevdiğin şarkıları dinle, yeni müzikleri ve podcast'leri keşfet." },
  { icon: 'lib', t: 'Çalma listesi hazırlamak artık çok kolay', d: 'Çalma listeleri yapmana yardım edelim. Ya da müzik uzmanlarının oluşturduğu çalma listelerinin tadını çıkar.' },
  { icon: 'heart', t: 'Sevdiğini belli et', d: 'Bize neleri beğendiğini söyle, biz de sana yeni müzikler önerelim.' },
  { icon: 'bolt', t: 'Mobil veriden tasarruf et', d: "Müzik dinlerken daha az veri kullanmak için Ayarlar'da Veri Tasarrufu'nu aç." },
]

const faqs = [
  { q: 'Çalma listesi nasıl oluştururum?', html: `<p>Çalma listeleri, müzik koleksiyonları hazırlamanın harika bir yoludur. Çalma listelerini kendine saklayabilir veya diğerleriyle paylaşabilirsin.</p><p>Çalma listesi oluşturmak için:</p><p>1. Kitaplığın seçeneğine dokun.<br>2. <b class="g">OLUŞTUR</b> seçeneğine dokun.<br>3. Çalma listene bir ad ver.<br>4. Şarkı eklemeye başla. Şarkı eklerken sana yardımcı olacağız.</p>` },
  { q: 'Veri Tasarrufu modunu nasıl etkinleştiririm?', html: `<p>1. <b class="g">Ana Sayfa</b> seçeneğine dokun.<br>2. <b class="g">Ayarlar</b> seçeneğine dokun.<br>3. <b class="g">Veri Tasarrufu</b> seçeneğine dokun.<br>4. Veri Tasarrufu'nu aç.</p>` },
  { q: "Podcast'leri nerede bulabilirim?", html: `<p><b class="g">Ara</b> seçeneğine dokun. <b class="g">Hepsine göz at</b> altında Podcast'ler seçeneğine dokun.</p>` },
]
const open = ref<Record<number, boolean>>({})
const toggle = (i: number) => (open.value = { ...open.value, [i]: !open.value[i] })
</script>

<template>
  <div class="legacy landing free">

    <!-- 1. Hero -->
    <section class="hero">
      <div class="hero-bg" aria-hidden="true" :style="{ backgroundImage: `url(${heroImg})` }"></div>
      <div class="hero-in">
        <h1>Milyonlarca şarkıyı ve podcast'i ücretsiz çal</h1>
        <NuxtLink to="/kayit" class="btn white">Ücretsiz kaydol</NuxtLink>
      </div>
    </section>

    <!-- 2. Neden mi Spotify? -->
    <section class="why">
      <h2>Neden mi Spotify?</h2>
      <div class="grid">
        <div v-for="f in features" :key="f.t" class="feat">
          <span class="ic">
            <svg v-if="f.icon === 'play'" viewBox="0 0 64 64"><circle cx="32" cy="32" r="17" fill="#fff" /><path d="M28 24.5v15l12-7.5z" fill="#1ed760" /></svg>
            <svg v-else-if="f.icon === 'lib'" viewBox="0 0 64 64"><rect x="18" y="18" width="6" height="28" rx="1.5" fill="#fff" /><rect x="27" y="18" width="6" height="28" rx="1.5" fill="#fff" /><path d="M36 21l6-3 7 26-6 3z" fill="#fff" /></svg>
            <svg v-else-if="f.icon === 'heart'" viewBox="0 0 64 64"><path d="M32 47S16 37.5 16 26.5C16 21 20 17 25 17c3.2 0 5.7 1.7 7 4.2 1.3-2.5 3.8-4.2 7-4.2 5 0 9 4 9 9.5C48 37.5 32 47 32 47z" fill="#fff" /></svg>
            <svg v-else viewBox="0 0 64 64"><path d="M36 14L20 36h11l-4 14 17-23H33z" fill="#fff" /></svg>
          </span>
          <h3>{{ f.t }}</h3>
          <p>{{ f.d }}</p>
        </div>
      </div>
    </section>

    <!-- 3. Yeşil şerit -->
    <section class="green">
      <h2>Ücretsiz. Kredi kartı gerekmez.</h2>
      <img class="illu" :src="illuImg" alt="" />
    </section>

    <!-- 4. SSS -->
    <section class="faq">
      <h2>Soruların mı var?</h2>
      <div class="acc">
        <div v-for="(f, i) in faqs" :key="f.q" class="item" :class="{ on: open[i] }">
          <button class="q" :aria-expanded="!!open[i]" @click="toggle(i)">
            <span>{{ f.q }}</span>
            <svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" /></svg>
          </button>
          <div v-if="open[i]" class="a" v-html="f.html"></div>
        </div>
      </div>
    </section>

    <!-- 5. Alt görsel ve buton -->
    <div class="strip" aria-hidden="true" :style="{ backgroundImage: `url(${stripImg})` }"></div>
    <section class="cta">
      <NuxtLink to="/kayit" class="btn plain">Ücretsiz kaydol</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
.free { background: #fff; color: #000; }
.btn { display: inline-flex; align-items: center; justify-content: center; font-weight: 700; font-size: 16px; border-radius: 500px; transition: transform .15s; }
.btn:hover { transform: scale(1.04); }
.btn.white { background: #fff; color: #000; height: 48px; padding: 0 32px; }
.btn.plain { color: #000; padding: 14px 32px; }

/* Hero */
.hero { position: relative; height: clamp(320px, 36vw, 540px); display: grid; place-items: center; overflow: hidden; text-align: center; }
.hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center; }
.hero-bg::after { content: ''; position: absolute; inset: 0; background: rgba(0,0,0,.12); }
.hero-in { position: relative; z-index: 1; padding: 0 20px; }
.hero h1 { color: #fff; font-size: clamp(32px, 4.4vw, 64px); font-weight: 800; line-height: 1.12; letter-spacing: -0.03em; max-width: 820px; margin: 0 auto 36px; text-shadow: 0 2px 12px rgba(0,0,0,.35); }

/* Neden mi Spotify? */
.why { padding: 80px 20px 100px; text-align: center; }
.why h2, .faq h2 { font-size: clamp(28px, 3vw, 40px); font-weight: 800; letter-spacing: -0.02em; margin: 0 0 64px; }
.grid { max-width: 1080px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; }
.ic { display: inline-grid; place-items: center; width: 130px; height: 130px; border-radius: 50%; background: #1ed760; margin-bottom: 40px; }
.ic svg { width: 100px; height: 100px; }
.feat h3 { font-size: 20px; font-weight: 800; margin: 0 0 8px; }
.feat p { font-size: 15px; line-height: 1.45; margin: 0 auto; max-width: 260px; }

/* Yeşil şerit */
.green { background: #18d054; text-align: center; padding: 72px 20px 0; overflow: hidden; }
.green h2 { font-size: clamp(30px, 3.4vw, 46px); font-weight: 800; letter-spacing: -0.03em; margin: 0 0 30px; }
.illu { display: block; width: min(515px, 80vw); height: auto; margin: 0 auto; }

/* SSS */
.faq { padding: 90px 20px 110px; text-align: center; }
.faq h2 { margin-bottom: 48px; }
.acc { max-width: 1160px; margin: 0 auto; text-align: left; }
.item { border-bottom: 1px solid #e5e5e5; }
.q { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 26px 28px; background: none; border: 0; cursor: pointer; font: inherit; font-size: 16px; font-weight: 700; color: #000; text-align: left; }
.q:hover, .on .q { background: #f2f2f2; }
.on .q span, .q:hover span { text-decoration: underline; }
.q svg { width: 22px; height: 22px; fill: none; stroke: #000; stroke-width: 1.8; flex-shrink: 0; transition: transform .2s; }
.on .q svg { transform: rotate(180deg); }
.a { padding: 14px 32px 26px; font-size: 15px; line-height: 1.5; }
.a :deep(p) { margin: 0 0 18px; }
.a :deep(p:last-child) { margin-bottom: 0; }
.a :deep(.g) { color: #117a37; }

/* Alt görsel + CTA */
.strip { height: clamp(90px, 12vw, 178px); background-size: cover; background-position: center; }
.cta { padding: 90px 20px 110px; text-align: center; }

@media (max-width: 860px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 48px; }
  .ic { width: 100px; height: 100px; margin-bottom: 24px; }
  .ic svg { width: 78px; height: 78px; }
}
@media (max-width: 480px) {
  .grid { grid-template-columns: minmax(0, 1fr); }
  .q { padding: 20px 14px; }
  .a { padding: 12px 16px 22px; }
}
</style>
