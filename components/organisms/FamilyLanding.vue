<script setup lang="ts">
// İlk projeden (views/FamilyView.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
// Fiyat API'den gelir (ilk projede sabit yazılıydı: ₺199).
const props = defineProps<{ price: string }>()
const phonesImg = '/site/family-phones.png'
const profilesImg = '/site/family-profiles.png'

const why = [
  'Çevrimdışı çal. İstediğin yerde dinle.',
  'Reklamsız müzik dinle. Kesintisiz müziğin keyfini çıkar.',
  'İstediğin parçayı seç. Sevdiklerini çal.',
  'Sınırsız şarkı atlama hakkı. Sonraki düğmesine basman yeterli.',
]

const steps = [
  { n: 1, t: 'Mevcut hesabınla kaydol veya oturum aç.' },
  { n: 2, t: "Birlikte yaşadığın aile üyelerini Premium'a davet et." },
  { n: 3, t: 'Aile planına dahil olmak için aile üyelerinin evdeyken daveti kabul edip adreslerini doğrulaması yeterlidir. *' },
]

const faqs = [
  {
    q: 'Tek bir hesabı mı paylaşıyoruz, yoksa herkesin kendi hesabı mı olacak?',
    a: "Premium Aile'ye davet edilen her aile üyesi kendi Premium hesabına sahip olur böylece istediğin zaman kendi müziğini çalabilirsin. Spotify'ı kullanabilmek için birbirinizin oturum açma bilgilerini kullanmanız veya zaman planlaması yapmanız gerekmez. Artık ayrı hesaplarınız olduğundan müzik önerileri de kişisel zevklerinize göre uyarlanmıştır.",
  },
  {
    q: 'Premium kullanıcısıyım. Kaydedilen müziklerime ne olacak?',
    a: 'Mevcut Premium hesabını Aile planına yükseltebilir ve tüm kaydedilen müziklerini, çalma listelerini ve önerilerini koruyabilirsin.',
  },
  {
    q: 'Faturalama nasıl yapılıyor? Maliyeti bölüşüyor muyuz?',
    a: `Aile planını satın alan kullanıcıya her ay ${props.price} tutarında tek bir fatura gönderilir.`,
  },
  {
    q: 'Sadece evde mi dinleyebiliriz?',
    a: "Spotify'ı istediğin yerde, istediğin cihazda dinleyebilirsin.",
  },
  {
    q: 'Premium Aile planlarını kullanan plan yöneticileri ve plan üyeleri için sesli kitap dinleme süresi nasıl çalışır?',
    a: 'Premium Aile planı yöneticileri Sesli Kitaplar+ eklentisiyle kendileri veya plan üyeleri için sesli kitap dinleme süresi satın alabilir. Plan üyeleri doğrudan plan yöneticisinden de dinleme süresi isteyebilir. Dinleme süresi hesaplar arasında paylaşılamaz. Dinleme süresi her ay sıfırlanır. Kullanılmayan süre sona erer ve sonraki aya devretmez. Dinleme süresinin nasıl çalıştığı ve hangi içeriklerin dahil olduğu gibi ayrıntılar için ',
    link: 'Sesli Kitaplar+ destek sitemize',
    after: ' göz at.',
  },
]
// Her soru bağımsız açılıp kapanır
const open = ref(faqs.map(() => false))
const toggle = (i: number) => { open.value[i] = !open.value[i] }
</script>

