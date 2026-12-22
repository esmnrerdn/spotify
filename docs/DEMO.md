# Kurulum ve demo açıklaması

## Projeyi çalıştırma (anahtar gerekmez)

```bash
npm install
npm run dev:all     # API http://localhost:3001 + site http://localhost:3000
```

Deneme hesabı (demo modu): `test@ornek.com` / `deneme12345!`. Hesapta bir örnek sipariş hazır gelir.
Deneme kartı: `4242 4242 4242 4242`, son kullanma `12/29`, CVV `123`. Gerçek kart bilgisi yazma.

## Demo videosu akışı (yaklaşık 7,5 dakika)

Videoyu çekmeden önce iki pencereyi yan yana aç: spotify.com ve `http://localhost:3000`.

| Süre | Ekranda | Anlat |
|---|---|---|
| 0:00–0:30 | Ana sayfa, iki pencere yan yana | Proje ve hedef site; Mağaza’nın neden eklendiği |
| 0:30–1:20 | Premium Bireysel, Destek, Web Çalar (yan yana) | Benzerlik; SSR/SSG/CSR örnekleri |
| 1:20–2:00 | Mağaza → arama “plak” → filtre ve sıralama | Express API, filtre/sıralama/sayfalama |
| 2:00–2:30 | “Son Vapur (Plak)” → renk seç → sepete ekle → mini sepet | Varyant, Pinia sepet store’u |
| 2:30–3:40 | Sepet → giriş → adres ekle → kargo → ödeme → onay | Middleware sırası, form doğrulama, ödeme simülasyonu |
| 3:40–4:00 | Hesabım → Siparişlerim → detay; Firebase konsolunda `orders` koleksiyonu | Kullanıcıya özel veri Firestore’a yazılıyor |
| 4:00–4:20 | Tarayıcıyı daralt (mobil) → mobil menü, filtre çekmecesi | Responsive düzen |
| 4:20–4:50 | Mağaza’da ☀/🌙 düğmesi; terminalde `npm test` → “38 passed” | Bonuslar: açık/koyu tema, Vitest testleri (Lighthouse tablosu README’de) |

Video dosyasını repoya koyma; öğretim üyesinin istediği yere yükleyip bağlantısını aşağıya yaz.

Video bağlantısı: _(henüz çekilmedi)_
