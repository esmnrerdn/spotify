<script setup lang="ts">
// Sıkça sorulan sorular (SSG).
usePageSeo({ title: 'Sıkça sorulan sorular', description: 'Sipariş, kargo, iade, ödeme, dijital ürünler ve Premium hakkında sık sorulan sorular.' })

const groups = [
  {
    title: 'Sipariş ve kargo',
    items: [
      { q: 'Siparişim ne zaman kargoya verilir?', a: 'Stokta olan ürünler 1 iş günü içinde kargoya verilir. Standart teslimat 2–4 iş günü, hızlı teslimat 1–2 iş günü sürer.' },
      { q: 'Kargo ücreti ne kadar?', a: '750 ₺ ve üzeri siparişlerde standart kargo ücretsizdir. Altındaki siparişlerde 49,90 ₺, hızlı teslimatta 89,90 ₺ kargo ücreti alınır.' },
      { q: 'Ön sipariş ürünleri ne zaman gönderilir?', a: 'Ön sipariş ürünleri çıkış tarihinde, aynı siparişteki diğer ürünlerle birlikte kargolanır.' },
    ],
  },
  {
    title: 'İade ve değişim',
    items: [
      { q: 'Ürünü iade edebilir miyim?', a: 'Fiziksel ürünleri teslimattan itibaren 14 gün içinde, kullanılmamış ve orijinal ambalajında olmak şartıyla iade edebilirsin.' },
      { q: 'Beden değişimi ücretli mi?', a: 'Tişört ve kapüşonlularda ilk beden değişimi ücretsizdir.' },
      { q: 'Dijital ürünler iade edilir mi?', a: 'Sesli kitap, hediye kartı kodu ve e-biletler teslim edildikten sonra iade edilemez; teknik bir sorun varsa destek ekibimize yaz.' },
    ],
  },
  {
    title: 'Ödeme ve Premium',
    items: [
      { q: 'Hangi ödeme yöntemlerini kullanabilirim?', a: 'Kredi kartı, banka kartı ve hediye kartı ile ödeme yapabilirsin. Anlaşmalı kartlarda 500 ₺ üzeri alışverişlerde 3 ve 6 taksit seçeneği vardır.' },
      { q: 'Kupon kodunu nereye yazarım?', a: 'Sepet ve ödeme sayfasındaki sipariş özetinde “Kupon kodu” alanını kullan. Örnek kodlar: MUZIK10, OGRENCI15.' },
      { q: 'Premium’u istediğim zaman iptal edebilir miyim?', a: 'Evet. İptal ettiğinde dönem sonuna kadar Premium özelliklerini kullanmaya devam edersin.' },
    ],
  },
  {
    title: 'Proje hakkında',
    items: [
      { q: 'Bu gerçek bir mağaza mı?', a: 'Hayır. Bu site bir ders projesidir; ürünler kurgusaldır ve ödeme simüle edilir. Kartından ücret alınmaz.' },
      { q: 'Verilerim nerede saklanıyor?', a: 'Firebase yapılandırıldıysa hesabın, sepetin, favorilerin, adreslerin ve siparişlerin Cloud Firestore’da; yapılandırılmadıysa (demo modu) yalnızca kendi tarayıcında saklanır.' },
    ],
  },
]
</script>

<template>
  <div class="container faq">
    <h1>Sıkça sorulan sorular</h1>
    <p class="faq__lead">Aradığın cevabı bulamazsan <NuxtLink to="/destek">destek merkezine</NuxtLink> göz at ya da <NuxtLink to="/iletisim">bize yaz</NuxtLink>.</p>
    <section v-for="g in groups" :key="g.title" class="faq__group">
      <h2>{{ g.title }}</h2>
      <MoleculesFaqItem v-for="it in g.items" :key="it.q" :question="it.q">
        <p>{{ it.a }}</p>
      </MoleculesFaqItem>
    </section>
  </div>
</template>

<style scoped>
.faq {
  max-width: 860px;
  padding-top: 64px;
  padding-bottom: 96px;
}
.faq h1 {
  font-size: clamp(36px, 5vw, 56px);
  letter-spacing: -0.04em;
}
.faq__lead {
  margin: 12px 0 32px;
  color: var(--text-sub);
}
.faq__lead a {
  color: var(--text);
  text-decoration: underline;
}
.faq__group {
  margin-top: 32px;
}
.faq__group h2 {
  font-size: 22px;
  margin-bottom: 4px;
}
</style>
