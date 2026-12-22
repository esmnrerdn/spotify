# Spotify Mağaza — E-ticaret Ön Yüz Klonu

Web Programlama dersi dönem projesi. **Nuxt 3 · Vue 3 · TypeScript (strict) · Pinia · Express · Firebase · Atomic Design**

> Bu proje yalnızca eğitim amaçlıdır; yayımlanmaz ve ticari olarak kullanılmaz. Ödeme adımları simülasyondur, hiçbir karttan ücret alınmaz.

## Hedef site ve seçim gerekçesi

Hedef site **Spotify**’dır (spotify.com ve web oynatıcı open.spotify.com); öğretim üyesi tarafından onaylanmıştır.

Spotify bir müzik platformu olduğu için e-ticaret gereksinimleri **“Spotify Mağaza”** adlı bir uyarlamayla karşılanmıştır. Spotify gerçekte de sanatçı merch’i, plak ve sesli kitap satışı yapar; bu proje o fikri tam bir mağazaya dönüştürür:

| E-ticaret kavramı | Projedeki karşılığı |
|---|---|
| Ürün kataloğu | Plak, CD, kaset, tişört, kapüşonlu, aksesuar, poster, sesli kitap, konser bileti, hediye kartı, Premium planları |
| Marka / mağaza sayfası | Sanatçı mağazası (`/magaza/sanatci/[slug]`) ve yayınevi sayfaları |
| Kampanya sayfası | Yılbaşı İndirimi, Plak Günleri, Sesli Kitap Haftası, Konser Sezonu |
| Görsel dil | Mağaza sayfaları web oynatıcı düzeninde, hesap/ödeme sayfaları Spotify’ın hesap ve satın alma sayfalarına benzer |

**Görseller ve telif:** Gereksinim raporu hedef sitenin görsellerinin doğrudan alınmasını yasaklıyordu. Ders hocası 21 Aralık’ta grupta bunu netleştirdi: web sitesindeki resimler veya benzerleri kullanılmalı (tıpkısı şart değil). Bu yüzden tanıtım görselleri (fotoğraflar, mağaza rozetleri, Spotify simgesi; `public/site/`) ilk projeden alındı ve ana sayfa, Premium plan sayfaları, indirme ve hakkımızda sayfalarında kullanıldı. Ürün, sanatçı ve kampanya görselleri hâlâ Express sunucusunda kodla üretilen özgün SVG’lerdir (`server-api/lib/art.ts`). Sanatçılar, ürünler, fiyatlar ve tüm metinler kurgusaldır; gerçek sanatçı fotoğrafları ve albüm kapakları kullanılmadı. Site hiçbir yere yayımlanmaz.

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

