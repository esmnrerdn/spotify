<script setup lang="ts">
// İlk projeden (views/LandingView.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
// Fiyat API'den gelir (ilk projede sabit yazılıydı: ₺159).
const props = defineProps<{ price: string }>()
const phonesImg = '/site/duo-phones.png'

const faqs = [
  {
    q: 'Tek bir hesabı mı paylaşıyoruz, yoksa herkesin kendi hesabı mı olacak?',
    a: 'Plandaki her kişinin kendi Premium hesabı olur, böylece oturum açma bilgilerini paylaşmanıza veya bu bilgileri kullanmanıza gerek kalmaz. Artık ayrı hesaplarınız olduğundan müzik tavsiyeleri de kişisel zevklerinize göre uyarlanır.',
  },
  {
    q: 'Premium kullanıcısıyım. Kaydedilen müziklerime ne olacak?',
    a: 'Mevcut Premium hesabını Duo planına yükseltebilir ve tüm kaydedilen müziklerini, çalma listelerini ve tavsiyelerini koruyabilirsin.',
  },
  {
    q: 'Faturalama nasıl yapılıyor? Maliyeti bölüşüyor muyuz?',
    a: 'Duo planını satın alan kişiye her ay tek fatura gönderilir.',
  },
  {
    q: 'Sadece evde mi dinleyebiliriz?',
    a: 'İstediğiniz yerde dinleyebilirsiniz. Aynı adreste yaşadığınızı doğruladıktan sonra Spotify hesaplarınızı istediğiniz yerde ve dilediğiniz cihazda kullanabilirsiniz.',
  },
  {
    q: 'Premium Duo planlarını kullanan plan yöneticileri ve plan üyeleri için sesli kitap dinleme süresi nasıl çalışır?',
    a: "Premium Duo'da plan yöneticisi Sesli Kitaplar+ eklentisi ile kendisi veya plan üyesi için sesli kitap dinleme süresi satın alabilir. Plan üyesi doğrudan plan yöneticisinden de dinleme süresi isteyebilir. Dinleme süresi hesaplar arasında paylaşılamaz. Dinleme süresi her ay sıfırlanır. Kullanılmayan süre sona erer ve sonraki aya devretmez. Dinleme süresinin nasıl çalıştığı ve hangi içeriklerin dahil olduğu gibi ayrıntılar için ",
    link: 'Sesli Kitaplar+ destek sitemize',
    after: ' göz at.',
  },
]

// Her soru bağımsız açılıp kapanır
const open = ref(faqs.map(() => false))
function toggle(i: number) {
  open.value[i] = !open.value[i]
}

const steps = [
  { n: 1, html: "Kaydol veya mevcut hesabınla oturum aç ve<br />Duo'ya katıl." },
  { n: 2, html: 'Birlikte yaşadığın kişiyi e-posta veya<br />WhatsApp ile Duo\'ya katılmaya davet et.' },
  { n: 3, html: "Evdeyken daveti kabul edip adresi<br />doğrulaması yeterli. Artık ikiniz de<br />Duo'lusunuz. *" },
]
</script>

<template>
  <div class="legacy landing">

    <!-- 1. Hero -->
    <section class="orange hero">
      <h1>Premium Duo. İki kişilik müzik.</h1>
      <p class="lead">
        Aynı çatı altında yaşayan çiftler için iki Premium hesabı.<br />
        <strong>Ayda {{ props.price }}. İstediğin zaman iptal et.</strong>
      </p>
      <div class="btns">
        <NuxtLink to="/giris" class="btn btn-dark">Kullanmaya başla</NuxtLink>
        <a href="#nedir" class="btn btn-outline">Bilgi edin</a>
      </div>
      <p class="terms"><a href="#">Hüküm ve koşullar geçerlidir.</a> Aynı adreste yaşayan çiftler için.</p>
    </section>

    <!-- 2. Birlikte dinle -->
    <section class="light together">
      <div class="container rel">
        <div class="together-text">
          <h2 class="left">Birlikte dinle.<br />Ayrı ayrı dinle.</h2>
          <p class="body">
            İki ayrı hesap sayesinde, sırayla dinlemek zorunda<br class="br-d" />
            kalmadan ikiniz de kendi müziğinizin tadını çıkarın.
          </p>
        </div>

        <img class="phones-img" :src="phonesImg" alt="İki telefonda çalma listesi ekranı" />
      </div>
    </section>

    <!-- 3. En uygun seçenek -->
    <MoleculesBestOption :text="`İki kişi için iki ayrı Spotify Premium hesabı ve hepsi için ${props.price} tutarında tek bir fatura.`" />

    <!-- 4. Neden Premium Duo / Premium'lu musun -->
    <MoleculesWhyPlan />

    <!-- 5. Premium Duo nedir -->
    <MoleculesWhatIsDuo />

    <!-- 6. İptal -->
    <MoleculesCancelAnytime />

    <!-- 7. Adımlar -->
    <section class="orange steps">
      <h2>Premium Duo'yu kolayca edin</h2>
      <div class="container steps-grid">
        <div v-for="s in steps" :key="s.n" class="step">
          <span class="num">{{ s.n }}</span>
          <p v-html="s.html"></p>
        </div>
      </div>
      <p class="foot">* Premium Duo planına katılmak için ikinizin de aynı adreste yaşaması gerekir.</p>
    </section>

    <!-- 8. SSS -->
    <section class="faq">
      <h2>Soruların mı var?</h2>
      <p class="body center faq-sub">Yanıtları bizde.</p>

      <div class="container faq-list">
        <div v-for="(f, i) in faqs" :key="f.q" class="item">
          <button class="q" :aria-expanded="open[i]" @click="toggle(i)">
            <span class="q-text">{{ f.q }}</span>
            <svg class="chev" :class="{ up: open[i] }" viewBox="0 0 24 24" width="24" height="24">
              <path d="M4 8.5l8 8 8-8" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <div v-if="open[i]" class="a">
            {{ f.a }}<a v-if="f.link" href="#">{{ f.link }}</a>{{ f.after }}
          </div>
        </div>
      </div>
    </section>

    <!-- 9. Son çağrı -->
    <section class="orange hero final">
      <h1>Premium Duo. İki kişilik müzik.</h1>
      <p class="lead">
        Aynı çatı altında yaşayan çiftler için iki Premium hesabı.<br />
        <strong>Ayda {{ props.price }}. İstediğin zaman iptal et.</strong>
      </p>
      <div class="btns">
        <NuxtLink to="/giris" class="btn btn-dark">Kullanmaya başla</NuxtLink>
      </div>
      <p class="terms"><a href="#">Hüküm ve koşullar geçerlidir.</a> Aynı adreste yaşayan çiftler için.</p>
    </section>
  </div>
