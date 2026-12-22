<script setup lang="ts">
// Güvenlik ve Gizlilik Merkezi (SSG) — ilk projedeki sayfanın aynısı (kendi sade başlığıyla).
definePageMeta({ siteHeader: false })
usePageSeo({ title: 'Güvenlik ve Gizlilik Merkezi', description: 'Spotify güvenlik ve gizlilik merkezi: platform kuralları, gizlilik denetimleri ve şeffaflık raporları.' })

interface NavGroup {
  title: string
  items?: string[]
}
const nav: NavGroup[] = [
  { title: 'Ana Sayfa' },
  { title: 'Güvenlik', items: ['Platform Kuralları', 'İçerikle İlgili Eylemler', 'İçerik bildirme', 'Ebeveynler veya veliler için rehberlik', "Spotify'da Adil Seçim dönemi", 'Tehlikeli ve yanıltıcı içeriklere yaklaşımımız', 'Şiddet yanlısı aşırılığa yaklaşımımız', 'Önerileri anlama'] },
  { title: 'Gizlilik', items: ['Kişisel verilerinizin toplanması', 'Kişisel verilerinizin korunması', 'Gizlilik denetimleriniz', 'Gizlilik hakkında bilgi edin'] },
  { title: 'Düzenleyici ve Şeffaflık Raporları', items: ['Dijital Hizmetler Yasası Raporlaması', 'Terör İçerikleri Online Şeffaflık Raporu'] },
  { title: 'Ruh Sağlığı ve Kriz Desteği Kaynakları' },
]
const open = ref<Record<string, boolean>>({})
const toggle = (t: string) => {
  open.value = { ...open.value, [t]: !open.value[t] }
}
</script>

<template>
  <div class="legacy sc">
    <header class="top">
      <div class="in">
        <NuxtLink to="/" class="logo" style="font-size: 24px"><img class="dot" src="/site/spotify-icon.png" alt="" /><span class="word">Spotify</span></NuxtLink>
        <nav>
          <NuxtLink to="/">Premium planları</NuxtLink>
          <NuxtLink to="/magaza">Mağaza</NuxtLink>
          <NuxtLink to="/destek">Destek</NuxtLink>
          <NuxtLink to="/indir">İndir</NuxtLink>
          <span class="bar"></span>
          <NuxtLink to="/kayit">Kaydol</NuxtLink>
          <NuxtLink to="/giris">Oturum aç</NuxtLink>
        </nav>
      </div>
    </header>
    <!-- Kendi çizimimiz: soyut gece göğü (orijinal görsel telifli olduğu için kullanılmadı) -->
    <div class="hero" aria-hidden="true">
      <span class="s s1"></span><span class="s s2"></span><span class="s s3"></span><span class="s s4"></span>
      <span class="cloud c1"></span><span class="cloud c2"></span><span class="cloud c3"></span>
      <span class="planet"></span>
      <span class="orb"></span>
    </div>

    <main class="body">
      <aside class="side">
        <h1>Güvenlik ve Gizlilik merkezi</h1>
        <ul class="nav">
          <li v-for="n in nav" :key="n.title">
            <button v-if="n.items" class="row" :aria-expanded="!!open[n.title]" @click="toggle(n.title)">
              <span>{{ n.title }}</span>
              <svg :class="{ up: open[n.title] }" viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" /></svg>
            </button>
            <a v-else href="#" class="row" @click.prevent>{{ n.title }}</a>
            <ul v-if="n.items && open[n.title]" class="sub">
              <li v-for="i in n.items" :key="i"><a href="#" @click.prevent>{{ i }}</a></li>
            </ul>
          </li>
        </ul>
      </aside>
      <section class="main">
        <h2>Hoş geldin</h2>
        <p>Spotify, dünya çapındaki içerik üreticilerinden milyonlarca şarkıya ve diğer içeriklere erişmeni sağlayan dijital müzik, podcast ve sesli kitap hizmetidir. Güvenli bir ortam sağlama ve kullanıcılarımızın gizliliğini koruma konusunda kararlıyız. Bu yöndeki çalışmalarımızı desteklemek amacıyla küresel ekiplerimiz, Spotify kullanıcılarının zarar görmelerini önlemek, verilerini güvende tutmaya yardımcı olmak ve herkese keyifli bir deneyim sunmak için sürekli olarak çalışıyor.</p>
      </section>
    </main>
  </div>
