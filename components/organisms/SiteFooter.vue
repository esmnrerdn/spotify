<script setup lang="ts">
// Organism: site alt bilgisi — ilk projedeki iki altbilginin aynısı.
// 'landing': spotify.com sayfaları (SiteFooter), 'support': destek sayfaları (SupportFooter).
// Dış bağlantılar ilk projedeki gibi spotify.com sayfalarına gider.
withDefaults(defineProps<{ variant?: 'landing' | 'support' }>(), { variant: 'landing' })
</script>

<template>
  <!-- Ana site altbilgisi -->
  <footer v-if="variant === 'landing'" class="legacy footer">
    <div class="container grid">
      <div class="logo-col">
        <NuxtLink to="/web-player" class="logo" style="font-size: 22px"><img class="dot" src="/site/spotify-icon.png" alt="" /><span class="word">Spotify</span></NuxtLink>
      </div>

      <div class="col">
        <h3>Şirket</h3>
        <ul>
          <li><a href="https://www.spotify.com/tr/about-us/contact/" target="_blank" rel="noopener">Hakkında</a></li>
          <li><a href="https://www.lifeatspotify.com/" target="_blank" rel="noopener">Kariyer</a></li>
          <li><a href="https://newsroom.spotify.com/" target="_blank" rel="noopener">For the Record</a></li>
        </ul>
      </div>

      <div class="col">
        <h3>Topluluklar</h3>
        <ul>
          <li><a href="https://artists.spotify.com/" target="_blank" rel="noopener">Sanatçılar İçin</a></li>
          <li><a href="https://creators.spotify.com/" target="_blank" rel="noopener">İçerik Üreticiler<br />İçin</a></li>
          <li><a href="https://authors.spotify.com/" target="_blank" rel="noopener">Yazarlar İçin</a></li>
          <li><a href="https://developer.spotify.com/" target="_blank" rel="noopener">Geliştiriciler</a></li>
          <li><a href="https://ads.spotify.com/" target="_blank" rel="noopener">Reklam</a></li>
          <li><a href="https://investors.spotify.com/" target="_blank" rel="noopener">Investors</a></li>
          <li><a href="https://spotifyforvendors.com/" target="_blank" rel="noopener">Vendors</a></li>
        </ul>
      </div>

      <div class="col">
        <h3>Yararlı<br />bağlantılar</h3>
        <ul>
          <li><NuxtLink to="/destek">Destek</NuxtLink></li>
          <li><NuxtLink to="/web-player">Web Çalar</NuxtLink></li>
          <li><NuxtLink to="/ucretsiz">Free Mobile App</NuxtLink></li>
          <li><NuxtLink to="/destek/makale/calma-listelerini-spotify-a-aktarma">Müziklerini içe<br />aktar</NuxtLink></li>
        </ul>
      </div>

      <div class="col">
        <h3>Spotify planları</h3>
        <ul>
          <li><NuxtLink to="/premium/bireysel">Premium Bireysel</NuxtLink></li>
          <li><NuxtLink to="/">Premium Duo</NuxtLink></li>
          <li><NuxtLink to="/premium/aile">Premium Aile</NuxtLink></li>
          <li><NuxtLink to="/premium/ogrenci">Premium<br />Öğrenci</NuxtLink></li>
          <li><NuxtLink to="/ucretsiz">Spotify Free</NuxtLink></li>
        </ul>
      </div>

      <div class="social">
        <a href="https://www.instagram.com/spotify/" target="_blank" rel="noopener" aria-label="Instagram">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.3" cy="6.7" r="1" fill="#fff" stroke="none" />
          </svg>
        </a>
        <a href="https://x.com/spotify" target="_blank" rel="noopener" aria-label="X"><span class="glyph">𝕏</span></a>
        <a href="https://www.facebook.com/Spotify" target="_blank" rel="noopener" aria-label="Facebook"><span class="glyph fb">f</span></a>
      </div>
    </div>

    <!-- Alt satır: yasal bağlantılar (sol), bölge ve telif (sağ) -->
    <div class="container bottom">
      <ul class="legal">
        <li><a href="https://www.spotify.com/tr/legal/" target="_blank" rel="noopener">Yasal</a></li>
        <li><NuxtLink to="/guvenlik-ve-gizlilik">Güvenlik ve Gizlilik Merkezi</NuxtLink></li>
        <li><a href="https://www.spotify.com/tr/legal/privacy-policy/" target="_blank" rel="noopener">Gizlilik Politikası</a></li>
        <li><a href="https://www.spotify.com/tr/legal/cookies-policy/" target="_blank" rel="noopener">Tanımlama Bilgisi Ayarları</a></li>
        <li><a href="https://www.spotify.com/tr/legal/privacy-policy/" target="_blank" rel="noopener">Reklamlar Hakkında</a></li>
        <li><a href="https://www.spotify.com/tr/accessibility/" target="_blank" rel="noopener">Erişilebilirlik</a></li>
      </ul>
      <div class="right">
        <div class="region">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#b3b3b3" stroke-width="1.6">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
          </svg>
          <span>Türkiye</span>
        </div>
        <span class="copy">© 2026 Spotify AB</span>
      </div>
    </div>
  </footer>

  <!-- Destek sayfaları altbilgisi -->
  <footer v-else class="legacy sfoot">
    <div class="fgrid">
      <NuxtLink to="/" class="logo" style="font-size: 30px"><img class="dot" src="/site/spotify-icon.png" alt="" /><span class="word">Spotify</span></NuxtLink>
      <div><h3>Şirket</h3><a href="https://www.spotify.com/tr/about-us/contact/" target="_blank" rel="noopener">Hakkında</a><a href="https://www.lifeatspotify.com/" target="_blank" rel="noopener">Kariyer</a><a href="https://newsroom.spotify.com/" target="_blank" rel="noopener">For the Record</a></div>
      <div><h3>Topluluklar</h3><a href="https://artists.spotify.com/" target="_blank" rel="noopener">Sanatçılar İçin</a><a href="https://creators.spotify.com/" target="_blank" rel="noopener">İçerik Üreticiler İçin</a><a href="https://authors.spotify.com/" target="_blank" rel="noopener">Yazarlar İçin</a><a href="https://developer.spotify.com/" target="_blank" rel="noopener">Geliştiriciler</a><a href="https://ads.spotify.com/" target="_blank" rel="noopener">Reklam</a><a href="https://investors.spotify.com/" target="_blank" rel="noopener">Yatırımcılar</a><a href="https://spotifyforvendors.com/" target="_blank" rel="noopener">Satıcılar</a></div>
      <div><h3>Kullanışlı bağlantılar</h3><NuxtLink to="/destek">Destek</NuxtLink><NuxtLink to="/web-player">Web Player</NuxtLink><NuxtLink to="/ucretsiz">Ücretsiz Mobil Uygulama</NuxtLink></div>
      <div><h3>Spotify Planları</h3><NuxtLink to="/premium/bireysel">Premium Bireysel</NuxtLink><NuxtLink to="/">Premium Duo</NuxtLink><NuxtLink to="/premium/aile">Premium Aile</NuxtLink><NuxtLink to="/premium/ogrenci">Premium Öğrenci</NuxtLink><NuxtLink to="/ucretsiz">Spotify Free</NuxtLink></div>
      <div class="social">
        <a href="https://www.instagram.com/spotify/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="#fff" stroke="none" /></svg></a>
        <a href="https://x.com/spotify" target="_blank" rel="noopener" aria-label="X"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 4l16 16M20 4L4 20" stroke="#fff" stroke-width="1.6" /></svg></a>
        <a href="https://www.facebook.com/Spotify" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="10" fill="#fff" /><path d="M13.2 21v-7h2.3l.4-2.7h-2.7V9.6c0-.8.3-1.3 1.4-1.3H16V5.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5v2H8.3V14h2.3v7z" fill="#000" /></svg></a>
      </div>
    </div>
    <div class="legal">
      <ul>
        <li><a href="https://www.spotify.com/tr/legal/" target="_blank" rel="noopener">Yasal</a></li><li><NuxtLink to="/guvenlik-ve-gizlilik">Güvenlik ve Gizlilik Merkezi</NuxtLink></li><li><a href="https://www.spotify.com/tr/legal/privacy-policy/" target="_blank" rel="noopener">Gizlilik Politikası</a></li>
        <li><a href="https://www.spotify.com/tr/legal/cookies-policy/" target="_blank" rel="noopener">Tanımlama Bilgisi Ayarları</a></li><li><a href="https://www.spotify.com/tr/legal/privacy-policy/" target="_blank" rel="noopener">Reklamlar Hakkında</a></li><li><a href="https://www.spotify.com/tr/accessibility/" target="_blank" rel="noopener">Erişilebilirlik</a></li>
      </ul>
      <span>© 2026 Spotify AB</span>
    </div>
  </footer>
