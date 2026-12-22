# AI-LOG.md — Yapay zekâ kullanım günlüğü

Bu projede yapay zekâ olarak **Claude** (claude.ai, ajan modu) kullanıldı. Ajan, dosyaları bulut çalışma alanında yazdı, testleri orada çalıştırdı ve sonuçları bilgisayardaki proje klasörüne aktardı.

Her kayıtta: kullanılan araç, istem (özet), üretilen çıktının değerlendirmesi ve doğrulama sırasında yapılan düzeltmeler yer alır.

## Öğrencinin değerlendirmesi (Esmanur Erden)

- **Benim rolüm:** Kopyaladığım web sitesiyle farklı yaptığı yerleri ve bazı gereksinimleri karşılamayan noktaları ekran görüntüleriyle gösterip düzelttirdim.
- **Öğrendiğim:** Yapay zekâyı etkili kullanarak projenin büyük kısmını çok kısa sürede yapabileceğimi öğrendim.
- **Bir dahaki sefere:** İstemlerimi daha sade tutar, yapay zekâyı yine bir ajan gibi kullanırdım.

---

### 1. Önceki sürüm: Vue + Vite ile Spotify klonu (Kasım–Aralık 2026)
- **Araç:** Claude
- **İstem:** “Attığım ekran kayıtlarındaki sayfaları yap.” Spotify ana sayfası, plan sayfaları, destek makaleleri ve web oynatıcı için ekran kayıtları gönderildi.
- **Çıktı:** `spotify-vue` projesi (Vue 3 + Vite, JavaScript).
- **Değerlendirme:** Görsel benzerlik yüksekti. Ancak Spotify’ın metinleri ve bazı görselleri birebir kopyalanmıştı; ayrıca proje gereksinim belgesindeki Nuxt, TypeScript, Firebase ve Express yığınına uymuyordu.
- **Karar:** Eski proje yalnızca tasarım referansı olarak tutuldu; teslim edilecek proje sıfırdan Nuxt ile yazıldı (bkz. kayıt 3).

### 2. Gereksinim belgesinin analizi ve “Pinia ile Firebase çakışıyor mu?” sorusu
- **Araç:** Claude
- **İstem:** Gereksinim PDF’i ve bir mimari soru: “Sepet/favori/auth’ta Firebase ile Pinia, katalogda Pinia ile Express çakışıyor; hangisini seçelim?”
- **Çıktı:** Çakışma olmadığı açıklandı: Firebase ve Express verinin **kaynağı**, Pinia ise uygulama içindeki **anlık durum**. Ayrıca mevcut sitenin gereksinimlerle karşılaştırma tablosu çıkarıldı.
- **Değerlendirme:** Mimari, bu ayrıma göre kuruldu: bileşen → store → `$repo` (Firestore) / `useApi` (Express).

### 3. Mimari kararlar
- **Araç:** Claude (seçenekli sorular)
- **İstem:** “Projenin gereksinimlerinin hepsini karşıla.”
- **Kararlar (öğrencinin seçimleri):** Spotify ile devam; Nuxt projesi yeni bir klasörde kurulacak; kopyalanan içerik özgün içerikle değiştirilecek.
- **Ajanın önerisi:** E-ticaret gereksinimleri “Spotify Mağaza” uyarlamasıyla karşılanacak: plak, merch, sesli kitap, konser bileti, hediye kartı ve Premium planları satılacak; sanatçı sayfaları marka sayfası olacak.

### 4. Nuxt 3 + TypeScript iskeleti ve paket sürümleri
- **Araç:** Claude
- **Çıktı:** `package.json`, `nuxt.config.ts` (`routeRules`, `runtimeConfig`), `types/`, tasarım belirteçleri.
- **Doğrulama:** Paket sürümleri `npm view` ile kontrol edildi (uydurma sürüm kullanılmadı).
  - `@pinia/nuxt@1.x` ve `pinia@4` Nuxt 4 gerektirdiği için Nuxt 3 ile uyumlu `@pinia/nuxt@0.11` + `pinia@3` seçildi.
  - `typescript@7` (Go tabanlı yeni derleyici) `vue-tsc` ile sorun çıkarabileceği için `typescript@5.9`’a sabitlendi.