**Test kullanıcısı ve örnek sipariş:** `/kayit` sayfasından bir test kullanıcısı oluştur (ör. `test@ornek.com` / `test1234`), ardından herhangi bir ürünü sepete ekleyip ödemeyi `4242 4242 4242 4242` test kartı ve ileri bir son kullanma tarihiyle tamamla. Sipariş `orders` koleksiyonuna yazılır.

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
│   ├── atoms/        19 atom    (Button, Icon, Input, Price, Rating, Tag, Spinner…)
│   ├── molecules/    28 molecule (SearchBar, ProductCard, CartItem, FormField, Modal, Drawer…)
│   └── organisms/    26 organism (SiteHeader, ProductGrid, FilterSidebar, MiniCart, QuickView…)
├── layouts/          6 template: default, player, musicapp, auth, checkout, account
├── pages/            42 sayfa (dinamik ve iç içe rotalar dahil)
├── stores/           6 Pinia store: auth, cart, favorites, catalog, ui, checkout
├── composables/      17 composable
├── middleware/       4 route middleware: auth, guest, cart-not-empty, checkout-step
├── plugins/          firebase.client.ts, session.client.ts
├── services/         Firebase uygulamaları (yalnızca Firebase modunda dinamik yüklenir)
├── types/            Merkezî TypeScript tipleri (ön yüz ve API ortak kullanır)
├── utils/            Biçimlendirme, doğrulama kuralları, demo deposu, listeleme yardımcıları
├── server-api/       Express uygulaması + data/*.json + SVG görsel üretici
├── scripts/          generate-data, check-layers, with-api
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

**Hidrasyon uyumu:** Oturum kontrolü (`plugins/session.client.ts`) `onNuxtReady` ile hidrasyon bittikten sonra başlar. Böylece sunucu ve tarayıcının ilk çizimi aynı olur. Kampanya geri sayımı gibi saate bağlı değerler yalnızca `onMounted` sonrası hesaplanır.

## Sayfalar ve pencereler

| Grup | Sayfa / pencere | Rota |
|---|---|---|
| Alışveriş | Ana sayfa (Premium Duo tanıtımı) | `/` |
| | Mağaza ana sayfası | `/magaza` |
| | Kategori listeleme (filtre, sıralama, sayfalama) | `/magaza/kategori/[slug]` |
| | Arama sonuçları / Göz at | `/ara?q=` |
| | Ürün detay (galeri, varyant, yorumlar, benzer ürünler) | `/magaza/urun/[id]` |
| | Marka / sanatçı mağazası | `/magaza/sanatci/[slug]` |
| | Kampanya / indirim | `/magaza/kampanya/[slug]` |
| | Premium plan detayı | `/premium/[slug]` |
| Satın alma | Sepet | `/sepet` |
| | Ödeme: adres → kargo → ödeme | `/odeme/adres`, `/odeme/kargo`, `/odeme/odeme` |
| | Sipariş onayı | `/siparis-onay/[id]` |
| Kimlik | Giriş · Kayıt · Şifre sıfırlama | `/giris`, `/kayit`, `/sifre-sifirla` |
| Hesap (iç içe) | Profilim · Siparişlerim (liste + detay) · Adreslerim · Favorilerim · Yorumlarım | `/hesabim`, `/hesabim/siparisler`, `/hesabim/siparisler/[id]`, `/hesabim/adresler`, `/hesabim/favoriler`, `/hesabim/yorumlar` |
| Bilgilendirme | Hakkımızda · SSS · İletişim · Gizlilik · İade koşulları · Kullanım koşulları · İndir · Ücretsiz | `/hakkimizda` … `/indir` |
| Destek | Yardım merkezi · Yardım makalesi | `/destek`, `/destek/[slug]`, `/destek/makale/[slug]` |
| Sistem | 404 ve genel hata sayfası | `error.vue` |
| Modal / çekmece | Mini sepet · Mobil menü · Filtre paneli (mobil) · Adres ekle/düzenle · Giriş modalı · Hızlı ürün önizleme · Bildirim (toast) · Kullanıcı menüsü · Arama önerileri | `components/organisms` |

## Asgari gereksinimlerin karşılanması

| Gereksinim | Asgari | Projede |
|---|---|---|
| Sayfa (`pages/`) | 15 | 42 |
| Template / layout | 4 | 6 |
| Atom / Molecule / Organism | 15 / 12 / 8 | 22 / 37 / 46 |
| Pinia store | 5 | 7 |
| Composable | 6 | 17 |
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
| 18 | `GET /api/help/:slug` | Yardım makalesi |
| – | `GET /img/:kind/:file.svg` | Özgün yer tutucu görseller (JSON ucu değildir) |

Örnek veri: 108 ürün, 11 kategori, 11 marka, 4 kampanya, 15 yardım makalesi (`npm run data` ile yeniden üretilebilir).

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

## Bilinen eksikler

- Ödeme, kargo ve stok düşümü simülasyondur. Sipariş durumu “Sipariş alındı” olarak kalır (gerçek bir sipariş yönetim paneli yok).
- E-posta değiştirme, hesap silme ve Google ile giriş eklenmedi.
- Ürün kartlarındaki puan/yorum sayısı katalogdaki örnek değerdir. Kullanıcı yorumları ayrıca Firestore’dan gelir ve ürün sayfasında listelenir.
- Spotify’ın müzik çalma özellikleri (oynatıcı, çalma listeleri) bu projenin e-ticaret kapsamı dışındadır.
- Birim testleri (Vitest) ve i18n eklenmedi (bonus maddeler).
- Firestore sorgularında bileşik indeks gerekmesin diye sıralama istemcide yapılır.