<template>
  <div class="legacy landing family">
    <!-- Premium Aile sayfası. Duo sayfasıyla aynı bileşenler; vurgu rengi lila. -->

    <!-- 1. Hero -->
    <section class="lilac hero">
      <h1>Premium Aile</h1>
      <p class="lead">Aynı çatı altında yaşayan aile üyeleri için 6 ayrı Premium hesabı. Ayda {{ props.price }}. İstediğin zaman iptal et.</p>
      <NuxtLink to="/giris" class="btn btn-dark">Kullanmaya başla</NuxtLink>
      <p class="terms"><a href="#">Hüküm ve koşullar geçerlidir.</a> Aynı adreste yaşayan aileler için.</p>
    </section>

    <!-- 2. Birlikte / ayrı ayrı (her zaman yan yana, oranlı küçülür) -->
    <section class="light together">
      <div class="container rel">
        <div class="together-text">
          <h2>İster birlikte ister ayrı ayrı dinleyin.</h2>
          <p class="body">Ayrı hesaplar sayesinde herkes istediği zaman kendi reklamsız müziğinin tadını çıkarabilir.</p>
        </div>
        <img class="phones-img" :src="phonesImg" alt="Üç telefonda çalma listesi ekranı: Salsa Latino, Happy Favorites, 80s Dance Hits" />
      </div>
    </section>

    <!-- 3. Lila şerit -->
    <MoleculesBestOption
      title="Aile için en uygun seçenek"
      :text="`Aynı çatı altında yaşayan aile üyeleri 6 Premium hesabının tadını çıkarabilir. Ayda yalnızca ${props.price} ödersin.`"
    />

    <!-- 4. Avantajlar -->
    <MoleculesWhyPlan
      title="Neden Premium Aile?"
      sub="Ailende birinin zaten Spotify hesabı varsa, Aile planına geçip aşağıdakileri koruyabilir:"
      :why="why"
    />

    <!-- 5. Ebeveyn kontrolleri (her zaman yan yana) -->
    <section class="lilac parental">
      <div class="container two">
        <div class="ptext">
          <h2>Ebeveyn kontrolleri</h2>
          <p>Premium'da aile üyelerin için sansürsüz içerik filtrelerini ayarlayabilirsin. Böylece her zaman ne duyabileceklerine (ve duyamayacaklarına) sen karar verirsin.</p>
        </div>
        <div class="pcard">
          <img :src="profilesImg" alt="Profil listesi: You, Ana, Olivia" />
        </div>
      </div>
    </section>

    <!-- 6. İstediğin zaman iptal et -->
    <MoleculesCancelAnytime pill="#773596" text="Premium Aile sana göre değil mi? Sorun yok. İstediğin zaman iptal edebilirsin." />

    <!-- 7. 3 adım -->
    <section class="lilac steps">
      <h2>Premium Aile'yi edinmek çok kolay</h2>
      <div class="container steps-grid">
        <div v-for="st in steps" :key="st.n" class="step">
          <span class="num">{{ st.n }}</span>
          <p>{{ st.t }}</p>
        </div>
      </div>
      <p class="foot">* Aile planı üyeleri, Premium Aile'ye katılmak için aynı adreste yaşamak zorundadır.</p>
    </section>

    <!-- 8. SSS -->
    <section class="faq">
      <h2>Soruların mı var?</h2>
      <p class="faq-sub">Yanıtları bizde.</p>
      <div class="container faq-list">
        <div v-for="(f, i) in faqs" :key="f.q" class="item">
          <button class="q" :aria-expanded="open[i]" @click="toggle(i)">
            <span class="q-text">{{ f.q }}</span>
            <svg class="chev" :class="{ up: open[i] }" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M4 8.5l8 8 8-8" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <div v-if="open[i]" class="a">{{ f.a }}<a v-if="f.link" href="#">{{ f.link }}</a>{{ f.after }}</div>
        </div>
      </div>
    </section>

    <!-- 9. Alt çağrı -->
    <section class="lilac hero">
      <h1>Premium Aile</h1>
      <p class="lead">Aynı çatı altında yaşayan aile üyeleri için 6 ayrı Premium hesabı. Ayda {{ props.price }}. İstediğin zaman iptal et.</p>
      <NuxtLink to="/giris" class="btn btn-dark">Kullanmaya başla</NuxtLink>
      <p class="terms"><a href="#">Hüküm ve koşullar geçerlidir.</a> Aynı adreste yaşayan aileler için.</p>
    </section>
  </div>
</template>

<style scoped>
/* --orange değişkeni Duo bileşenlerinde vurgu rengi; burada lila */
.landing {
  --orange: #D8A3FF;
  --light: #f4f4f4;
  font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif;
  background: var(--light);
  color: #000;
}
.container { max-width: 1140px; margin: 0 auto; }
.lilac { background: var(--orange); }
.light { background: var(--light); }
a { color: inherit; }

h1, h2 { font-weight: 800; letter-spacing: -0.045em; line-height: 1.05; }