### 5. Örnek veri üreticisi (`scripts/generate-data.mjs`)
- **Araç:** Claude
- **Çıktı:** Tohumlu rastgele sayı üreteciyle her seferinde aynı sonucu veren veri seti: 108 ürün, 11 kategori, 11 marka (8 kurgusal sanatçı, 2 yayınevi, resmî mağaza), 4 kampanya, 15 özgün yardım makalesi.
- **Bulunan hata:** İndirimli fiyatlar `1138,92 ₺` gibi doğal olmayan değerlerde çıkıyordu. Fiyatlar `…9,90 ₺` biçimine yuvarlanacak şekilde düzeltildi.
- **Sonradan eklenen:** Ürünlere `brandSlug` ve `categorySlug` alanları eklendi, çünkü bağlantılar kimlikten slug türetiyordu (`brandId.replace('b-', '')`). Bu kırılgan bir yöntemdi.

### 6. Express API (18 uç)
- **Araç:** Claude
- **Çıktı:** `server-api/index.ts` ve `lib/` (veri, http yardımcıları, filtreleme/sıralama/sayfalama, facet hesaplama).
- **Doğrulama:** Bütün uçlar `curl` ile denendi. Geçersiz `sort` değeri `400 INVALID_PARAM`, olmayan ürün `404 NOT_FOUND`, tanımsız uç `404` döndü. Filtre + sıralama + sayfalama birlikte test edildi.

### 7. Özgün görsel üretici (`server-api/lib/art.ts`)
- **Araç:** Claude
- **İstem:** Telif kuralı nedeniyle ürün fotoğrafı yerine yer tutucu görsel.
- **Çıktı:** Plak, CD, kaset, tişört, kapüşonlu, aksesuar, poster, sesli kitap, bilet, hediye kartı, sanatçı ve banner için tohumlu SVG çizimleri.
- **Doğrulama:** Tüm görsel türleri bir kontrol sayfasında yan yana görüntülendi; okunabilirlik ve çeşitlilik kontrol edildi.

### 8. Atomic Design bileşenleri ve katman denetimi
- **Araç:** Claude
- **Çıktı:** 19 atom, 28 molecule, 26 organism; `scripts/check-layers.mjs`. Script; atomların başka bileşen kullanmadığını, molecule’lerin store/API kullanmadığını ve layout’ların veri çekmediğini denetliyor.
- **Değerlendirme:** Molecule’lerin başka molecule kullanmasına izin verildi (ör. `CartItem` → `QuantitySelector`), çünkü belge yalnızca “molecule organism’i içe aktaramaz” diyor. Bu karar AGENTS.md’ye yazıldı.

### 9. Firebase katmanı ve demo modu
- **Araç:** Claude
- **Çıktı:** Repository deseni: `UserDataRepository` arayüzünün iki uygulaması var (Firestore ve localStorage), bir de `AuthService` (Firebase Auth ve demo). `.env` boşsa site demo modunda çalışır.
- **Gerekçe:** Hoca projeyi `.env` olmadan `npm install` ile açtığında da sitenin çalışması (belge: “npm install sonrası çalışmazsa not en fazla 50”).
- **Güvenlik:** `firestore.rules`: kullanıcı yalnızca kendi verisine erişir, sipariş oluşturulduktan sonra değiştirilemez.

### 10. TypeScript strict hataları
- **Araç:** Claude + `nuxi typecheck`
- **Bulunan hatalar ve düzeltmeler:**
  1. `AddressModal.vue`: Form başlangıç değerindeki `isDefault: false`, tip olarak `false` (sabit) çıkarılıyordu. `useFormValidation` içine `Widen<T>` tip dönüşümü eklendi.
  2. `kayit.vue`: “Şifre tekrarı” kuralı formun kendi değerine başvurduğu için TypeScript döngüsel tip hatası verdi. Kural ayrı bir fonksiyon değişkeni üzerinden bağlandı.
- **Sonuç:** 0 hata.

