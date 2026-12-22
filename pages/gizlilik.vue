<script setup lang="ts">
// Gizlilik politikası (SSG). Ders projesi için hazırlanmış özgün, örnek metin.
usePageSeo({ title: 'Gizlilik politikası', description: 'Bu ders projesinde hangi verilerin, nerede ve ne amaçla saklandığı.' })
</script>

<template>
  <div class="container prose legal">
    <h1>Gizlilik politikası</h1>
    <p class="legal__date">Son güncelleme: 18 Aralık 2026</p>
    <p>Bu metin, Web Programlama dersi için hazırlanan Spotify Mağaza klonunda verilerin nasıl işlendiğini açıklayan <strong>örnek</strong> bir politikadır. Gerçek bir şirketin hukuki metni değildir.</p>

    <h2>1. Topladığımız veriler</h2>
    <ul>
      <li><strong>Hesap bilgileri:</strong> ad, e-posta adresi ve (Firebase Authentication tarafından şifrelenerek saklanan) şifre.</li>
      <li><strong>Alışveriş verileri:</strong> sepet, favoriler, adresler, siparişler ve ürün yorumları.</li>
      <li><strong>Tarayıcı verileri:</strong> misafir sepeti ve son bakılan ürünler, cihazının yerel depolama alanında (localStorage) tutulur.</li>
    </ul>
    <h2>2. Verilerin saklandığı yer</h2>
    <p>Firebase yapılandırılmışsa kullanıcıya özel veriler Cloud Firestore’da saklanır ve güvenlik kuralları gereği yalnızca hesabın sahibi tarafından okunabilir. Yorumlar herkese açık olarak gösterilir.</p>
    <p>Firebase yapılandırılmamışsa (demo modu) tüm veriler yalnızca senin tarayıcında kalır; tarayıcı verilerini temizlediğinde silinir.</p>
    <h2>3. Ödeme bilgileri</h2>
    <p>Ödeme adımı simülasyondur. Kart numarası, son kullanma tarihi ve güvenlik kodu hiçbir yere gönderilmez ve saklanmaz; siparişte yalnızca kartın son dört hanesi ve kart türü tutulur.</p>
    <h2>4. Çerezler</h2>
    <p>Site, reklam veya takip amaçlı çerez kullanmaz. Oturum bilgisi Firebase SDK’sı tarafından tarayıcıda saklanır.</p>
    <h2>5. Haklarınız</h2>
    <p>Hesabındaki adres ve yorumları Hesabım sayfasından silebilirsin. Hesabının tamamen silinmesini istersen <NuxtLink to="/iletisim">iletişim formunu</NuxtLink> kullanabilirsin.</p>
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