</template>

<style scoped>
/* ortak: ilk projedeki global sıfırlama ve logo */
.footer, .sfoot { line-height: normal; }
.footer ul, .sfoot ul, .footer h3, .sfoot h3 { margin: 0; padding: 0; }
.footer svg, .sfoot svg { display: inline; }
.logo { display: inline-flex; align-items: center; gap: 0.3em; color: #fff; font-weight: 800; letter-spacing: -0.04em; }
.dot { width: 1.2em; height: 1.2em; border-radius: 50%; display: inline-block; }

/* ---------- Ana site altbilgisi ---------- */
.footer .container { max-width: 1140px; margin: 0 auto; padding: 0; }
.footer { background: #000; color: #fff; padding: 82px 0 26px; font-family: 'Helvetica Neue', Arial, sans-serif; }
.footer .grid {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) repeat(4, minmax(0, 1fr)) auto;
  padding-left: 30px;
  align-items: start;
}
.footer .logo-col { padding-top: 0; }
.footer h3 { color: #b3b3b3; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 700; line-height: 15px; margin-bottom: 17px; }
.footer ul { list-style: none; }
.footer li { margin-bottom: 16px; line-height: 24px; white-space: nowrap; }
.footer li a { color: #fff; font-weight: 600; font-size: 16.5px; }
.footer li a:hover { text-decoration: underline; }

.footer .social { display: flex; gap: 24px; margin-left: 20px; }
.footer .social a {
  width: 54px; height: 54px; border-radius: 50%; background: #222;
  display: grid; place-items: center; transition: background .15s;
}
.footer .social a:hover { background: #333; }
.footer .glyph { font-size: 22px; font-weight: 700; color: #fff; }
.footer .fb { font-size: 28px; font-weight: 800; }

.footer .region { display: flex; justify-content: flex-end; align-items: center; gap: 7px; margin-top: 28px; padding-right: 12px; color: #b3b3b3; font-size: 14px; }

@media (max-width: 900px) {
  .footer .grid { grid-template-columns: 1fr 1fr; row-gap: 32px; padding: 0 24px; }
  .footer .logo-col, .footer .social { grid-column: 1 / -1; margin-left: 0; }
}
/* alt satır */
.footer .bottom { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; margin-top: 40px; padding: 0 0 8px; }
.footer .legal { list-style: none; display: flex; flex-wrap: wrap; gap: 6px 24px; padding: 0; margin: 0; }
.footer .legal a { color: #b3b3b3; font-size: 13px; }
.footer .legal a:hover { color: #fff; }
.footer .right { display: flex; flex-direction: column; align-items: flex-end; gap: 18px; color: #b3b3b3; font-size: 13px; white-space: nowrap; }
.footer .right .region { display: flex; align-items: center; gap: 6px; margin: 0; padding: 0; }
@media (max-width: 600px) { .footer .bottom { flex-direction: column; align-items: flex-start; } .footer .right { align-items: flex-start; } }

/* ---------- Destek altbilgisi ---------- */
.sfoot { background: #000; color: #fff; padding: clamp(36px, 5vw, 56px) clamp(16px, 3.4vw, 50px) clamp(28px, 4vw, 48px); font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif; }
.sfoot .fgrid { display: grid; grid-template-columns: minmax(0, 1.2fr) repeat(4, minmax(0, 1fr)) auto; gap: clamp(8px, 2vw, 24px); align-items: start; }
.sfoot .fgrid h3 { color: #a7a7a7; font-size: 12px; font-weight: 700; margin: 0 0 22px; }
.sfoot .fgrid > div > a { display: block; color: #fff; font-size: clamp(12px, 1.1vw, 16px); margin-bottom: 26px; }
.sfoot .fgrid > div > a:hover { text-decoration: underline; }
.sfoot .social { display: flex; gap: 14px; }
.sfoot .fgrid .social a { width: 52px; height: 52px; border-radius: 50%; border: 1px solid #727272; display: grid; place-items: center; margin: 0; transition: border-color .15s; }
.sfoot .fgrid .social a:hover { border-color: #fff; text-decoration: none; }
.sfoot .legal { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-top: 30px; color: #a7a7a7; font-size: 13px; }
.sfoot .legal ul { list-style: none; display: flex; flex-wrap: wrap; gap: 6px 22px; padding: 0; margin: 0; }
.sfoot .legal a { color: #a7a7a7; }
.sfoot .legal a:hover { color: #fff; }
@media (max-width: 860px) { .sfoot .fgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .sfoot .social { grid-column: 1 / -1; } .sfoot .legal { flex-direction: column; align-items: flex-start; } }
</style>