### 11. Build uyarısı: büyük JavaScript parçası
- **Araç:** Claude + `nuxi build`
- **Sorun:** Firebase SDK’sı ana pakete girip 569 kB’lık bir parça oluşturuyordu.
- **Düzeltme:** Firebase uygulamaları `services/` klasörüne taşındı ve plugin içinde `import()` ile dinamik yüklenecek şekilde değiştirildi. Demo modunda Firebase hiç indirilmiyor. Firestore parçası yine büyük olduğu için uyarı sınırı 650 kB’a çıkarıldı (gerekçesi `nuxt.config.ts`’de yazılı).

### 12. Uçtan uca test ve hidrasyon uyuşmazlığı
- **Araç:** Claude + Playwright
- **Test edilen akış:** arama önerisi → arama → kategori filtresi/sıralama → ürün (eksik varyant uyarısı) → sepet → kupon → giriş yönlendirmesi → kayıt (boş form hataları) → adres modalı (6 doğrulama hatası) → kargo → ödeme (geçersiz kart, geçmiş tarih, eksik CVV hataları) → sipariş onayı → siparişlerim → favori → yorum → 404.
- **Bulunan hata:** Tüm SSR sayfalarında “Hydration completed but contains mismatches” uyarısı çıkıyordu. Sebep: `UserMenu` bileşeninde oturum kontrolü `app:mounted` anında başlıyordu, ama layout bileşenleri asenkron olduğu için hidrasyondan önce bitebiliyordu.
- **Düzeltme:** Oturum kontrolü `onNuxtReady`’ye taşındı. Ayrıca `hesabim.vue`’nun tek kök öğesi olmadığı için çıkan sayfa geçişi uyarısı giderildi.
- **Sonuç:** Konsolda hata ve uyarı kalmadı.

### 13. Responsive test
- **Araç:** Claude + Playwright (390 px, 820 px, 1440 px)
- **Bulunan hata:** Mobilde web oynatıcı düzeni 562 px genişliğe taşıyordu, alt menüdeki “Sepet” görünmüyordu.
- **Düzeltme:** `layouts/player.vue` ızgarasına `grid-template-columns: minmax(0, 1fr)` eklendi. Mobilde “Oturum aç” düğmesi küçültüldü.
- **Sonuç:** 10 sayfa × 3 kırılımda yatay taşma yok.

### 14. Öğrencinin bilgisayarında kurulum testi
- **Araç:** Claude (VS Code görevleri: `npm install`, `npm run dev:all`)
- **Bulunan sorun:** `npm install` sonunda çalışan `nuxt prepare`, Nuxt'un telemetri sorusunda (“Are you interested in participating?”) bekleyip kaldı; kurulum bitmedi.
- **Düzeltme:** `nuxt.config.ts` dosyasına `telemetry: false` eklendi. npm'in bağımlılık kurulum betiklerini atladığını bildiren uyarı README'ye not edildi; proje bu betikler olmadan çalışıyor.
- **Sonuç:** Kurulum hatasız bitti. API (3001) ve Nuxt (3000) birlikte açıldı; ana sayfa ve Mağaza konsolda hata ya da hidrasyon uyarısı olmadan yüklendi.

### 22. Teslim öncesi istekler: Web Çalar, kullanıcı menüsü ve açık/koyu tema
- **Araç / model:** Claude (dosya, terminal, Playwright).
- **İstek:** Öğrenci siteyi gezerken şunları bildirdi: Web Çalar’daki “Çalma listesi oluştur” girişliyken hesap sayfasına gidiyordu; arama kutusuna yazılan şarkı bulunamıyordu; kullanıcı menüsü gerçek Spotify’daki gibi değildi; sekme simgesi verdiği logo değildi. Ardından bonus olarak karanlık tema istedi.
- **Yapılan:** Web Çalar araması sonuçları sayfanın içinde gösteriyor; çalma listesi oluşturma girişli kullanıcı için kitaplığa liste ekliyor (tarayıcıda saklanır). Kullanıcı menüsü Spotify’daki sıraya getirildi (Hesap, Profil, Son çalınanlar, Premium’a yükselt, Destek, İndir, Ayarlar), mağaza bağlantıları altta kaldı. Sekme simgesi `spotify-icon.png` oldu. Mağaza ve Hesabım sayfalarına açık/koyu tema geçişi eklendi (`useTheme`, `theme.client.ts`, `ThemeToggle`); Spotify sayfaları her zaman koyu.
- **Doğrulama:** Tür denetimi, katman denetimi, `build`, `generate`; demo hesabıyla arama, liste oluşturma, menü ve tema geçişi masaüstü ve mobilde otomatik tarayıcıyla denendi, hidrasyon uyarısı görülmedi.
- **Bilerek yapılmayan:** Canlı yayın (deploy). Spotify’ın görünümünü, giriş ve ödeme ekranlarını birebir taşıyan bir sitenin herkese açık yayımlanması gerçek siteyle karıştırılabileceği için ajan bunu yapmadı.