</template>

<style scoped>
.sc { background: #fff; color: #000; line-height: normal; }
.top { background: #000; height: 72px; position: sticky; top: 0; z-index: 5; }
.top .in { max-width: 1170px; margin: 0 auto; height: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0 20px; }
.top nav { display: flex; align-items: center; gap: 28px; }
.top nav a { color: #fff; font-weight: 700; font-size: 16px; }
.top nav a:hover { color: #1ed760; }
.bar { width: 1px; height: 18px; background: #fff; }
.logo { display: inline-flex; align-items: center; gap: 0.3em; color: #fff; font-weight: 800; letter-spacing: -0.04em; }
.dot { width: 1.2em; height: 1.2em; border-radius: 50%; display: inline-block; }

.hero { position: relative; height: 400px; overflow: hidden; background: linear-gradient(180deg, #8b3fd1 0%, #c54ab8 45%, #f0707a 100%); }
.s { position: absolute; width: 4px; height: 4px; border-radius: 50%; background: #fff; box-shadow: 0 0 8px 2px rgba(255,255,255,.7); }
.s1 { left: 12%; top: 20%; } .s2 { left: 76%; top: 30%; } .s3 { left: 90%; top: 12%; } .s4 { left: 30%; top: 60%; }
.cloud { position: absolute; height: 26px; border-radius: 20px; background: rgba(255, 190, 230, .55); filter: blur(2px); }
.c1 { left: 2%; top: 30%; width: 180px; } .c2 { left: 70%; top: 44%; width: 260px; } .c3 { left: 18%; top: 72%; width: 220px; }
.planet { position: absolute; right: 7%; bottom: -30px; width: 120px; height: 120px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #ffb27a, #f26b2a); }
.orb { position: absolute; left: 50%; top: 50%; width: 300px; height: 330px; transform: translate(-50%, -50%); border-radius: 48% 48% 44% 44%; background: radial-gradient(circle at 45% 35%, #ffe1b3 0 10%, #8a5cf6 30%, #3a1a8a 70%); box-shadow: 0 0 0 26px rgba(255,255,255,.85); }

.body { max-width: 1500px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 440px) minmax(0, 1fr); gap: 48px; padding: 36px 32px 120px; }
.side h1 { font-size: 48px; line-height: 1.08; font-weight: 900; letter-spacing: -0.02em; margin: 0 0 18px; }
.nav, .sub { list-style: none; margin: 0; padding: 0; }
.row { display: flex; width: 100%; align-items: center; justify-content: space-between; padding: 8px 0; font: inherit; font-size: 20px; font-weight: 800; color: #000; background: none; border: 0; cursor: pointer; text-align: left; }
.row svg { width: 22px; height: 22px; fill: none; stroke: #000; stroke-width: 1.6; transition: transform .2s; flex-shrink: 0; }
.row svg.up { transform: rotate(180deg); }
.sub { padding: 4px 0 8px 40px; }
.sub a { display: block; padding: 8px 10px; font-size: 16px; color: #000; border-radius: 6px; }
.sub a:hover { background: #f2f2f2; }
.main h2 { font-size: 32px; font-weight: 800; margin: 16px 0 24px; }
.main p { font-size: 16px; line-height: 1.5; max-width: 980px; }

@media (max-width: 860px) {
  .top nav a:not(:last-child), .bar { display: none; }
  .hero { height: 260px; }
  .orb { width: 190px; height: 210px; box-shadow: 0 0 0 16px rgba(255,255,255,.85); }
  .body { grid-template-columns: minmax(0, 1fr); gap: 16px; padding: 24px 20px 80px; }
  .side h1 { font-size: 36px; }
}
</style>
