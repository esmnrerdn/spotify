# AGENTS.md — Yapay zekâ ajanı kuralları

Bu dosya, projede çalışan kodlama ajanlarının (Claude, Cursor, Copilot vb.) uyması gereken kuralları tanımlar. Ajan, kod yazmadan önce bu dosyayı okumalıdır.

## Proje

Spotify’ın ön yüz klonu + e-ticaret uyarlaması (“Spotify Mağaza”). Arayüz dili **Türkçe**dir.

## Teknoloji yığını (değiştirilemez)

- **Nuxt 3** (`nuxt@^3`), dosya tabanlı rotalar, `routeRules` ile sayfa bazlı render modu
- **Vue 3 Composition API**: her bileşen `<script setup lang="ts">`. Options API kullanılmaz.
- **TypeScript strict**: açık `any` yasak. Tipler `types/` klasöründe tutulur ve `~/types`’tan içe aktarılır.
- **Pinia** (`@pinia/nuxt`): store’lar `stores/` altında, setup store biçiminde
- **Express** (`server-api/`): katalog verisi, yerel JSON dosyaları. `json-server` gibi hazır araçlar kullanılmaz.
- **Firebase** Authentication + Firestore: kullanıcıya özel veri. SDK yalnızca `plugins/firebase.client.ts` içinde, dinamik olarak yüklenir.

## Klasör sorumlulukları

| Klasör | Kural |
|---|---|
| `components/atoms` | En küçük parça. **Başka hiçbir bileşen kullanmaz** (NuxtLink hariç), store/API çağrısı yapmaz. |
| `components/molecules` | Atomlardan (gerekirse başka molecule’lerden) oluşur. **Yalnızca prop/emit** ile çalışır; store, `useApi`, `useNuxtApp` kullanmaz. |
| `components/organisms` | Bağımsız arayüz bölümleri. Store ve composable kullanabilir. Page veya layout kullanamaz. |
| `layouts` | Template katmanı: yalnızca yerleşim ve slot. **Veri çekmez.** |
| `pages` | Rotaya karşılık gelir. Veriyi `useAsyncData` / `useProductList` ile çeker ve organism’leri birleştirir. |
| `stores` | Global durum. Firebase’e doğrudan değil, `useNuxtApp().$repo` üzerinden erişir. |
| `composables` | Yeniden kullanılabilir mantık (`useXxx`). |
| `utils` | Saf yardımcı fonksiyonlar (biçimlendirme, doğrulama kuralları). Vue reaktivitesi kullanmaz. |
| `services` | Firebase’e bağımlı uygulamalar (yalnızca plugin tarafından dinamik içe aktarılır). |
| `server-api` | Express sunucusu. Ön yüz koduna bağımlı olamaz; yalnızca `types/`’ı kullanır. |

Bağımlılık yönü yalnızca yukarı doğrudur: atom → molecule → organism → layout/page. Kontrol: `npm run check:layers`.

## İsimlendirme

- Bileşen dosyaları PascalCase: `components/molecules/ProductCard.vue` → şablonda `<MoleculesProductCard>`
- Composable’lar `useXxx.ts`, store’lar `useXxxStore` (`stores/xxx.ts`)
- Rotalar ve URL query parametreleri Türkçe ve küçük harf: `/magaza/kategori/[slug]`, `?sirala=yeni&sayfa=2`
- API parametreleri İngilizce: `?sort=yeni&page=2`
- CSS sınıfları BEM benzeri, `scoped` stil; renk ve boşluklar `assets/css/main.css` değişkenlerinden (`var(--green)`, `var(--bg-elevated)`)

## TypeScript kuralları

- `any` yazma. Bilinmeyen veriyi `unknown` olarak al ve daralt.
- API yanıtları `ApiResponse<T>` sözleşmesine uyar; `useApi()<T>()` zarfı açar.
- Prop’lar `defineProps<{...}>()`, emit’ler `defineEmits<{...}>()` ile tiplenir.
- Yeni bir alan eklerken hem `types/` hem `server-api` hem `scripts/generate-data.mjs` güncellenir.

## Spotify sayfaları (ilk projeden aktarılanlar)

- Bu sayfalar öğrencinin önceki birebir Spotify kopyasından (spotify-vue) aktarıldı; metin, sayı ve görseller orijinal siteyle aynı tutulur (öğrencinin kararı).
- Kök öğelerinde `legacy` sınıfı bulunur; ilk projenin temel stilleri (`* { margin: 0 }`, `line-height: normal`, `h1/h2`) `assets/css/main.css` içinde `:where(.legacy)` ile yalnızca onlara uygulanır. Yeni mağaza bileşenlerine `legacy` eklenmez.
- Fiyat ve deneme süresi sabit yazılmaz; `/api/plans`’tan gelir, kuruşsuz fiyat için `formatPlanPrice()` kullanılır.
- Görünüm değiştiğinde ilk projeyle (ya da spotify.com ile) yan yana ekran görüntüsü karşılaştırması yapılır.

## SSR / hidrasyon kuralları

- Render sırasında `Date.now()`, `Math.random()`, `window`, `localStorage` kullanma. Bunlar `onMounted` içinde kullanılır.
- SVG koordinatı gibi `Math.sin` vb. ile hesaplanan sayıları `toFixed()` ile yuvarla; sunucu ve tarayıcıda son basamaklar farklı çıkıp hidrasyon uyuşmazlığına yol açabilir.
- Oturuma bağlı durum (kullanıcı, sepet) hidrasyondan sonra yüklenir (`onNuxtReady`). SSR şablonunda bu durumun ilk değeri sunucuyla aynı olmalıdır.
- Her veri çeken sayfada **yükleniyor** (Skeleton/Spinner), **hata** (`MoleculesErrorState`) ve **boş** (`MoleculesEmptyState`) durumları bulunur.
- Herkese açık sayfalarda `usePageSeo()` ile başlık, açıklama ve Open Graph etiketleri tanımlanır.

## Yapılmaması gerekenler

- ❌ Mağaza bölümüne (ürünler, sanatçılar, kampanyalar) gerçek ürün fotoğrafı veya Spotify’dan metin koymak; mağaza içeriği kurgusaldır, ürün görselleri `server-api/lib/art.ts` ile üretilir.
- ❌ Spotify sayfalarına (ana sayfa, Premium planları, Ücretsiz, İndir, Destek, Web Player, giriş/kayıt) gerçek sitede olmayan bölüm eklemek. Tek istisna üst menüdeki “Mağaza” bağlantısıdır.
- ❌ Spotify’ın gerçek API’lerine istek atmak (scraping).
- ❌ API anahtarlarını, `.env` içeriğini veya kişisel verileri koda, commit’e ya da ajana vermek.
- ❌ Bileşenden doğrudan `firebase/*` içe aktarmak (yalnızca `services/` ve plugin).
- ❌ Molecule veya atom içinde store kullanmak.
- ❌ Kart numarası, CVV gibi ödeme bilgilerini saklamak (yalnızca son 4 hane).
- ❌ Doğrulama yapmadan commit etmek.
- ❌ Tek seferde devasa commit.

## Değişiklik sonrası doğrulama

```bash
npm run typecheck      # 0 hata olmalı
npm run check:layers   # katman kuralları
npm test               # Vitest birim testleri (tests/)
npm run build          # hatasız derlenmeli
npm run generate       # hatasız tamamlanmalı
```

Ardından tarayıcı konsolunda hata veya hidrasyon uyarısı olmadığı kontrol edilir.