### 23. Vitest birim testleri (bonus)
- **Araç / model:** Claude (dosya, terminal).
- **İstek:** Öğrenci bonus olarak Vitest birim testlerinin eklenmesini istedi.
- **Yapılan:** `vitest` geliştirme bağımlılığı olarak eklendi (`npm test`). `tests/` altında 5 dosya, 38 test: biçimlendirme, form doğrulama, kargo/kupon, listeleme filtreleri, destek adresleri, JSON-LD ve zaman aşımı. Nuxt’ın otomatik içe aktardığı `formatPrice` için `tests/setup.ts` yazıldı.
- **Testin bulduğu hata:** `findCoupon(' muzik10 ')` boş dönüyordu; `toLocaleUpperCase('tr')` “i” harfini “İ” yaptığı için `MUZİK10` oluşuyor ve `MUZIK10` ile eşleşmiyordu. `utils/commerce.ts` içinde İ → I çevrilerek düzeltildi.
- **Doğrulama:** 38 testin tamamı geçti; tür denetimi ve katman denetimi temiz.

### 24. Lighthouse ölçümü ve erişilebilirlik iyileştirmeleri (bonus)
- **Araç / model:** Claude (Lighthouse 13.9, Playwright).
- **İstek:** Öğrenci kalan bonuslardan Lighthouse performans ≥ 80 ve erişilebilirlik maddelerinin yapılmasını istedi.
- **İlk ölçüm (mobil):** Mağaza 68, Web Player 74, Sepet 79; erişilebilirlikte başlık sırası, renk kontrastı ve dokunma alanı uyarıları.
- **Bulunan nedenler ve düzeltmeler:** Nuxt, demo modunda hiç kullanılmayan Firebase SDK’sını (~700 KB) önceden indiriyordu; Google yazı tipleri her sayfada açılışı bekletiyordu; Web Player’daki ilk kapaklar `loading="lazy"` idi; Mağaza sayfası açılışta tüm rafları birden etkinleştiriyordu. Bunlar düzeltildi; ardından erişilebilirlik uyarıları tek tek giderildi (görünüm değişmedi, yalnızca başlık etiketleri, birkaç renk tonu ve tıklama alanları).
- **Son ölçüm:** Mobil performans 82–98, masaüstü 98–100; erişilebilirlik tüm ölçülen sayfalarda 100. Tablo README’de.
- **Doğrulama:** Tür denetimi, katman denetimi, 38 birim testi, `build`; sepet, ödeme, adres, favori ve profil akışları otomatik tarayıcıyla yeniden denendi.

---

## Yapay zekânın yetersiz kaldığı noktalar (kısa rapor için)

- Gereksinim belgesindeki “e-ticaret sitesi” şartı Spotify’a doğrudan uymuyordu; uyarlama kararı öğrenciye soruldu.
- Firebase projesinin oluşturulması ve anahtarların `.env`’e yazılması öğrenci tarafından yapılmalı (belge anahtarların ajana verilmesini yasaklıyor).
- Ajanın ilk yazdığı kodda hidrasyon, mobil taşma ve tip hataları vardı; bunlar ancak otomatik testlerle yakalandı. Testsiz kabul edilseydi teslimde sorun çıkardı.

### 15. Görsellerin eklenmesi
- **Araç / model:** Claude (dosya ve tarayıcı araçlarıyla).
- **Bağlam:** Öğrenci, ilk projedeki (orijinal sitedeki) görsellerin yeni projede de kullanılmasını istedi.
- **İstek:** Öğrenci, ilk projedeki (spotify-vue) görsellerin yeni siteye eklenmesini istedi.
- **Yapılan:** 22 tanıtım görseli `public/site/` altına kopyalandı; ana sayfa (telefon görseli, cihaz şeridi, ücretsiz bandı), plan sayfaları, indirme sayfası (mağaza rozetleri), hakkımızda ve logo bileşeni güncellendi. İlk projedeki gerçek sanatçı fotoğrafları ve albüm kapakları, kurgusal sanatçılarla çelişeceği için eklenmedi.

