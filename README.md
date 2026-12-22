# Spotify Mağaza — E-ticaret Ön Yüz Klonu

Web Programlama dersi dönem projesi. **Nuxt 3 · Vue 3 · TypeScript (strict) · Pinia · Express · Firebase · Atomic Design**

> Bu proje bir öğrenci ödevidir ve yalnızca eğitim amaçlıdır; Spotify ile bağlantılı veya Spotify tarafından onaylı değildir. Spotify adı, logosu, görselleri ve metinleri sahiplerine aittir. Ticari olarak kullanılmaz. Ödeme adımları simülasyondur, hiçbir karttan ücret alınmaz.

## Hedef site ve seçim gerekçesi

Hedef site **Spotify**’dır (spotify.com, support.spotify.com ve web oynatıcı open.spotify.com).

**Neden Spotify:** Herkesin her gün kullandığı, tasarım dili güçlü ve tutarlı bir site. Tanıtım sayfaları (Premium planları, indirme, destek merkezi) SSR/SSG için, web oynatıcı ve hesap sayfaları CSR için doğal örnekler sunuyor. Premium planları gerçek sitede de satın alınabildiği için e-ticaret akışına bağlanabiliyor.

Spotify bir müzik platformu olduğu için 100 ürün / 10 kategori / sepet / ödeme gereksinimleri **“Spotify Mağaza”** adlı bir bölümle karşılanmıştır (üst menüdeki **Mağaza** bağlantısı; gerçek sitede bulunmayan tek bölüm budur). Spotify gerçekte de sanatçı merch’i, plak ve sesli kitap satışı yapar; bu proje o fikri tam bir mağazaya dönüştürür:

| E-ticaret kavramı | Projedeki karşılığı |
|---|---|
| Ürün kataloğu | Plak, CD, kaset, tişört, kapüşonlu, aksesuar, poster, sesli kitap, konser bileti, hediye kartı, Premium planları |
| Marka / mağaza sayfası | Sanatçı mağazası (`/magaza/sanatci/[slug]`) ve yayınevi sayfaları |
| Kampanya sayfası | Yılbaşı İndirimi, Plak Günleri, Sesli Kitap Haftası, Konser Sezonu |
| Görsel dil | Mağaza sayfaları web oynatıcı düzeninde, hesap/ödeme sayfaları Spotify’ın hesap ve satın alma sayfalarına benzer |

**Görseller, metinler ve telif:** Gereksinim raporu hedef sitenin görsellerinin ve metinlerinin doğrudan alınmasını yasaklıyordu; bu projede Spotify sayfalarının görsel ve metinleri orijinal siteyle aynı tutuldu (öğrencinin kararı).

- **Spotify sayfaları** (ana sayfa/Duo, Bireysel, Aile, Öğrenci, Ücretsiz, İndir, Güvenlik ve Gizlilik Merkezi, Destek ve 181 destek makalesi, Web Player, giriş/kayıt): Öğrencinin daha önce hazırladığı birebir Spotify kopyasından (spotify-vue) aktarıldı. Görseller (`public/site/`, Web Player’daki sanatçı/albüm fotoğrafları `public/site/wp/`) ve **metinler** orijinal siteyle aynıdır. Metin ve görsellerin aynen alınması öğrencinin kararıdır (bkz. AI-LOG 15–19).
- **Fiyatlar** spotify.com/tr/premium ile aynıdır (Bireysel ₺115, Duo ₺159, Aile ₺199, Öğrenci ₺60) ve sayfalara Express API’den (`/api/plans`) gelir.
- **Mağaza** (ürünler, sanatçılar, kampanyalar, ürün yorumları) tamamen kurgusaldır; ürün görselleri Express sunucusunda kodla üretilen özgün SVG’lerdir (`server-api/lib/art.ts`).

Site hiçbir yere yayımlanmaz.

## Kurulum ve çalıştırma

Gereksinim: **Node.js 20.19+ veya 22.12+**

```bash
npm install          # bağımlılıkları kurar (sonunda otomatik `nuxt prepare` çalışır)
npm run api          # 1. terminal: Express katalog API'si → http://localhost:3001
npm run dev          # 2. terminal: Nuxt → http://localhost:3000
```

Tek komutla ikisini birlikte başlatmak için: `npm run dev:all`

