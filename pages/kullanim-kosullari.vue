<script setup lang="ts">
// Kullanım koşulları ve mesafeli satış bilgilendirmesi (SSG). Örnek, özgün metin.
usePageSeo({ title: 'Kullanım koşulları', description: 'Bu ders projesinin kullanım koşulları ve örnek mesafeli satış bilgilendirmesi.' })
</script>

<template>
  <div class="container prose legal">
    <h1>Kullanım koşulları</h1>
    <p class="legal__date">Son güncelleme: 18 Aralık 2026</p>
    <p>Bu site bir <strong>ders projesidir</strong>. Aşağıdaki koşullar, gerçek bir e-ticaret sitesinde bulunan metinlerin yapısını göstermek için hazırlanmış örneklerdir ve hukuki bağlayıcılığı yoktur.</p>
    <h2>1. Hizmetin kapsamı</h2>
    <p>Site; Premium planlarını tanıtır, kurgusal ürünlerin bulunduğu bir mağaza sunar ve kullanıcıların hesap oluşturup sipariş vermesini simüle eder.</p>
    <h2>2. Hesap</h2>
    <ul>
      <li>Kayıt olurken verdiğin bilgilerin doğru olmasından sen sorumlusun.</li>
      <li>Şifreni kimseyle paylaşmamalısın; hesabındaki işlemlerden sen sorumlusun.</li>
    </ul>
    <h2>3. Siparişler ve fiyatlar</h2>
    <p>Ürün fiyatları ve kampanyalar örnek veridir. Sipariş adımında gösterilen toplam tutar kargo ücreti ve kupon indirimini içerir. Ödeme simüle edildiği için hiçbir tahsilat yapılmaz.</p>
    <h2>4. Mesafeli satış bilgilendirmesi (örnek)</h2>
    <p>Gerçek bir mağazada bu bölümde satıcı bilgileri, ürünün temel özellikleri, toplam fiyat, ödeme ve teslimat bilgileri ile cayma hakkı açıklanır. Cayma hakkı ve iade süreci için <NuxtLink to="/iade-kosullari">iade koşulları</NuxtLink> sayfasına bakabilirsin.</p>
    <h2>5. Kullanıcı içerikleri</h2>
    <p>Ürün yorumları herkese açık olarak yayınlanır. Hakaret, kişisel bilgi veya reklam içeren yorumlar kaldırılabilir.</p>
    <h2>6. Değişiklikler</h2>
    <p>Koşullar proje geliştikçe güncellenebilir. Güncel metin her zaman bu sayfada yer alır.</p>
  </div>
</template>

<style scoped>
.legal {
  max-width: 820px;
  padding-top: 64px;
  padding-bottom: 96px;
}
.legal h1 {
  font-size: clamp(36px, 5vw, 56px);
  letter-spacing: -0.04em;
  line-height: 1.05;
}
.legal__date {
  margin: 8px 0 24px;
  font-size: 14px;
}
</style>