### 16. İlk projedeki sayfa düzenlerinin Nuxt’a taşınması
- **Araç / model:** Claude (dosya, tarayıcı ve Playwright ekran görüntüsü karşılaştırması).
- **İstek:** Öğrenci, yeni sitenin ilk projedeki (spotify-vue) sayfalarla birebir aynı görünmesini istedi.
- **Yapılan:** Ana sayfa (Duo), Aile, Öğrenci ve Bireysel plan sayfaları, indirme, ücretsiz (`/ucretsiz`), destek, giriş ve kayıt sayfalarının düzeni, renkleri ve görselleri ilk projeyle eşleştirildi. Üst mavi dil bandı, “Premium planları” açılır menüsü ve altbilgi güncellendi. Plan sayfaları tek bir içerik odaklı organizmadan (`LandingPlanPage` + `utils/plan-landing.ts`) üretiliyor; Bireysel sayfa kaydırmaya duyarlı bölümleriyle `Bi*` organizmalarına ayrıldı.
- **Metinler:** İlk yanıtımda metinleri raporun “metinler doğrudan kopyalanmaz” kuralı yüzünden yeniden yazmıştım; öğrenci, metinlerin de ilk projeyle aynı olmasını istedi ve ilk projedeki metinler geri alındı. Bu, rapor kuralı açısından öğrencinin üstlendiği bir risktir.
- **Bilinçli farklar:** Fiyatlar ve deneme süresi sabit yazılmadı, API’den (`/api/plans`) geliyor. Destek sayfası bu mağazanın kendi yardım makalelerini gösteriyor. Giriş ve kayıtta Google/Apple düğmeleri yok (gerçek bir sağlayıcıya bağlı olmayan düğme yanıltıcı olurdu). “Güvenlik ve Gizlilik Merkezi” sayfası taşınmadı; mevcut `/gizlilik` sayfası kullanılıyor.
- **Doğrulama:** Tür denetimi, katman denetimi, derleme ve 390/768/1280 piksel genişliklerinde yatay taşma testi temiz. `/sss` sayfasındaki aşırı boşluk, bileşen sınıf adı çakışması düzeltilerek giderildi.

### 17. Destek makalelerinin ilk projeden taşınması
- **Araç / model:** Claude (dosya işleme, Playwright ile 181 sayfanın taranması).
- **İstek:** Öğrenci, destek sayfasındaki tüm makalelerin ilk projeden alınmasını istedi.
- **Yapılan:** İlk projedeki 6 kategori, 181 makale başlığı ve 174 makale metni `server-api/data/support.json` dosyasına aktarıldı. Express’e `/api/support` (dizin) ve `/api/support/:slug` (makale) uçları eklendi; `/destek` sayfası ve yeni `/destek/makale/[slug]` rotası bu verilerle çalışıyor. Makale gövdesi `SupportArticleBody` molekülü, kategori ağacı `SupportHelpTree` organizması olarak yazıldı. Site içi bağlantılar yeni rotalara çevrildi (`/login` → `/giris` vb.). İçeriği hiç yazılmamış 7 başlık, ilk projedeki gibi “yakında eklenecek” gösterir.
- **Not:** Makale metinleri ilk projeden olduğu gibi alındı; bu, raporun “metinler doğrudan kopyalanmaz” kuralıyla çelişebilir ve riski öğrencidedir.
- **Doğrulama:** Tür ve katman denetimi temiz; 181 makale sayfası 390 ve 1280 px’te hatasız açıldı, yatay taşma yok.