/* ---------- Hero ---------- */
.hero { text-align: center; padding: clamp(40px, 5vw, 74px) 20px clamp(30px, 3.4vw, 50px); }
h1 { font-size: clamp(26px, 3vw, 44px); }
.lead { font-size: clamp(12px, 1.5vw, 22px); line-height: 1.5; margin: clamp(14px, 2vw, 30px) auto 0; }
.btn {
  display: inline-flex; align-items: center; justify-content: center; margin-top: clamp(20px, 2.6vw, 38px);
  height: clamp(40px, 3.3vw, 49px); padding: 0 clamp(22px, 2.2vw, 32px); border-radius: 999px;
  font-size: clamp(14px, 1.15vw, 17px); font-weight: 700; transition: transform .15s ease;
}
.btn:hover { transform: scale(1.06); }
.btn:active { transform: scale(1.02); }
.btn-dark { background: #000; color: #fff; }
.terms { font-size: clamp(10px, .78vw, 12px); margin-top: clamp(24px, 3vw, 44px); }
.terms a { text-decoration: underline; }

/* ---------- Birlikte / ayrı ayrı: metin solda, telefonlar sağda; daralınca oranlı küçülür ---------- */
.together { overflow: hidden; }
.rel { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); align-items: end; min-height: min(380px, 34vw); }
.together-text { align-self: center; padding: clamp(24px, 6vw, 90px) clamp(8px, 2vw, 20px) clamp(24px, 4vw, 60px) clamp(16px, 5vw, 60px); }
.together-text h2 { font-size: clamp(16px, 3.1vw, 44px); max-width: 15em; }
.together-text .body { margin-top: clamp(8px, 1.4vw, 20px); font-size: clamp(11px, 1.7vw, 24px); line-height: 1.4; max-width: 24em; }
.phones-img { justify-self: end; width: 100%; max-width: 455px; height: auto; display: block; margin-top: clamp(16px, 4vw, 60px); }

/* ---------- Ebeveyn kontrolleri: metin solda, profil kartı sağda; oranlı küçülür ---------- */
.parental { padding: clamp(28px, 7.4vw, 108px) clamp(12px, 2vw, 20px); }
.two { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: clamp(12px, 4vw, 60px); align-items: center; }
.ptext { padding-left: clamp(4px, 3.5vw, 60px); }
.ptext h2 { font-size: clamp(16px, 2.6vw, 38px); }
.ptext p { margin-top: clamp(6px, 1vw, 14px); font-size: clamp(11px, 1.6vw, 23px); line-height: 1.38; max-width: 21em; }
.pcard { background: #fff; justify-self: end; width: 100%; max-width: 455px; }
.pcard img { display: block; width: 100%; height: auto; }

/* ---------- 3 adım ---------- */
.steps { padding: clamp(36px, 5.3vw, 78px) clamp(10px, 2vw, 20px) clamp(36px, 5.3vw, 78px); text-align: center; }
.steps h2 { font-size: clamp(16px, 2.6vw, 38px); }
.steps-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(8px, 2vw, 30px); margin-top: clamp(24px, 4.2vw, 62px); }
.num { width: clamp(30px, 4vw, 60px); aspect-ratio: 1; border-radius: 50%; background: #1d1717; color: #fff; display: inline-grid; place-items: center; font-size: clamp(13px, 1.6vw, 24px); font-weight: 800; }
.step p { margin: clamp(10px, 1.8vw, 26px) auto 0; max-width: 22em; font-size: clamp(10px, 1.2vw, 17px); line-height: 1.55; }
.foot { margin-top: clamp(20px, 3.2vw, 46px); font-size: clamp(9px, .95vw, 14px); }

/* ---------- SSS ---------- */
.faq { background: #f8f8f8; padding: clamp(40px, 6.6vw, 96px) clamp(10px, 2vw, 20px) clamp(40px, 6vw, 88px); text-align: center; }
.faq h2 { font-size: clamp(22px, 2.6vw, 38px); }
.faq-sub { margin-top: clamp(4px, .8vw, 12px); font-size: clamp(14px, 1.5vw, 22px); }
.faq-list { margin-top: clamp(32px, 5.6vw, 82px); text-align: left; }
.item { background: #fff; border-bottom: 1px solid #e3e3e3; }
.q { width: 100%; min-height: clamp(56px, 5.4vw, 80px); display: flex; align-items: center; justify-content: space-between; gap: 20px;
  padding: 0 clamp(14px, 1.9vw, 28px); text-align: left; font-family: inherit; font-size: clamp(13px, 1.25vw, 18px); font-weight: 700; color: #000; }
.q:hover { background: #f4f4f4; }
.q:hover .q-text { text-decoration: underline; }
.chev { flex-shrink: 0; transition: transform .2s; }
.chev.up { transform: rotate(180deg); }
.a { padding: clamp(10px, 1.1vw, 16px) clamp(16px, 2.2vw, 32px) clamp(20px, 2.2vw, 32px); font-size: clamp(12px, 1.15vw, 16.5px); line-height: 1.5; }
.a a { text-decoration: underline; }

/* Aile sayfasında ortak bileşenlerin başlıkları biraz daha küçük (ekran görüntüsündeki gibi tek satır) */
.family :deep(.best h2) { font-size: clamp(18px, 2.6vw, 38px); }
.family :deep(.why h2) { font-size: clamp(14px, 2.6vw, 38px); }
</style>
