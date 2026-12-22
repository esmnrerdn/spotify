# Spotify Mağaza — Kısa proje raporu

Web Programlama dönem projesi · Esmanur Erden · 230101047 · 22 Aralık 2026

## Proje özeti

Bu projede Spotify’ın ön yüzünü Nuxt 3, Vue 3, TypeScript (strict), Pinia, Express ve Firebase ile yeniden oluşturdum; kodun büyük kısmını yapay zekâyla yazdım (3. bölüm). Ders hocası 21 Aralık’ta Spotify ile devam edilmesini onayladı ve e-ticaret gereksinimleri için yapay ürünler eklenmesini istedi.

Bu yüzden Spotify sayfalarının (Premium planları, Destek, Web Player, giriş ve kayıt) yanına üst menüden açılan bir **Mağaza** bölümü ekledim: 108 kurgusal ürün, 11 kategori, sepet, üç adımlı ödeme ve sipariş geçmişi. Proje 42 sayfa, 6 layout, 22 atom / 37 molecule / 46 organism, 7 Pinia store ve 22 Express ucundan oluşuyor.

## Karşılaşılan zorluklar

- **Hedef sitenin e-ticaret sitesi olmaması.** Spotify’da 100 ürünlük katalog, sepet ve ödeme yok. Hocaya danıştım; “yapay ürün ekle” yanıtı üzerine Mağaza’yı ayrı bir bölüm olarak tuttum ve Spotify sayfalarına gerçekte olmayan bir şey eklemedim. Premium planlarını mağazaya bağladım: Bireysel sayfasındaki plan kartları planı sepete ekliyor.
- **Benzerlik ile telif kuralı arasındaki çelişki.** Gereksinim belgesi görsellerin ve metinlerin kopyalanmamasını istiyordu, hoca ise benzerliğe bakacağını söyledi. Hoca görseller için izin verdi; metinleri de birebir aynı tutmaya ben karar verdim ve bunu README ile AI-LOG’a yazdım.
- **Eski Vue projesini Nuxt’a birebir taşımak.** İlk taşımada sayfalar orijinale benziyordu ama yazı boyutları ve boşluklar farklıydı. Nedeni Nuxt projesinin genel CSS kurallarıydı (`line-height: 1.5`, `svg { display: block }`, `.container`). Bu farkı yalnızca aktarılan sayfalarda kapatan bir `.legacy` sınıfı eklendi, sonra iki site ekran görüntüleriyle piksel piksel karşılaştırıldı.
- **SSR ve hidrasyon uyuşmazlıkları.** Oturum bilgisi sunucuda bilinmediği için sunucu ve tarayıcının ilk çizimi farklı çıkıyordu; oturum kontrolü hidrasyondan sonra (`onNuxtReady`) başlatıldı. Bireysel sayfasındaki bir SVG’de `Math.sin` sonucu iki tarafta son basamakta farklıydı; değerler yuvarlanarak çözüldü.
- **Temiz kurulum şartı.** Proje `npm install` sonrası anahtarsız da çalışmalıydı. Firebase ayarı yoksa verileri tarayıcıda tutan bir demo modu yazıldı; Firebase anahtarlarını yapay zekâya hiç vermedim.

## Yapay zekânın katkısı

Kodun büyük bölümünü Anthropic’in Claude modeliyle yazdım; kullanımın tamamı AI-LOG.md’de 21 kayıt olarak duruyor.

- Mimariyi kurdu: klasör yapısı, tipler, Atomic Design katmanları ve bu kuralları denetleyen `check:layers` betiği.
- Express API’yi (22 uç), örnek veri üreticisini ve Firebase / demo veri katmanını yazdı.
- Eski projedeki 181 destek makalesini JSON’a aktardı, Duo, Aile, Öğrenci, Ücretsiz ve İndir sayfalarını Nuxt bileşenlerine çevirdi.
- Playwright ile 200’den fazla sayfanın metnini, bağlantılarını ve ekran görüntüsünü eski projeyle karşılaştırdı; taşma ve konsol hatası taradı.
- README, AGENTS.md ve bu raporun taslağını hazırladı.

Benim rolüm hedefleri ve kararları belirlemek, siteyi tarayıcıda gezip farkları bildirmek ve hocayla iletişimi yürütmekti.

## Yapay zekânın yetersiz kaldığı noktalar

- **İsteği yanlış yorumladığı oldu.** İlk sürümde gereksinim belgesine uymak için metinleri yeniden yazdı ve ana sayfaya Spotify’da olmayan plan kartlarıyla bir mağaza rafı ekledi. Bunları ben fark edip düzeltilmesini istedim.
- **Güncel bilgiyi kendiliğinden bilmedi.** Plan fiyatları eskiydi (₺99,99 gibi). Gerçek siteyle karşılaştırılınca Ekim 2026 fiyatlarına (₺115, ₺159, ₺199, ₺60) güncellendi.
- **Görsel farkları tek başına görmedi.** Metin karşılaştırması temiz çıktığı hâlde sayfalar farklı görünüyordu; fark ancak ekran görüntüsü karşılaştırmasıyla ortaya çıktı.
- **Elle denenmeyen hatalar kaldı.** Teslim öncesi denetimde üç hata daha bulundu: adres penceresinde boş alandan çıkınca ilk “Kaydet” tıklaması boşa gidiyordu, girişten sonra Web Çalar hâlâ “Oturum aç” gösteriyordu ve Firestore’a ulaşılamadığında kayıt ekranı sonsuza kadar bekliyordu.
- **Kendi hataları oldu.** Veri dönüştürürken yazdığı bir düzenli ifade JSON’u bozabiliyordu, bir `sed` komutu fazladan bir satır sildi. İkisi de tip denetimi ve testlerde yakalandı.
- **Erişimi sınırlıydı.** VS Code’a yazamadığı için sunucuları ben yeniden başlattım. Firebase’i gerçek anahtarlarla deneyemedi; Firebase projesini ben kurdum, anahtarları kendi `.env` dosyama yazdım ve kayıt, adres, sepet ve siparişin Firestore’a yazıldığını gerçek modda denedim.

## Sonuç

Proje temiz bir `npm install` sonrası anahtarsız çalışıyor; tip denetimi, `build` ve `generate` hatasız tamamlanıyor. Mağaza dışındaki sayfaların metinleri ve görünümü orijinal siteyle aynı.

Bu projeden, yapay zekâyı etkili kullanarak bir projenin büyük kısmını çok kısa sürede yapabileceğimi öğrendim. Ajanın işini kontrol etmek benim görevimdi: kopyaladığım siteyle farklı olan yerleri ve gereksinimleri karşılamayan noktaları ekran görüntüleriyle gösterip düzelttirdim. Bir dahaki sefere istemlerimi daha sade tutar ve yapay zekâyı yine bir ajan gibi kullanırdım.