> **Not:** npm'in yeni sürümleri bazı bağımlılıkların kurulum betiklerini (esbuild, fsevents, protobufjs) onaysız çalıştırmaz ve `npm warn install-scripts` uyarısı gösterir. Proje bu betikler olmadan da çalışır; onay vermek gerekmez.

`.env` dosyası **zorunlu değildir**. Firebase ayarları yoksa site **demo modunda** çalışır: giriş, sepet, favori, adres, sipariş ve yorum verileri tarayıcının `localStorage`’ında tutulur. Böylece proje `npm install` sonrası anahtar olmadan da tam çalışır.

### Firebase kurulumu (gerçek mod)

1. [Firebase Console](https://console.firebase.google.com)’da yeni proje oluştur.
2. **Authentication › Sign-in method** bölümünden **E-posta/Şifre**’yi etkinleştir.
3. **Firestore Database** oluştur (bölge: `europe-west`), sonra **Kurallar** sekmesine `firestore.rules` dosyasının içeriğini yapıştırıp **Yayınla**.
4. **Proje ayarları › Uygulamaların › Web uygulaması ekle**; çıkan yapılandırma değerlerini `.env.example`’ı `.env` olarak kopyalayıp doldur.
5. `npm run dev`’i yeniden başlat. Hesabım menüsündeki “Demo modu” uyarısı kaybolur.

**Test kullanıcısı ve örnek sipariş:** Demo modunda (`.env` boşken) `test@ornek.com` / `deneme12345!` hesabı ve bir örnek siparişi hazır gelir; `/giris` sayfasından bu hesapla girip `/hesabim/siparisler` sayfasında görebilirsin. Firebase modunda aynı hesabı `/kayit` sayfasından kendin oluşturman gerekir. Yeni sipariş için ürünü sepete ekleyip ödemeyi `4242 4242 4242 4242` test kartı ve ileri bir son kullanma tarihiyle tamamla.

> API anahtarları repoya konmaz (`.gitignore`), yapay zekâ ajanının bağlamına da verilmez.

## Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Nuxt geliştirme sunucusu |
| `npm run api` | Express katalog API’si (port 3001) |
| `npm run dev:all` | API + Nuxt birlikte |
| `npm run build` | Üretim derlemesi (SSG sayfaları build sırasında üretilir) |
| `npm run generate` | Tüm siteyi statik üretir (`nuxt generate`; API’yi otomatik başlatır) |
| `npm run preview` | Üretim derlemesini önizler |
| `npm run typecheck` | TypeScript strict denetimi (`vue-tsc`) |
| `npm run check:layers` | Atomic Design katman kurallarını ve asgari bileşen sayılarını denetler |
| `npm run data` | Örnek katalog verisini yeniden üretir (`server-api/data/*.json`) |

## Klasör yapısı

```
.
├── components/
│   ├── atoms/        22 atom    (Button, Icon, Input, Price, Rating, Tag, Spinner, WaveBackdrop…)
│   ├── molecules/    37 molecule (SearchBar, ProductCard, CartItem, FormField, Modal, Drawer, SupportAskBox…)
│   └── organisms/    47 organism (SiteHeader, SiteFooter, DuoLanding, BiPlans, ProductGrid, MiniCart, MusicPlayerBar…)
├── layouts/          6 template: default, player, musicapp, auth, checkout, account
├── pages/            42 sayfa (dinamik ve iç içe rotalar dahil)
├── stores/           7 Pinia store: auth, cart, favorites, catalog, ui, checkout, player
├── composables/      19 composable
├── middleware/       4 route middleware: auth, guest, cart-not-empty, checkout-step
├── plugins/          firebase.client.ts, session.client.ts, theme.client.ts
├── services/         Firebase uygulamaları (yalnızca Firebase modunda dinamik yüklenir)
├── types/            Merkezî TypeScript tipleri (ön yüz ve API ortak kullanır)
├── utils/            Biçimlendirme, doğrulama kuralları, demo deposu, destek makalesi biçimlendirme
├── public/site/      İlk projeden alınan tanıtım görselleri (wp/: Web Player fotoğrafları)
├── server-api/       Express uygulaması + data/*.json (ürünler, planlar, 181 destek makalesi, müzik) + SVG görsel üretici
├── scripts/          generate-data, check-layers, with-api
├── docs/             Kurulum/demo açıklaması ve kısa proje raporu
├── firestore.rules   Firestore güvenlik kuralları
├── nuxt.config.ts    routeRules (render modları), runtimeConfig
├── AGENTS.md         Yapay zekâ ajanı kural dosyası
└── AI-LOG.md         Yapay zekâ kullanım günlüğü
```

## Render stratejisi

`nuxt.config.ts › routeRules` ile sayfa bazında seçildi.

| Mod | Sayfalar | Gerekçe |
|---|---|---|
| **SSR** (11) | `/`, `/premium/[slug]`, `/magaza`, `/magaza/kategori/[slug]`, `/magaza/urun/[id]`, `/magaza/sanatci/[slug]`, `/magaza/kampanya/[slug]`, `/ara`, `/destek`, `/destek/[slug]`, `/destek/makale/[slug]` | Arama motorlarında görünmesi gereken, API’den gelen ve sık değişen içerik. HTML sunucuda üretilir, `useSeoMeta` ile başlık/açıklama/Open Graph eklenir. Ürün sayfasında schema.org `Product` verisi de vardır. |
| **SSG** (9) | `/guvenlik-ve-gizlilik`, `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik`, `/iade-kosullari`, `/kullanim-kosullari`, `/indir`, `/ucretsiz` | İçerik nadiren değişir; `prerender: true` ile build sırasında statik HTML üretilir. |
| **CSR** (22) | `/web-player`, `/app`, `/search`, `/library`, `/playlist/[id]`, `/sepet`, `/odeme/**`, `/siparis-onay/[id]`, `/hesabim/**`, `/giris`, `/kayit`, `/sifre-sifirla` | Kullanıcıya özel ve çoğu giriş gerektiren içerik; SEO gerekmez, veri tarayıcıda Firebase’den gelir. |

**Görünüm:** Spotify sayfaları ilk projedeki temel stillerle (`* { margin: 0 }`, `line-height: normal`) çizilir; bunlar `assets/css/main.css` içinde yalnızca `.legacy` sınıfı taşıyan bölümlere uygulanır, mağaza sayfaları etkilenmez.

**Hidrasyon uyumu:** Oturum kontrolü (`plugins/session.client.ts`) `onNuxtReady` ile hidrasyon bittikten sonra başlar. Böylece sunucu ve tarayıcının ilk çizimi aynı olur. Kampanya geri sayımı gibi saate bağlı değerler yalnızca `onMounted` sonrası hesaplanır.

## Sayfalar ve pencereler

| Grup | Sayfa / pencere | Rota |
|---|---|---|
| Spotify | Ana sayfa (Premium Duo tanıtımı) | `/` |
| | Premium Bireysel · Duo · Aile · Öğrenci (plan kartlarından sepete ekleme) | `/premium/bireysel`, `/premium/duo`, `/premium/aile`, `/premium/ogrenci` |
| | Ücretsiz mobil uygulama · İndir · Güvenlik ve Gizlilik Merkezi | `/ucretsiz`, `/indir`, `/guvenlik-ve-gizlilik` |
| | Web Player (giriş yapılmamış ana ekran) | `/web-player` |
| | Web çalar: ana ekran · arama · kitaplık · çalma listesi | `/app`, `/search`, `/library`, `/playlist/[id]` |
| Alışveriş | Mağaza ana sayfası | `/magaza` |
| | Kategori listeleme (filtre, sıralama, sayfalama) | `/magaza/kategori/[slug]` |
| | Arama sonuçları / Göz at | `/ara?q=` |
| | Ürün detay (galeri, varyant, yorumlar, benzer ürünler) | `/magaza/urun/[id]` |
| | Marka / sanatçı mağazası | `/magaza/sanatci/[slug]` |
| | Kampanya / indirim | `/magaza/kampanya/[slug]` |
| Satın alma | Sepet | `/sepet` |
| | Ödeme: adres → kargo → ödeme | `/odeme/adres`, `/odeme/kargo`, `/odeme/odeme` |
| | Sipariş onayı | `/siparis-onay/[id]` |
| Kimlik | Giriş · Kayıt · Şifre sıfırlama | `/giris`, `/kayit`, `/sifre-sifirla` |
| Hesap (iç içe) | Profilim · Siparişlerim (liste + detay) · Adreslerim · Favorilerim · Yorumlarım | `/hesabim`, `/hesabim/siparisler`, `/hesabim/siparisler/[id]`, `/hesabim/adresler`, `/hesabim/favoriler`, `/hesabim/yorumlar` |
| Bilgilendirme (mağaza) | Hakkımızda · SSS · İletişim · Gizlilik · İade koşulları · Kullanım koşulları | `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik`, `/iade-kosullari`, `/kullanim-kosullari` |
| Destek | Spotify Destek (181 makale) · Mağaza yardım makalesi | `/destek`, `/destek/makale/[slug]`, `/destek/[slug]` |
| Sistem | 404 ve genel hata sayfası | `error.vue` |
| Modal / çekmece | Mini sepet · Mobil menü · Filtre paneli (mobil) · Adres ekle/düzenle · Giriş modalı · Hızlı ürün önizleme · Bildirim (toast) · Kullanıcı menüsü · Arama önerileri | `components/organisms` |

## Asgari gereksinimlerin karşılanması

| Gereksinim | Asgari | Projede |
|---|---|---|
| Sayfa (`pages/`) | 15 | 42 |
| Template / layout | 4 | 6 |
| Atom / Molecule / Organism | 15 / 12 / 8 | 22 / 37 / 47 |
| Pinia store | 5 | 7 |
| Composable | 6 | 19 |
| Route middleware | 3 | 4 |
| Dinamik / iç içe rota | 4 | 8 dinamik + 2 iç içe yapı (`/hesabim/**`, `/odeme/**`) |
| Express endpoint | 12 | 22 (`/api/products` ve `/api/search` filtre/sıralama/sayfalama destekli) |
| Firebase koleksiyonu | 4 | 6 |
| Render dağılımı | SSR 6 · SSG 4 · CSR 2 | SSR 11 · SSG 9 · CSR 22 |
| TypeScript tip/arayüz | 12 | 50+ (`types/`) |
| Responsive kırılım | 3 | mobil < 768 · tablet 768–1199 · masaüstü ≥ 1200 |
| Form doğrulaması | 4 | 8 (giriş, kayıt, şifre sıfırlama, adres, ödeme, profil, yorum, iletişim) |

## Veri katmanı

### Express API (`server-api/`, port 3001)

Tüm yanıtlar `{ success: true, data }` ya da `{ success: false, error: { code, message } }` biçimindedir. Hata kodları: `400 INVALID_PARAM`, `404 NOT_FOUND`, `500 SERVER_ERROR`. CORS açıktır.

| # | Uç | Açıklama |
|---|---|---|
| 1 | `GET /api/health` | Sağlık kontrolü |
| 2 | `GET /api/products` | Liste. Filtre: `category`, `brand`, `campaign`, `q`, `ids`, `tag`, `minPrice`, `maxPrice`, `inStock`. Sıralama: `sort` (`onerilen`, `cok-satan`, `yeni`, `fiyat-artan`, `fiyat-azalan`, `puan`). Sayfalama: `page`, `limit`. Filtre paneli için facet bilgisi de döner. |
| 3 | `GET /api/products/:id` | Ürün detayı |
| 4 | `GET /api/products/:id/similar` | Benzer ürünler |
| 5 | `GET /api/categories` | Kategoriler |
| 6 | `GET /api/categories/:slug` | Kategori detayı |
| 7 | `GET /api/brands?kind=artist` | Markalar / sanatçılar |
| 8 | `GET /api/brands/:slug` | Marka detayı |
| 9 | `GET /api/campaigns` | Aktif kampanyalar |
| 10 | `GET /api/campaigns/:slug` | Kampanya detayı |
| 11 | `GET /api/banners?placement=store` | Bannerlar |
| 12 | `GET /api/search?q=` | Arama (ürünler + sanatçılar + kategoriler; filtre, sıralama, sayfalama) |
| 13 | `GET /api/search/suggestions?q=` | Otomatik tamamlama önerileri |
| 14 | `GET /api/recommendations` | Öneriler (`exclude`, `category`, `limit`) |
| 15 | `GET /api/plans` | Premium planları |
| 16 | `GET /api/plans/:slug` | Plan detayı |
| 17 | `GET /api/help?category=` | Yardım merkezi dizini |
| 18 | `GET /api/help/:slug` | Mağaza yardım makalesi |
| 19 | `GET /api/support` | Spotify destek merkezi: kategoriler, hızlı yardım, makale dizini |
| 20 | `GET /api/support/:slug` | Destek makalesi (içerik blokları + ilgili makaleler) |
| 21 | `GET /api/music` | Web çalar kataloğu (örnek şarkılar, çalma listeleri) |
| 22 | `GET /api/music/playlists/:id` | Tek çalma listesi ve şarkıları |
| – | `GET /img/:kind/:file.svg` | Özgün yer tutucu görseller (JSON ucu değildir) |

Örnek veri: 108 ürün, 11 kategori, 11 marka, 4 kampanya, 4 Premium planı, 15 mağaza yardım makalesi (`npm run data` ile yeniden üretilebilir); ayrıca 181 Spotify destek makalesi (`support.json`) ve web çalar verisi (`music.json`).

### Firebase

| Koleksiyon | İçerik | Erişim (firestore.rules) |
|---|---|---|
| `users/{uid}` | Profil | Yalnızca sahibi |
| `carts/{uid}` | Sepet | Yalnızca sahibi |
| `favorites/{uid}` | Favori ürün kimlikleri | Yalnızca sahibi |
| `addresses/{uid}/items/{id}` | Adresler | Yalnızca sahibi |
| `orders/{id}` | Siparişler (`uid` alanıyla) | Sahibi okur/oluşturur, değiştiremez |
| `reviews/{id}` | Ürün yorumları | Herkes okur, sahibi yazar/siler |

**Pinia ile ilişkisi:** Firebase ve Express verinin *kaynağıdır*; Pinia store’ları bu verinin uygulama içindeki *anlık kopyasını* tutar. Bileşenler Firebase’e doğrudan erişmez. Akış: bileşen → store/composable → `$repo` (Firestore ya da demo deposu) / `useApi` (Express). Misafir sepeti `localStorage`’da tutulur ve giriş yapılınca hesabın sepetiyle birleştirilir.

## Teslim dosyaları

- [AGENTS.md](AGENTS.md) — yapay zekâ ajanı kuralları
- [AI-LOG.md](AI-LOG.md) — yapay zekâ kullanım günlüğü
- [docs/DEMO.md](docs/DEMO.md) — kurulum ve demo videosu akışı
- [docs/KISA-RAPOR.md](docs/KISA-RAPOR.md) — kısa proje raporu

## Bilinen eksikler

- Ödeme, kargo ve stok düşümü simülasyondur. Sipariş durumu “Sipariş alındı” olarak kalır (gerçek bir sipariş yönetim paneli yok).
- E-posta değiştirme ve hesap silme eklenmedi. Giriş/kayıttaki Google, Facebook ve Apple düğmeleri ilk projedeki gibi benzetimdir (gerçek sağlayıcıya bağlı değildir; e-posta sorup şifre adımına geçer).
- Ürün kartlarındaki puan/yorum sayısı katalogdaki örnek değerdir. Kullanıcı yorumları ayrıca Firestore’dan gelir ve ürün sayfasında listelenir.
- Web çalar (`/app`, `/playlist/[id]`) gerçek ses çalmaz; çalma süresi zamanlayıcıyla benzetilir, beğenilen şarkılar `localStorage`’da tutulur.
- Web çalar sayfalarının telefon görünümü ilk projeden farklıdır: ilk projede dar ekranda içerik sıkıştığı için kenar çubuğu mobilde gizlendi.
- Destek sayfasındaki “Soru sor veya istek yap” kutusu yapay zekâ değildir; makale başlıklarında kelime araması yapar (yazısı orijinal siteyle aynı kalsın diye “Yapay zeka destekli” notu korundu).
- Çoklu dil (i18n) ve canlı yayın (deploy) eklenmedi (bonus maddeler). ESLint projeye bağımlılık olarak eklenmedi.

## Bonus: Lighthouse ve erişilebilirlik

Ölçüm: Lighthouse 13.9, `npm run build` sonrası üretim sunucusu (`node .output/server/index.mjs`), demo modu. Mobil ölçüm Lighthouse’un varsayılan yavaş ağ ve işlemci simülasyonuyla yapılır; puanlar her çalıştırmada birkaç puan oynayabilir.

| Sayfa | Performans (mobil / masaüstü) | Erişilebilirlik | En iyi uygulamalar | SEO |
|---|---|---|---|---|
| `/` (Premium Duo) | 94 / 98 | 100 | 100 | 100 |
| `/premium/bireysel` | 93 / 100 | 100 | 100 | 100 |
| `/destek` | 96 / 100 | 100 | 100 | 100 |
| `/web-player` | 90 / 100 | 100 | 100 | 100 |
| `/magaza` | 82 / 99 | 100 | 100 | 100 |
| `/magaza/kategori/plak` | 96 / 100 | 100 | 100 | 100 |
| `/magaza/urun/p012` | 96 / 100 | 100 | 100 | 100 |
| `/sepet` | 87 / 100 | 100 | 100 | 54* |
| `/giris` | 98 / 100 | 100 | 100 | 100 |

\* Sepet kullanıcıya özel bir sayfa olduğu için bilerek arama motorlarına kapatıldı (`noindex`); SEO puanı bu yüzden düşüktür.

**Performans için yapılanlar:** Firebase SDK’sı (~700 KB) demo modunda artık önceden indirilmiyor (`nuxt.config.ts` → `build:manifest`); Google yazı tipleri yalnızca onları kullanan Spotify düzenlerinde yükleniyor (`composables/useSiteFonts.ts`); Mağaza ana sayfasında ekranın altındaki raflar görünür olunca etkinleşiyor (`hydrate-on-visible`); Web Player’da ilk sıradaki kapaklar öncelikli yükleniyor.

**Erişilebilirlik:** Ekran okuyucular için 230’dan fazla `aria-` etiketi; klavyeyle gezinme ve görünür odak çerçevesi (`:focus-visible`); Mağaza’da “İçeriğe geç” bağlantısı; menü, pencere ve çekmeceler Esc ile kapanır. Lighthouse’un bulduğu eksikler düzeltildi: başlık sırası (alt bilgi `h4` → `h3`, Duo sayfasındaki ikinci `h1` → `h2`), yetersiz renk kontrastı (soluk metin rengi, mavi etiket, iki kategori rengi) ve küçük dokunma alanları (slayt noktaları, kitaplık alt bağlantıları en az 24 px).

## Bonus: birim testleri (Vitest)

```bash
npm test        # vitest run — 5 dosya, 38 test
```

Testler `tests/` klasöründedir ve `utils/` altındaki saf fonksiyonları Nuxt’ı çalıştırmadan dener: fiyat ve tarih biçimlendirme, form doğrulama kuralları (e-posta, şifre, telefon, posta kodu, kart numarası/Luhn, son kullanma tarihi), kargo ve kupon hesapları, ürün listeleme filtrelerinin URL ↔ API dönüşümü, destek makalesi adresleri, JSON-LD kaçışı ve zaman aşımı. Testler yazılırken bir hata bulundu ve düzeltildi: küçük harfle yazılan kupon kodu (`muzik10`) Türkçe büyük harf çevirisi yüzünden `MUZİK10` oluyor ve kabul edilmiyordu.

## Bonus: karanlık / açık tema

Site varsayılan olarak koyu temadadır. Mağaza sayfalarında üst çubuktaki ☀ / 🌙 düğmesiyle, Hesabım sayfalarında yan menüdeki “Açık tema / Koyu tema” satırıyla açık temaya geçilebilir; seçim tarayıcıda (`localStorage`, `tema` anahtarı) saklanır. Renkler `assets/css/main.css` içindeki tasarım belirteçlerinden gelir; açık tema `:root[data-theme='light']` ile bu değişkenleri değiştirir. Spotify’ın kendi sayfaları (ana sayfa, Premium, Destek, Web Player) orijinal sitede açık tema olmadığı için her zaman koyudur. İlgili dosyalar: `composables/useTheme.ts`, `plugins/theme.client.ts`, `components/organisms/ThemeToggle.vue`.
- **Firebase gerçek projede kısmen denendi (22 Aralık).** Öğrenci kendi Firebase projesini kurdu, `firestore.rules` dosyasını yayımladı ve anahtarları yalnızca kendi `.env` dosyasına yazdı. Gerçek modda kayıt, yanlış şifre uyarısı, adres ekleme, sepet ve ödeme denendi; Firestore’da `users`, `addresses`, `carts` ve `orders` koleksiyonları oluştu. Favori ve yorum yazma ile güvenlik kurallarının başka kullanıcının verisini engellediği ayrıca sınanmadı.
- `npm audit` bağımlılıklarda (çoğu Nuxt ve Firebase’in alt paketleri) açık bildiriyor; sürümler teslim öncesi bilerek değiştirilmedi.
- **Commit geçmişi:** Kod geliştirilirken Git kullanılmadı. Depo 22 Aralık 2026’da oluşturuldu ve mevcut kod konu konu commit’lere ayrıldı; bu yüzden commit tarihleri geliştirme sürecini yansıtmaz. Geliştirme sırası `AI-LOG.md` dosyasındadır.
- Firestore sorgularında bileşik indeks gerekmesin diye sıralama istemcide yapılır.