</template>

<style scoped>
/* ---------- Genel ---------- */
.landing {
  --orange: #FFA07A;
  --light: #f4f4f4;
  font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif;
  background: var(--light);
  color: #000;
}
.container { max-width: 1140px; margin: 0 auto; }
.orange { background: var(--orange); }
.light { background: var(--light); }

h1, h2 { font-weight: 800; letter-spacing: -0.045em; font-size: clamp(28px, 4.4vw, 44px); line-height: 1.05; text-align: center; }
h2.left { text-align: left; }
.body { font-size: clamp(15px, 1.9vw, 20px); line-height: 1.5; }
.center { text-align: center; }
a { color: inherit; }

/* ---------- Butonlar (üzerine gelince büyür) ---------- */
.btn {
  display: inline-flex; align-items: center; justify-content: center;
  height: 47px; padding: 0 32px; border-radius: 999px;
  font-size: 17px; font-weight: 700; text-decoration: none;
  transition: transform .15s ease;
}
.btn:hover { transform: scale(1.06); }
.btn:active { transform: scale(1.02); }
.btn-dark { background: #000; color: #fff; }
.btn-outline { border: 1.5px solid #000; color: #000; background: transparent; padding: 0 31px; }

/* ---------- 1. Hero ---------- */
.hero { text-align: center; padding: 74px 20px 40px; }
.lead { font-size: clamp(16px, 2vw, 21px); line-height: 1.7; margin-top: 22px; }
.lead strong { font-weight: 800; }
.btns { display: flex; justify-content: center; gap: 8px; margin-top: 36px; }
.terms { font-size: 12px; margin-top: 38px; }
.terms a { text-decoration: underline; }

/* ---------- 2. Birlikte dinle ---------- */
/* Metin solda, telefonlar sağda. Ekran daraldıkça ikisi de oranlı küçülür. */
.together { overflow: hidden; }
.rel { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); min-height: min(464px, 42vw); }
.together-text { align-self: start; padding: clamp(36px, 12vw, 174px) 20px 0 clamp(20px, 5vw, 60px); }
.together-text h2 { font-size: clamp(24px, 3.6vw, 42px); }
.together-text .body { margin-top: 18px; font-size: clamp(14px, 1.8vw, 21px); line-height: 1.45; }

/* Telefon görseli: sütuna oranlı küçülür, bölümün altında kırpılır */
.phones-img { align-self: end; justify-self: end; width: 100%; max-width: 455px; height: auto; display: block; }

/* ---------- 7. Adımlar ---------- */
.steps { padding: 76px 20px 76px; text-align: center; }
.steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 71px; }
.num {
  width: 52px; height: 52px; border-radius: 50%; background: #fff; display: inline-grid; place-items: center;
  font-size: 22px; font-weight: 800; box-shadow: 0 3px 8px rgba(0,0,0,.22);
}
.step p { margin-top: 24px; font-size: 15.5px; line-height: 24px; }
.foot { margin-top: 47px; font-size: 14.5px; }

/* ---------- 8. SSS ---------- */
.faq { background: #f8f8f8; padding: 70px 20px 74px; }
.faq-sub { margin-top: 14px; }
.faq-list { margin-top: 72px; }
.item { background: #fff; border-bottom: 1px solid #e3e3e3; }
.q {
  width: 100%; min-height: 80px; display: flex; align-items: center; justify-content: space-between; gap: 20px;
  padding: 0 28px; text-align: left; font-family: inherit; font-size: 16.5px; font-weight: 700; color: #000;
}
.q:hover { background: #f4f4f4; }
.q:hover .q-text { text-decoration: underline; }
.chev { flex-shrink: 0; transition: transform .2s; }
.chev.up { transform: rotate(180deg); }
.a { padding: 16px 28px 32px; font-size: 15.5px; line-height: 22px; }
.a a { text-decoration: underline; }

/* ---------- 9. Son çağrı ---------- */
.final .btns { margin-top: 36px; }

/* ---------- Tablet: düzen yan yana kalır, sabit satır sonları kalkar ---------- */
@media (max-width: 1100px) {
  .br-d { display: none; }
}

/* ---------- Sadece çok dar mobil ekranda alt alta ---------- */
@media (max-width: 600px) {
  h1, h2 { font-size: 28px; }
  .lead, .body { font-size: 17px; line-height: 26px; }

  .rel { grid-template-columns: 1fr; min-height: 0; }
  .together-text { padding: 48px 20px 0; }
  .together-text h2 { font-size: 28px; }
  .together-text .body { font-size: 17px; }
  .phones-img { justify-self: center; width: min(455px, 92%); margin-top: 32px; }

  .steps-grid { grid-template-columns: 1fr; gap: 32px; }
}
</style>