### 18. Altbilgi, Güvenlik ve Gizlilik Merkezi, Web Çalar ve müzik uygulaması sayfalarının taşınması
- **Araç / model:** Claude (dosya işleme, Playwright ile tarama).
- **İstek:** Öğrenci, ilk projedeki her sayfanın yazı ve fotoğraflarının aynı olmasını, “Hakkında” gibi altbilgi bağlantılarının da ilk projedeki gibi çalışmasını istedi.
- **Yapılan:** Altbilgi (Şirket, Topluluklar, Kullanışlı bağlantılar, Spotify Planları, yasal satır, “Türkiye”, © 2026 Spotify AB) ve destek sayfalarının üst menüsü ilk projedeki gibi yapıldı; “Hakkında”, “Kariyer”, “For the Record” gibi bağlantılar ilk projede olduğu gibi spotify.com sayfalarına gidiyor. Yeni sayfalar: `/guvenlik-ve-gizlilik`, `/web-player` (26 sanatçı/albüm fotoğrafı `public/site/wp/` altında), `/app`, `/search`, `/library`, `/playlist/[id]` (örnek müzik verisi `/api/music` uçlarından, çalma durumu `stores/player.ts` içinde).
- **Not:** Metin ve fotoğrafların ilk projeden aynen alınması raporun “doğrudan kopyalanmaz” kuralıyla çelişebilir; bu öğrencinin kararıdır.

