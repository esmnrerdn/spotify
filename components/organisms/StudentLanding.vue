<script setup lang="ts">
// İlk projeden (views/StudentView.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
// Fiyatlar API'den gelir (ilk projede sabit yazılıydı: ₺60 ve Bireysel ₺115).
const props = defineProps<{ price: string; individualPrice: string }>()
const adsImg = '/site/student-ads.png'
const offlineImg = '/site/student-offline.png'
const musicImg = '/site/student-music.png'
const qualityImg = '/site/student-quality.png'

const features = [
  { img: adsImg, t: 'Reklamsız müzik dinle', d: 'Gün batana kadar çalış. Gün ağarana kadar dans et.' },
  { img: offlineImg, t: 'Çevrimdışı dinle', d: 'Nerede olursan ol, artık verilerinin bitmesinden endişelenmene gerek yok.' },
  { img: musicImg, t: 'Her ana uygun müzik', d: 'Milyonlarca şarkı, muhteşem çalma listeleri.' },
  { img: qualityImg, t: 'Kulaklarının pası silinsin', d: 'Premium ile her şarkıyı daha yüksek kalitede dinleyebilirsin.' },
]

const faqs = [
  { q: 'Bu plandan yararlanabilir miyim?', a: 'Teklif koşullarını karşılayan geçerli bir yükseköğretim kurumuna kayıtlıysan ve 18 yaşın üzerindeysen yararlanabilirsin. Premium Öğrenci planını en fazla 4 yıl boyunca kullanabilirsin.' },
  { q: 'Öğrencilik durumum nasıl doğrulanır?', a: 'SheerID adlı üçüncü taraf hizmeti kullanarak öğrencilik durumunu ve kayıtlı olduğun kurumun koşulları karşılayıp karşılamadığını doğrularız. ', link: 'Bilgi edin', after: '.' },
  { q: 'Mezun olduğumda veya okuldan ayrıldığımda hesabıma ne olacak?', a: `Üye olduğun veya üyeliğini yeniden doğruladığın son tarihten itibaren, en fazla 12 ay boyunca Premium Öğrenci erişimin olmaya devam eder. Bu süre bittiğinde artık öğrenci değilsen bundan sonra Premium Öğrenci üyeliğinden yararlanamazsın. Üyeliğin otomatik olarak, aylık ücreti ${props.individualPrice} olan Premium Bireysel planına geçer.` },
  { q: 'Ne zaman ve ne kadar ödeme yapacağım?', a: `Aylık ${props.price} ödeme yapacaksın. Fiyat daha sonra değişecek olursa sana önceden haber vereceğiz. Spotify Hesap sayfandan istediğin zaman iptal edebilirsin.` },
]
</script>

<template>
  <div class="legacy landing student">

    <!-- 1. Hero -->
    <section class="mint hero">
      <h1>Öğrenciler için Premium ilk 1 ay ücretsiz</h1>
      <p class="lead">Sonra ayda yalnızca {{ props.price }}. İstediğin zaman iptal et.</p>
      <NuxtLink to="/giris" class="btn">Premium'u Edin</NuxtLink>
      <p class="terms">
        Teklif yalnızca koşulları karşılayan geçerli yükseköğretim kurumlarına kayıtlı olan öğrencilere özeldir. Premium'u daha
        önce deneyen kullanıcılar bu tekliften yararlanamaz. Spotify Öğrenci İndirimi <a href="#">Hüküm ve Koşulları</a>'na tabidir.
      </p>
    </section>

    <!-- 2. Derslerine müzik kat — her zaman 4 sütun, oranlı küçülür -->
    <section class="feats">
      <h2>Derslerine müzik kat</h2>
      <ul class="grid">
        <li v-for="f in features" :key="f.t">
          <img :src="f.img" alt="" aria-hidden="true" />
          <h3>{{ f.t }}</h3>
          <p>{{ f.d }}</p>
        </li>
      </ul>
    </section>

    <!-- 3. SSS -->
    <MoleculesFaqSection sub="Tüm cevaplar bizde" :items="faqs" />

    <!-- 4. Alt çağrı -->
    <section class="mint hero">
      <h1>Öğrenciler 1 aylık ücretsiz Premium edinebilir</h1>
      <p class="lead">Sonra ayda yalnızca {{ props.price }}. İstediğin zaman iptal et.</p>
      <NuxtLink to="/giris" class="btn">Premium'u Edin</NuxtLink>
      <p class="terms">
        Teklif yalnızca koşulları karşılayan geçerli yükseköğretim kurumlarına kayıtlı olan öğrencilere özeldir. Premium'u daha
        önce deneyen kullanıcılar bu tekliften yararlanamaz. Spotify Öğrenci İndirimi <a href="#">Hüküm ve Koşulları</a>'na tabidir.
      </p>
    </section>
  </div>
</template>

<style scoped>
.landing { --mint: #91EEDB; font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif; background: #fff; color: #000; }
.mint { background: var(--mint); }
a { color: inherit; }
h1, h2, h3 { font-weight: 800; letter-spacing: -0.04em; line-height: 1.1; }

/* ---------- Hero ---------- */
.hero { text-align: center; padding: clamp(44px, 6.4vw, 94px) clamp(12px, 2vw, 20px) clamp(44px, 5.8vw, 86px); }
h1 { font-size: clamp(20px, 2.75vw, 40px); }
.lead { margin-top: clamp(12px, 1.9vw, 28px); font-size: clamp(13px, 1.6vw, 24px); }
.btn {
  display: inline-flex; align-items: center; justify-content: center; margin-top: clamp(18px, 2.3vw, 34px);
  height: clamp(40px, 3.3vw, 49px); padding: 0 clamp(22px, 2.2vw, 32px); border-radius: 999px;
  background: #000; color: #fff; font-size: clamp(13px, 1.15vw, 17px); font-weight: 700; transition: transform .15s ease;
}
.btn:hover { transform: scale(1.06); }
.btn:active { transform: scale(1.02); }
.terms { max-width: 640px; margin: clamp(20px, 2.6vw, 38px) auto 0; font-size: clamp(9px, .8vw, 12px); line-height: 1.5; }
.terms a { text-decoration: underline; }

/* ---------- Özellikler ---------- */
.feats { padding: clamp(36px, 5vw, 74px) clamp(10px, 2vw, 20px) clamp(40px, 6.4vw, 94px); text-align: center; }
.feats h2 { font-size: clamp(20px, 2.6vw, 38px); }
.grid { list-style: none; padding: 0; margin: clamp(28px, 4.8vw, 70px) auto 0; max-width: 1140px;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(6px, 1.6vw, 24px); }
.grid img { display: block; width: clamp(56px, 9.8vw, 144px); height: auto; margin: 0 auto; }
h3 { margin-top: clamp(14px, 3.5vw, 52px); font-size: clamp(10.5px, 1.45vw, 21px); }
.grid p { max-width: 14em; margin: clamp(6px, .9vw, 14px) auto 0; font-size: clamp(9.5px, 1.1vw, 16px); line-height: 1.5; }
</style>