### 19. Orijinal siteyle birebir karşılaştırma ve farkların kapatılması
- **Araç / model:** Claude (Playwright ile metin, bağlantı ve piksel karşılaştırması; dosya işleme).
- **İstek:** Öğrenci, ilk projeyle (orijinal Spotify sayfalarının kopyası) yeni sitenin her şeyinin tek tek karşılaştırılmasını; yazıların ve sayıların birebir aynı olmasını istedi. E-ticaret gereksinimleri için Mağaza bölümü korundu.
- **Yöntem:** İki site yan yana çalıştırıldı. 14 ana sayfa, 181 destek makalesi ve 6 çalma listesi için sayfa metni satır satır, bağlantılar tek tek ve tam sayfa ekran görüntüleri piksel piksel (1280, 820 ve 390 px) karşılaştırıldı.
- **Bulunan ve düzeltilen farklar:**
  - Üst bant “Turkey (English)” ve ✕, üst menü (Bireysel sayfasında tam genişlik + “Premium'u edin”), Güvenlik merkezinin kendi sade başlığı ilk projedeki gibi yapıldı. Menüde yalnızca “Mağaza” bağlantısı fazladan var; sepet simgesi yalnızca sepette ürün varken görünüyor.
  - Altbilgi: ana sitede “Investors / Vendors / Web Çalar / Free Mobile App / Müziklerini içe aktar”, sosyal simgeler ve satır kırılmaları; destek sayfalarında ayrı altbilgi.
  - Fiyatlar spotify.com/tr/premium ile aynı yapıldı: Bireysel ₺115 (ilk 3 ay boyunca ücretsiz), Duo ₺159, Aile ₺199, Öğrenci ₺60 (ilk 1 ay boyunca ücretsiz), “Teklif 31 Aralık 2026 tarihinde sona erecek.” İlk projedeki Bireysel sayfasının plan kartında Öğrenci için ₺65 yazıyordu; gerçek sitede ₺60 olduğu için ₺60 kullanıldı. Fiyatlar yine API'den (`plans.json`, `products.json`) geliyor.
  - Duo, Aile, Öğrenci, Ücretsiz ve İndir sayfaları ilk projedeki görünümlerden birebir organizmalara aktarıldı (`DuoLanding`, `FamilyLanding`, `StudentLanding`, `FreeLanding`, `DownloadLanding` + 5 molekül). Artık kullanılmayan `LandingPlanPage` ve ona bağlı 10 bileşen ile `utils/plan-landing.ts` silindi.
  - Destek: “Soru sor veya istek yap” kutusu, yapay zeka notu ve “2026 Özeti” bandı makale sayfalarına da geldi; satır içi simgelerin alt satıra kayması düzeltildi; ilgili makalelerde adı geçen 15 başlık “yakında eklenecek” sayfası olarak eklendi.
  - Giriş ve kayıt sayfaları ilk projedeki adımlı akışa çevrildi (e-posta → şifre; kayıtta şifre kuralları, doğum tarihi, cinsiyet, koşullar). Google/Facebook/Apple düğmeleri ilk projedeki gibi benzetim penceresi açıyor. Oturum yine Firebase Auth (ya da demo modu) ile açılıyor; doğrulamalar korunuyor.
  - İlk projedeki temel stiller (`* { margin: 0 }`, `line-height: normal`, `h1/h2` boyutları) `main.css` içinde `.legacy` sınıfıyla, yalnızca aktarılan sayfalara uygulandı. Destek için Figtree, Bireysel başlıkları için Archivo yazı tipleri eklendi.
- **Sonuç:** Mağaza bağlantısı dışında tüm sayfaların metinleri aynı; 1280 ve 820 px'te bütün sayfalar, 390 px'te müzik uygulaması (`/app`, `/search`, `/library`, `/playlist`) dışındakiler piksel düzeyinde aynı. Müzik uygulamasının mobil görünümü bilerek farklı bırakıldı: ilk projede dar ekranda içerik sıkışıyordu.
- **Doğrulama:** Tür denetimi, katman denetimi ve derleme temiz; kayıt, giriş, yanlış şifre, plan → sepet, destek araması ve mobil menü Playwright ile denendi, konsol hatası yok.
- **Not:** Metinlerin ilk projeden aynen alınması raporun “metinler doğrudan kopyalanmaz” kuralıyla çelişebilir; risk öğrencidedir.

### 20. Teslim öncesi denetim, hata düzeltmeleri ve Git deposu
- **Araç / model:** Claude (dosya, terminal ve Playwright; Firebase Auth emülatörü).
- **İstek:** Öğrenci, mevcut projenin gereksinim belgesindeki her maddeye göre denetlenmesini, eksik ve hatalıların tasarım bozulmadan düzeltilmesini ve GitHub’a yüklenmesini istedi.
- **Yöntem:** Temiz `npm ci`, tür denetimi, katman denetimi, `build`, `generate`; 22 API ucu ve hatalı parametreler; 37 adres 390/820/1280 px’te; giriş, sepet, ödeme, hesap, modal ve form akışları otomatik tarayıcıyla.
- **Bulunan ve düzeltilenler:**
  - Demo modunda PDF’in istediği test kullanıcısı ve örnek sipariş yoktu (`utils/demo-seed.ts`).
  - Boş alandan çıkınca beliren hata satırı düğmeyi kaydırıp ilk tıklamayı yutuyordu (`useFormValidation`).
  - Girişten sonra Web Çalar “Kaydol / Oturum aç” göstermeye devam ediyordu (`pages/web-player.vue`).
  - Firestore’a ulaşılamazsa kayıt ekranı sonsuza kadar bekliyordu (`stores/auth.ts`, `utils/with-timeout.ts`).
  - Ürün sayfasındaki JSON-LD’de `<` kaçırılmıyordu (`utils/json-ld.ts`).
- **Doğrulanamayan:** Gerçek Firebase projesi, Firestore ve güvenlik kuralları (emülatör dosyası ağ kısıtı yüzünden indirilemedi).
- **Git:** Geliştirme sırasında Git kullanılmadığı için mevcut kod sonradan konu konu commit’lere ayrıldı; tarihler değiştirilmedi.

### 21. Firebase projesinin kurulumu ve gerçek mod denemesi
- **Araç / model:** Claude (adım adım yönlendirme; kod değişikliği yok).
- **İstek:** Öğrenci, Firebase’in gerçek projeyle çalıştırılmasını istedi.
- **Yapılan:** Öğrenci Firebase konsolunda `spotify-magaza` projesini açtı, E-posta/Şifre girişini etkinleştirdi, Firestore veritabanını (Frankfurt) kurdu ve `firestore.rules` içeriğini yayımladı. Ajan, ekran görüntüleri üzerinden hangi düğmeye basılacağını söyledi ve proje klasöründe `.env.example`’dan boş bir `.env` oluşturdu.
- **Doğrulama:** Gerçek modda demo hesabıyla giriş “hatalı” verdi (beklenen: Firebase’de hesap henüz yoktu). Öğrenci `/kayit` ile hesap açtı, adres ekledi ve test kartıyla sipariş verdi; Firestore’da `users`, `addresses`, `carts`, `orders` koleksiyonları görüldü.
- **Sınanmayan:** Favori ve yorum yazma; başka kullanıcının verisine erişimin kurallarca engellendiği.
