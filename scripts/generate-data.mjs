// Örnek katalog verisi üreticisi → server-api/data/*.json
// Kullanım: npm run data
// Tüm sanatçılar, ürünler ve metinler KURGUSALDIR (gerçek Spotify verisi kopyalanmadı).
// Aynı tohum (seed) ile her çalıştırmada aynı veri üretilir.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'server-api', 'data')
mkdirSync(OUT, { recursive: true })

// --- Tohumlu rastgele sayı üreteci (mulberry32) ---
let seed = 20261218
function rand() {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const between = (min, max) => min + Math.floor(rand() * (max - min + 1))
const pick = (arr) => arr[Math.floor(rand() * arr.length)]
const price = (min, max) => Math.round(between(min, max) / 10) * 10 - 0.1
const hex = (c) => c.replace('#', '')
const enc = encodeURIComponent

// --- Kategoriler ---
const categories = [
  ['plak', 'Plak', 'Sevdiğin albümler 180 gram plak baskısıyla.', '#e8115b', 'vinyl'],
  ['cd', 'CD', 'Kitapçıklı, koleksiyonluk CD baskıları.', '#1e3264', 'cd'],
  ['kaset', 'Kaset', 'Sınırlı sayıda üretilen renkli kasetler.', '#8d67ab', 'cassette'],
  ['tisort', 'Tişört', 'Sanatçılara özel tasarım tişörtler.', '#148a08', 'shirt'],
  ['kapusonlu', 'Kapüşonlu', 'Turne ve albüm temalı kapüşonlu sweatshirtler.', '#509bf5', 'hoodie'],
  ['aksesuar', 'Aksesuar', 'Şapka, bez çanta, rozet ve daha fazlası.', '#e1118c', 'cap'],
  ['poster', 'Poster', 'Duvarına müzik kat: albüm posterleri.', '#ba5d07', 'poster'],
  ['sesli-kitap', 'Sesli Kitap', 'Romanlardan kişisel gelişime binlerce saatlik dinleme.', '#477d95', 'book'],
  ['konser-bileti', 'Konser Bileti', 'Sevdiğin sanatçıları sahnede izle.', '#d84000', 'ticket'],
  ['hediye-karti', 'Hediye Kartı', 'Müzik hediye etmenin en kolay yolu.', '#27856a', 'gift'],
  ['premium', 'Premium Planları', 'Reklamsız, çevrimdışı ve sınırsız dinleme.', '#7358ff', 'premium'],
].map(([slug, name, description, color, icon]) => ({ id: `c-${slug}`, slug, name, description, color, icon, productCount: 0 }))
const cat = Object.fromEntries(categories.map((c) => [c.slug, c]))

// --- Markalar (kurgusal sanatçılar, yayınevleri ve resmî mağaza) ---
const artistDefs = [
  {
    slug: 'gece-yolculari', name: 'Gece Yolcuları', genre: 'Alternatif rock', color: '#e2364a', band: true,
    bio: 'Gece Yolcuları, 2016’da İzmir’de kurulan dört kişilik bir alternatif rock grubu. Şarkılarında şehir ışıkları, son vapurlar ve uykusuz gecelerin hikâyesini anlatıyorlar.',
    albums: [['Son Vapur', 2024], ['Işıklar Sönmeden', 2026]], city: 'İzmir', venue: 'Liman Sahnesi',
  },
  {
    slug: 'mavi-frekans', name: 'Mavi Frekans', genre: 'Elektronik', color: '#3d7be0', band: true,
    bio: 'Mavi Frekans, analog synthesizer’larla dans pistine uygun ama dinlemesi sakin parçalar üreten bir elektronik müzik ikilisi.',
    albums: [['Kızılötesi', 2023], ['Sinyal Kaybı', 2026]], city: 'İstanbul', venue: 'Fabrika Sahne',
  },
  {
    slug: 'lale-sari', name: 'Lale Sarı', genre: 'Pop', color: '#e8b923', band: false,
    bio: 'Lale Sarı, ilk single’ı ile listelere giren ve enerjik pop şarkılarıyla tanınan bir şarkıcı-söz yazarı.',
    albums: [['Pazartesi Çiçekleri', 2025], ['Ayna Ayna', 2026]], city: 'Ankara', venue: 'Kuzey Konser Salonu',
  },
  {
    slug: 'ayaz-kara', name: 'Ayaz Kara', genre: 'Hip-hop', color: '#8a8f98', band: false,
    bio: 'Ayaz Kara, mahalle hikâyelerini sert ritimlerle anlatan, sözlerine önem veren bir hip-hop sanatçısı.',
    albums: [['Beton Şiirler', 2024], ['Kuzey Rüzgârı', 2026]], city: 'İstanbul', venue: 'Açıkhava Park',
  },
  {
    slug: 'kirmizi-oda', name: 'Kırmızı Oda', genre: 'Indie', color: '#b8322a', band: true,
    bio: 'Kırmızı Oda, ev stüdyosunda kaydettiği samimi indie şarkılarla kendine sadık bir dinleyici kitlesi oluşturan bir üçlü.',
    albums: [['Duvar Kâğıdı', 2023], ['Sessiz Alarm', 2025]], city: 'Eskişehir', venue: 'Eski Tren Garı Sahnesi',
  },
  {
    slug: 'nova-kuzey', name: 'Nova Kuzey', genre: 'Synth-pop', color: '#8f5cf0', band: false,
    bio: 'Nova Kuzey, 80’lerin synth seslerini bugünün prodüksiyonlarıyla birleştiren bir synth-pop sanatçısı.',
    albums: [['Kutup Işıkları', 2024], ['Retro Gelecek', 2026]], city: 'Antalya', venue: 'Sahil Amfi',
  },
  {
    slug: 'deniz-kiyisi', name: 'Deniz Kıyısı', genre: 'Akustik', color: '#22a699', band: true,
    bio: 'Deniz Kıyısı, akustik gitar ve vokal armonileriyle sakin, sıcak şarkılar yapan bir folk grubu.',
    albums: [['Tuzlu Su', 2022], ['Martılar', 2025]], city: 'Bursa', venue: 'Kültürpark Sahnesi',
  },
  {
    slug: 'dalga-boyu', name: 'Dalga Boyu', genre: 'Lo-fi', color: '#f08a5d', band: false,
    bio: 'Dalga Boyu, ders çalışırken ve çalışırken dinlenmek için hazırlanmış lo-fi beat’ler üreten bir prodüktör.',
    albums: [['Yağmurlu Pazar', 2024], ['Kahve ve Kaset', 2026]], city: 'Ankara', venue: 'Kampüs Sahnesi',
  },
]

const brands = [
  ...artistDefs.map((a) => ({
    id: `b-${a.slug}`, slug: a.slug, name: a.name, kind: 'artist', genre: a.genre, bio: a.bio, color: a.color,
    monthlyListeners: between(120, 2400) * 1000 + between(0, 999), verified: true,
    image: `/img/artist/${a.slug}.svg?c=${hex(a.color)}`,
    banner: `/img/banner/${a.slug}.svg?c=${hex(a.color)}&c2=121212`,
    productCount: 0,
  })),
  {
    id: 'b-sesli-sayfa', slug: 'sesli-sayfa', name: 'Sesli Sayfa Yayınları', kind: 'publisher', genre: 'Sesli kitap', color: '#477d95',
    bio: 'Sesli Sayfa Yayınları; roman, bilim ve kişisel gelişim kitaplarını profesyonel seslendirmenlerle sesli kitaba dönüştürür.',
    monthlyListeners: 310000, verified: true, image: '/img/artist/sesli-sayfa.svg?c=477d95', banner: '/img/banner/sesli-sayfa.svg?c=477d95&c2=121212', productCount: 0,
  },
  {
    id: 'b-dinle-kitap', slug: 'dinle-kitap', name: 'Dinle Kitap', kind: 'publisher', genre: 'Sesli kitap', color: '#6b4f9a',
    bio: 'Dinle Kitap, çocuk kitaplarından polisiyeye geniş bir sesli kitap kataloğu sunan bağımsız bir yayınevi.',
    monthlyListeners: 185000, verified: true, image: '/img/artist/dinle-kitap.svg?c=6b4f9a', banner: '/img/banner/dinle-kitap.svg?c=6b4f9a&c2=121212', productCount: 0,
  },
  {
    id: 'b-spotify', slug: 'spotify', name: 'Spotify', kind: 'official', genre: 'Resmî mağaza', color: '#1ed760',
    bio: 'Premium planları ve hediye kartları resmî mağazada.',
    monthlyListeners: 0, verified: true, image: '/img/artist/spotify.svg?c=1ed760', banner: '/img/banner/spotify.svg?c=1ed760&c2=121212', productCount: 0,
  },
]
const brand = Object.fromEntries(brands.map((b) => [b.slug, b]))

// --- Ürünler ---
const products = []
const TODAY = new Date('2026-12-18T09:00:00Z')
function createdAt() {
  const d = new Date(TODAY)
  d.setUTCDate(d.getUTCDate() - between(2, 340))
  return d.toISOString()
}
function addProduct(p) {
  const id = `p${String(products.length + 1).padStart(3, '0')}`
  const b = brand[p.brand]
  const c = cat[p.category]
  const kinds = p.kinds
  const label = p.label ?? p.title
  const color = hex(p.color ?? b.color)
  const images = kinds.map((k, i) => `/img/${k}/${id}-${i + 1}.svg?c=${color}&l=${enc(label)}${p.sub ? `&s=${enc(p.sub)}` : ''}`)
  products.push({
    id,
    slug: p.title.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, (ch) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[ch]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    title: p.title,
    brandId: b.id,
    brandSlug: b.slug,
    brandName: b.name,
    categoryId: c.id,
    categorySlug: c.slug,
    categoryName: c.name,
    price: p.price,
    oldPrice: null,
    images,
    description: p.description,
    features: p.features,
    variants: p.variants ?? [],
    rating: Math.round((3.7 + rand() * 1.2) * 10) / 10,
    reviewCount: between(0, 480),
    stock: p.stock ?? (rand() < 0.07 ? 0 : between(3, 120)),
    tags: p.tags ?? [],
    isDigital: Boolean(p.isDigital),
    popularity: between(10, 1000),
    createdAt: p.createdAt ?? createdAt(),
    campaignIds: [],
  })
}
const opt = (id, label, priceDiff = 0, stock = between(2, 40)) => ({ id, label, priceDiff, stock })
const sizes = () => ({ id: 'beden', name: 'Beden', options: [opt('s', 'S'), opt('m', 'M'), opt('l', 'L'), opt('xl', 'XL', 0, rand() < 0.3 ? 0 : between(1, 10))] })
const accessoryTypes = [
  ['Şapka', 'cap', ['Ayarlanabilir arka toka', 'Nakış işlemeli logo', 'Tek beden']],
  ['Bez Çanta', 'tote', ['%100 organik pamuk', '38 × 42 cm', 'Uzun sap']],
  ['Rozet Seti', 'pins', ['4 adet metal rozet', 'Emaye baskı', 'Kelebek arkalık']],
  ['Çorap Seti', 'socks', ['2 çift', 'Pamuklu, nefes alan doku', '36–44 numara uyumlu']],
]

artistDefs.forEach((a, ai) => {
  const [album1, year1] = a.albums[0]
  const [album2, year2] = a.albums[1]
  const who = a.band ? `${a.name} grubunun` : `${a.name} adlı sanatçının`
  const preorder = year2 === 2026 && ai % 3 === 0

  addProduct({
    brand: a.slug, category: 'plak', title: `${album1} (Plak)`, label: album1, kinds: ['cover', 'vinyl', 'back'],
    price: price(1190, 1690),
    description: `${who} ${year1} yılında yayımlanan “${album1}” albümü, 180 gram plak baskısıyla. Kapak içinde şarkı sözleri kitapçığı ve dijital indirme kodu yer alır.`,
    features: ['180 gram vinil', '33⅓ devir', 'Şarkı sözü kitapçığı', 'Dijital indirme kodu'],
    variants: [{ id: 'renk', name: 'Plak rengi', options: [opt('siyah', 'Siyah'), opt('renkli', 'Renkli (sınırlı)', 200, between(0, 6))] }],
    tags: ai % 4 === 1 ? ['imzali'] : [],
  })
  addProduct({
    brand: a.slug, category: 'plak', title: `${album2} (Plak)`, label: album2, kinds: ['cover', 'vinyl', 'back'],
    price: price(1290, 1890),
    description: `“${album2}”, ${who} ${year2} tarihli yeni albümü. Çift kapaklı (gatefold) özel baskı; içinden poster çıkar.`,
    features: ['180 gram vinil', 'Gatefold kapak', 'Albüm posteri hediye', 'Dijital indirme kodu'],
    variants: [{ id: 'renk', name: 'Plak rengi', options: [opt('siyah', 'Siyah'), opt('renkli', 'Renkli (sınırlı)', 250, between(0, 6))] }],
    tags: preorder ? ['on-siparis', 'sinirli'] : ['sinirli'],
    createdAt: preorder ? new Date(TODAY.getTime() - 5 * 864e5).toISOString() : undefined,
  })
  addProduct({
    brand: a.slug, category: 'cd', title: `${album2} (CD)`, label: album2, kinds: ['cover', 'cd', 'back'],
    price: price(390, 560),
    description: `“${album2}” albümünün CD baskısı. 12 sayfalık kitapçıkta şarkı sözleri ve kayıt fotoğrafları bulunur.`,
    features: ['Standart jewel kutu', '12 sayfa kitapçık', `${between(9, 13)} şarkı`],
  })
  addProduct({
    brand: a.slug, category: 'kaset', title: `${album1} (Kaset)`, label: album1, kinds: ['cassette', 'cover', 'back'],
    price: price(290, 400),
    description: `Nostaljiyi sevenler için “${album1}” albümünün sınırlı sayıda üretilen kaset baskısı.`,
    features: ['Sınırlı üretim', 'Renkli kaset gövdesi', 'Katlanır kapak'],
    tags: ['sinirli'],
  })
  addProduct({
    brand: a.slug, category: 'tisort', title: `${a.name} Logo Tişört`, label: a.name, kinds: ['shirt', 'shirt', 'shirt'],
    price: price(690, 950),
    description: `${a.name} logosunun ön yüze baskılı olduğu klasik kesim tişört. Arka yüzde albüm adları yer alır.`,
    features: ['%100 pamuk', 'Unisex kesim', 'Serigrafi baskı', '30°C’de ters çevirerek yıkayın'],
    variants: [sizes(), { id: 'renk', name: 'Renk', options: [opt('siyah', 'Siyah'), opt('beyaz', 'Beyaz')] }],
  })
  addProduct({
    brand: a.slug, category: 'tisort', title: `${album2} Turne Tişörtü`, label: album2, sub: a.name, kinds: ['shirt', 'shirt', 'shirt'],
    price: price(790, 990),
    description: `“${album2}” turnesine özel tasarım. Arka yüzde turne şehirleri listesi baskılıdır.`,
    features: ['%100 pamuk', 'Oversize kesim', 'Ön ve arka baskı'],
    variants: [sizes()],
  })
  addProduct({
    brand: a.slug, category: 'kapusonlu', title: `${album2} Kapüşonlu Sweatshirt`, label: album2, sub: a.name, kinds: ['hoodie', 'hoodie', 'hoodie'],
    price: price(1390, 1890),
    description: `Kalın dokulu, içi şardonlu kapüşonlu sweatshirt. Göğüste “${album2}” işlemesi bulunur.`,
    features: ['%80 pamuk, %20 polyester', 'Kanguru cep', 'Ayarlanabilir kapüşon'],
    variants: [sizes(), { id: 'renk', name: 'Renk', options: [opt('siyah', 'Siyah'), opt('gri', 'Gri melanj')] }],
  })
  const [accName, accKind, accFeatures] = accessoryTypes[ai % accessoryTypes.length]
  addProduct({
    brand: a.slug, category: 'aksesuar', title: `${a.name} ${accName}`, label: a.name, kinds: [`acc-${accKind}`, `acc-${accKind}`, 'cover'],
    price: price(190, 690),
    description: `${a.name} hayranları için ${accName.toLocaleLowerCase('tr')}. Günlük kullanıma uygun, dayanıklı malzeme.`,
    features: accFeatures,
  })
  addProduct({
    brand: a.slug, category: 'poster', title: `${album1} Poster`, label: album1, kinds: ['poster', 'poster', 'cover'],
    price: price(240, 450),
    description: `“${album1}” albüm kapağından uyarlanan poster. Mat kuşe kâğıda yüksek çözünürlükte basılır.`,
    features: ['Mat kuşe kâğıt', 'Çerçeve dahil değildir', 'Rulo halinde gönderilir'],
    variants: [{ id: 'boyut', name: 'Boyut', options: [opt('50x70', '50 × 70 cm'), opt('70x100', '70 × 100 cm', 150)] }],
  })
  const month = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs'][ai % 5]
  const day = between(8, 27)
  addProduct({
    brand: a.slug, category: 'konser-bileti', title: `${a.name} — ${a.city} Konseri`, label: a.name, sub: `${day} ${month} 2027 · ${a.city}`, kinds: ['ticket', 'stage', 'cover'],
    price: price(850, 1450), isDigital: true,
    description: `${a.name}, ${day} ${month} 2027 akşamı ${a.venue}’nde! Biletler e-bilet olarak e-posta adresine gönderilir.`,
    features: [`Tarih: ${day} ${month} 2027`, `Mekân: ${a.venue}, ${a.city}`, 'Kapı açılış: 19.00 · Konser: 21.00', 'E-bilet (e-posta ile gönderilir)'],
    variants: [{ id: 'kategori', name: 'Bilet kategorisi', options: [opt('ayakta', 'Ayakta'), opt('tribun', 'Tribün', 300), opt('vip', 'VIP', 900, between(0, 8))] }],
  })
})

const audiobooks = [
  ['sesli-sayfa', 'Unutulan Şehir', 'Ece Yalın', 'Roman', 'Haritalardan silinmiş bir kasabaya dönen genç bir mimarın aile sırlarını çözme hikâyesi.'],
  ['sesli-sayfa', 'Kayıp Harita', 'Mert Aksoy', 'Macera', 'Dedesinden kalan eski bir haritanın peşine düşen üç arkadaşın Karadeniz yaylalarındaki yolculuğu.'],
  ['sesli-sayfa', 'Sabah Rutinleri', 'Selin Kaya', 'Kişisel gelişim', 'Güne daha sakin ve verimli başlamak için küçük, uygulanabilir alışkanlıklar.'],
  ['sesli-sayfa', 'Odak Sanatı', 'Burak Demir', 'Kişisel gelişim', 'Bildirimlerle dolu bir dünyada derin çalışmaya nasıl zaman ayrılır?'],
  ['sesli-sayfa', 'Sessiz Göl', 'Zeynep Arslan', 'Gerilim', 'Kış tatili için gidilen bir göl evinde, gece yarısı başlayan tuhaf olaylar.'],
  ['sesli-sayfa', 'Zamanın Dili', 'Okan Er', 'Deneme', 'Saatler, takvimler ve hatıralar üzerine kısa ve düşündürücü denemeler.'],
  ['sesli-sayfa', 'Yıldızlara Merdiven', 'Elif Tan', 'Bilimkurgu', 'Yörüngedeki ilk Türk istasyonunda geçen, merak uyandıran bir bilimkurgu romanı.'],
  ['sesli-sayfa', 'Mutfakta Kimya', 'Can Özer', 'Popüler bilim', 'Ekmeğin kabarmasından karamelin renginin değişmesine, mutfaktaki bilimin anlaşılır anlatımı.'],
  ['sesli-sayfa', 'Kısa Müzik Tarihi', 'Derya Uslu', 'Tarih', 'Taş devri flütlerinden akış platformlarına, müziğin insanlıkla birlikte değişen hikâyesi.'],
  ['sesli-sayfa', 'Rüzgârın Kızı', 'Aylin Çelik', 'Roman', 'Bir Ege adasında büyüyen ve rüzgâr sörfü şampiyonu olmak isteyen bir kızın hikâyesi.'],
  ['dinle-kitap', 'Çocuklar İçin Uzay', 'Ali Rıza Bal', 'Çocuk', 'Gezegenler, yıldızlar ve kara delikler; 7–12 yaş için eğlenceli bir uzay yolculuğu.'],
  ['dinle-kitap', 'Orman Kardeşler', 'Nehir Su', 'Çocuk', 'Ormanı yangından korumak için birlik olan hayvan dostların masalı.'],
  ['dinle-kitap', 'Gece Treni', 'Kaan Yıldız', 'Polisiye', 'Ankara–Kars ekspresinde kaybolan bir yolcu ve emekli bir komiserin soruşturması.'],
  ['dinle-kitap', 'Dijital Detoks', 'Pelin Ak', 'Kişisel gelişim', 'Ekran süresini azaltmak ve dikkatini geri kazanmak için 30 günlük plan.'],
  ['dinle-kitap', 'Eski İstanbul Hikâyeleri', 'Haluk Oral', 'Öykü', 'Tramvaylar, vapur iskeleleri ve mahalle kahvelerinden on iki öykü.'],
  ['dinle-kitap', 'Kod Yazan Kedi', 'İpek Ural', 'Çocuk', 'Bilgisayar başında uyuyakalan bir kedinin kodlamayı keşfettiği eğlenceli hikâye.'],
  ['dinle-kitap', 'Para ve Psikoloji', 'Tolga Kurt', 'Ekonomi', 'Harcama alışkanlıklarımızın arkasındaki duygular ve daha bilinçli kararlar.'],
  ['dinle-kitap', 'Mavi Defter', 'Sena Doğan', 'Roman', 'Bir sahafta bulunan mavi bir defterin, iki farklı kuşağı birbirine bağlaması.'],
  ['dinle-kitap', 'Dağların Sesi', 'Emre Yazıcı', 'Gezi', 'Kaçkarlardan Toroslara, dağ köylerinde geçen bir yılın notları.'],
  ['dinle-kitap', 'Beynin Ritmi', 'Ayşe Karaca', 'Popüler bilim', 'Müzik dinlerken beynimizde neler oluyor? Nörobilimden sade bir anlatım.'],
]
const narrators = ['Deniz Özkan', 'Berk Aydın', 'Melis Şen', 'Gökhan Ateş', 'Ceren Toprak', 'Umut Kılıç']
audiobooks.forEach(([pub, title, author, genre, summary]) => {
  const hours = between(3, 14)
  const mins = between(0, 59)
  addProduct({
    brand: pub, category: 'sesli-kitap', title, label: title, sub: author, kinds: ['book', 'book-player', 'cover'],
    color: pick(['#477d95', '#6b4f9a', '#b06239', '#2d6a4f', '#9d2f5c', '#3a5ba0', '#a2792c']),
    price: price(130, 300), isDigital: true, stock: 999,
    description: `${summary} Yazan: ${author}.`,
    features: [`Yazar: ${author}`, `Seslendiren: ${pick(narrators)}`, `Süre: ${hours} sa ${mins} dk`, `Tür: ${genre}`, 'Spotify uygulamasında dinlenir'],
  })
})

;[100, 250, 500, 1000].forEach((amount) => {
  addProduct({
    brand: 'spotify', category: 'hediye-karti', title: `Spotify Hediye Kartı ${amount} ₺`, label: `${amount} ₺`, kinds: ['gift', 'gift', 'gift'],
    color: '#1ed760', price: amount, isDigital: true, stock: 999,
    description: `${amount} ₺ değerinde dijital hediye kartı. Kod, sipariş sonrası e-posta adresine gönderilir; Premium üyelikte ve Mağaza alışverişlerinde kullanılabilir.`,
    features: ['Dijital kod (e-posta ile gönderilir)', 'Premium ve Mağaza’da geçerli', '12 ay kullanım süresi'],
  })
})

const planDefs = [
  ['bireysel', 'Premium Bireysel', 115, 1, '#1ED760', 'İlk 3 ay boyunca ücretsiz', 'Kendin için reklamsız müzik.', ['1 Premium hesap', 'Reklamsız müzik dinleme', 'Şarkıları indirip çevrimdışı dinle', 'Şarkıları istediğin sırayla çal', 'Yüksek ses kalitesi', 'İstediğin zaman iptal et']],
  ['duo', 'Premium Duo', 159, 2, '#FF946B', '', 'Aynı evde yaşayan iki kişi için.', ['2 Premium hesap', 'Reklamsız müzik dinleme', 'Şarkıları indirip çevrimdışı dinle', 'İkinize özel ortak çalma listesi', 'İstediğin zaman iptal et']],
  ['aile', 'Premium Aile', 199, 6, '#D39BFA', '', 'Aynı evde yaşayan en fazla 6 kişi için.', ['En fazla 6 Premium hesap', 'Müstehcen içerikleri engelleme', 'Aile üyelerine özel ortak çalma listesi', 'Çocuklar için ayrı uygulama', 'İstediğin zaman iptal et']],
  ['ogrenci', 'Premium Öğrenci', 60, 1, '#84EBD3', 'İlk 1 ay boyunca ücretsiz', 'Üniversite öğrencilerine özel indirim.', ['1 doğrulanmış Premium hesap', 'Akredite üniversite öğrencilerine özel fiyat', 'Reklamsız müzik dinleme', 'Şarkıları indirip çevrimdışı dinle', 'İstediğin zaman iptal et']],
]
const plans = planDefs.map(([slug, name, p, accounts, color, trial, tagline, features]) => {
  addProduct({
    brand: 'spotify', category: 'premium', title: `${name} (1 ay)`, label: name, kinds: ['premium'],
    color, price: p, isDigital: true, stock: 999,
    description: `${name} aboneliğinin 1 aylık ücreti. ${tagline} Satın alma sonrası hesabına tanımlanır.`,
    features,
  })
  return {
    id: `plan-${slug}`, slug, name, productId: products[products.length - 1].id, price: p, accounts, color, trial, tagline, features,
    terms: 'Deneme süresi yalnızca daha önce Premium denemeyen hesaplar içindir. Deneme bittiğinde aylık ücret alınır; istediğin zaman iptal edebilirsin. Bu bir ders projesidir, gerçek ödeme alınmaz.',
  }
})

// Etiketler: yeni (son 45 gün) ve çok satan (popülerlikte ilk %15)
const sortedPop = [...products].sort((a, b) => b.popularity - a.popularity)
const bestSellers = new Set(sortedPop.slice(0, Math.ceil(products.length * 0.15)).map((p) => p.id))
for (const p of products) {
  const ageDays = (TODAY.getTime() - new Date(p.createdAt).getTime()) / 864e5
  if (ageDays <= 45 && !p.tags.includes('yeni')) p.tags.push('yeni')
  if (bestSellers.has(p.id) && p.categoryId !== 'c-premium') p.tags.push('cok-satan')
}

// --- Kampanyalar (indirimli fiyat = fiyat × (1 − oran), eski fiyat saklanır) ---
const campaignDefs = [
  ['yilbasi-indirimi', 'Yılbaşı İndirimi', 'Merch ürünlerinde %20 indirim', 'Seçili tişört, kapüşonlu ve aksesuarlarda yılbaşına özel indirim. Stoklarla sınırlıdır.', 0.2, '#c81d4f', '2027-01-05T20:59:00Z', (p) => ['c-tisort', 'c-kapusonlu', 'c-aksesuar'].includes(p.categoryId) && Number(p.id.slice(1)) % 2 === 0],
  ['plak-gunleri', 'Plak Günleri', 'Plaklarda %15 indirim', 'Koleksiyonuna yeni plaklar eklemenin tam zamanı. Kampanya renkli baskılarda da geçerli.', 0.15, '#e8115b', '2027-01-31T20:59:00Z', (p) => p.categoryId === 'c-plak' && Number(p.id.slice(1)) % 3 !== 0],
  ['sesli-kitap-haftasi', 'Sesli Kitap Haftası', 'Sesli kitaplarda %25 indirim', 'Yolda, sporda ya da uyumadan önce: seçili sesli kitaplar bu hafta indirimde.', 0.25, '#477d95', '2027-01-15T20:59:00Z', (p) => p.categoryId === 'c-sesli-kitap' && Number(p.id.slice(1)) % 2 === 1],
  ['konser-sezonu', 'Konser Sezonu', 'Erken bilette %10 indirim', '2027 konser biletlerini erken al, %10 daha az öde.', 0.1, '#d84000', '2027-02-28T20:59:00Z', (p) => p.categoryId === 'c-konser-bileti'],
]
const campaigns = campaignDefs.map(([slug, title, subtitle, description, rate, color, endsAt, match]) => {
  const ids = []
  for (const p of products) {
    if (!match(p) || p.campaignIds.length) continue
    p.oldPrice = p.price
    p.price = Math.round((p.price * (1 - rate)) / 10) * 10 - 0.1 // ör. 1139,90
    p.campaignIds.push(`k-${slug}`)
    if (!p.tags.includes('indirim')) p.tags.push('indirim')
    ids.push(p.id)
  }
  return { id: `k-${slug}`, slug, title, subtitle, description, discountRate: rate, color, endsAt, banner: `/img/banner/${slug}.svg?c=${hex(color)}&c2=1f1f1f&l=${enc(title)}`, productIds: ids }
})

// Sayılar
for (const c of categories) c.productCount = products.filter((p) => p.categoryId === c.id).length
for (const b of brands) b.productCount = products.filter((p) => p.brandId === b.id).length

// --- Bannerlar ---
const featured = products.find((p) => p.tags.includes('on-siparis')) ?? products[1]
const banners = [
  { id: 'bn-1', title: `${featured.title.replace(' (Plak)', '')} plakta`, subtitle: `${featured.brandName} yeni albümüyle geliyor. Sınırlı renkli baskıyı kaçırma.`, cta: 'Ön sipariş ver', link: `/magaza/urun/${featured.id}`, color: '#3d1f5c', image: `/img/banner/bn-1.svg?c=8f5cf0&c2=1b0c2a`, placement: 'store' },
  { id: 'bn-2', title: 'Yılbaşı İndirimi başladı', subtitle: 'Tişört, kapüşonlu ve aksesuarlarda %20 indirim.', cta: 'İndirimleri gör', link: '/magaza/kampanya/yilbasi-indirimi', color: '#5c0f24', image: `/img/banner/bn-2.svg?c=c81d4f&c2=2a0610`, placement: 'store' },
  { id: 'bn-3', title: 'Sesli Kitap Haftası', subtitle: 'Seçili sesli kitaplarda %25 indirim. Dinlemeye hemen başla.', cta: 'Sesli kitaplara göz at', link: '/magaza/kampanya/sesli-kitap-haftasi', color: '#16323d', image: `/img/banner/bn-3.svg?c=477d95&c2=0b1a20`, placement: 'store' },
  { id: 'bn-4', title: 'Konser biletleri satışta', subtitle: '2027 konserlerinde erken bilet avantajı.', cta: 'Biletleri incele', link: '/magaza/kategori/konser-bileti', color: '#4a1a00', image: `/img/banner/bn-4.svg?c=d84000&c2=1f0a00`, placement: 'store' },
  { id: 'bn-5', title: 'Spotify Mağaza', subtitle: 'Plaklar, merch, sesli kitaplar ve konser biletleri tek yerde.', cta: 'Mağazayı keşfet', link: '/magaza', color: '#0d3b22', image: `/img/banner/bn-5.svg?c=1ed760&c2=0a2414`, placement: 'home' },
]

// --- Yardım merkezi (özgün metinler) ---
const helpCategories = [
  { id: 'hesap', name: 'Hesap yardımı', description: 'Giriş, şifre ve profil ayarları', icon: 'user' },
  { id: 'odeme', name: 'Ödeme ve Premium', description: 'Planlar, faturalar ve ödeme yöntemleri', icon: 'card' },
  { id: 'siparis', name: 'Siparişler ve kargo', description: 'Sipariş takibi, teslimat ve kargo ücretleri', icon: 'box' },
  { id: 'iade', name: 'İade ve değişim', description: 'İade koşulları ve beden değişimi', icon: 'return' },
  { id: 'dijital', name: 'Dijital ürünler', description: 'Sesli kitap, e-bilet ve hediye kartları', icon: 'download' },
  { id: 'guvenlik', name: 'Güvenlik ve gizlilik', description: 'Hesap güvenliği ve verilerin', icon: 'shield' },
]
const help = [
  ['sifremi-unuttum', 'Şifremi unuttum', 'hesap', 'Şifreni birkaç adımda sıfırlayabilirsin.', [
    { type: 'p', text: 'Şifreni hatırlamıyorsan giriş sayfasındaki “Şifreni mi unuttun?” bağlantısını kullan.' },
    { type: 'ol', items: ['Giriş sayfasında “Şifreni mi unuttun?” bağlantısına tıkla.', 'Hesabına kayıtlı e-posta adresini yaz.', 'Gelen e-postadaki bağlantıyla yeni şifreni belirle.'] },
    { type: 'tip', text: 'E-posta birkaç dakika içinde gelmezse gereksiz (spam) klasörünü kontrol et.' },
  ], ['hesap-guvenligi', 'e-posta-degistirme']],
  ['e-posta-degistirme', 'E-posta adresimi değiştirme', 'hesap', 'Hesabına bağlı e-posta adresini profil sayfandan güncelleyebilirsin.', [
    { type: 'p', text: 'E-posta adresin hem giriş bilgin hem de sipariş bildirimlerinin gönderildiği adrestir.' },
    { type: 'ol', items: ['Hesabım > Profilim sayfasını aç.', 'Değişiklik için destek ekibimize yeni adresinle birlikte yaz.', 'Doğrulama e-postasındaki bağlantıya tıkla.'] },
    { type: 'p', text: 'Bu ders projesinde e-posta değişikliği yalnızca bilgilendirme amaçlı anlatılmıştır.' },
  ], ['sifremi-unuttum']],
  ['premium-plan-degistirme', 'Premium planımı değiştirme', 'odeme', 'Bireysel, Duo, Aile ve Öğrenci planları arasında geçiş yapabilirsin.', [
    { type: 'p', text: 'Plan değişikliği bir sonraki fatura döneminde geçerli olur. Kalan süren boşa gitmez.' },
    { type: 'ul', items: ['Bireysel → Duo/Aile: Davet ettiğin kişiler hemen Premium’a geçer.', 'Aile → Bireysel: Diğer üyeler dönem sonunda ücretsiz hesaba döner.', 'Öğrenci planı için öğrenci doğrulaması gerekir.'] },
  ], ['premium-iptal', 'odeme-yontemleri']],
  ['premium-iptal', 'Premium aboneliğimi iptal etme', 'odeme', 'Aboneliğini istediğin zaman iptal edebilirsin.', [
    { type: 'p', text: 'İptal ettiğinde Premium özellikleri fatura döneminin sonuna kadar kullanmaya devam edersin.' },
    { type: 'ol', items: ['Hesabım sayfasına git.', 'Premium planın altında “Planı iptal et” seçeneğine tıkla.', 'İptali onayla.'] },
    { type: 'tip', text: 'İndirdiğin şarkılar Premium bittiğinde çevrimdışı dinlenemez.' },
  ], ['premium-plan-degistirme']],
  ['odeme-yontemleri', 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', 'odeme', 'Kredi kartı, banka kartı ve hediye kartı ile ödeme yapabilirsin.', [
    { type: 'ul', items: ['Visa, Mastercard ve Troy logolu kredi/banka kartları', 'Spotify hediye kartları', 'Taksit seçenekleri (anlaşmalı kartlarda 3 ve 6 taksit)'] },
    { type: 'p', text: 'Kart bilgilerin saklanmaz. Bu ders projesinde ödeme adımı tamamen simüle edilir; gerçek tahsilat yapılmaz.' },
  ], ['fatura-ve-makbuz']],
  ['fatura-ve-makbuz', 'Faturamı nereden görürüm?', 'odeme', 'Sipariş faturaların Hesabım > Siparişlerim sayfasında.', [
    { type: 'p', text: 'Her siparişin detay sayfasında ödeme özeti ve fatura bilgileri bulunur.' },
    { type: 'p', text: 'Kurumsal fatura için sipariş sırasında adres başlığına şirket adını yazabilirsin.' },
  ], ['siparis-takibi']],
  ['siparis-takibi', 'Siparişimi nasıl takip ederim?', 'siparis', 'Siparişlerinin durumunu Hesabım > Siparişlerim sayfasından izleyebilirsin.', [
    { type: 'p', text: 'Siparişin şu aşamalardan geçer:' },
    { type: 'ol', items: ['Sipariş alındı', 'Hazırlanıyor', 'Kargoya verildi', 'Teslim edildi'] },
    { type: 'tip', text: 'Dijital ürünler (sesli kitap, e-bilet, hediye kartı) ödeme sonrası hemen e-posta ile gönderilir.' },
  ], ['kargo-sureleri', 'dijital-teslimat']],
  ['kargo-sureleri', 'Kargo süreleri ve ücretleri', 'siparis', 'Standart ve hızlı teslimat seçenekleri sunuyoruz.', [
    { type: 'ul', items: ['Standart teslimat: 2–4 iş günü, 750 ₺ ve üzeri siparişlerde ücretsiz (altında 49,90 ₺).', 'Hızlı teslimat: 1–2 iş günü, 89,90 ₺.', 'Ön sipariş ürünleri çıkış tarihinde kargolanır.'] },
  ], ['siparis-takibi', 'iade-kosullari']],
  ['iade-kosullari', 'İade nasıl yapılır?', 'iade', 'Fiziksel ürünleri teslimattan itibaren 14 gün içinde iade edebilirsin.', [
    { type: 'p', text: 'İade edilecek ürün kullanılmamış ve orijinal ambalajında olmalıdır.' },
    { type: 'ol', items: ['Hesabım > Siparişlerim sayfasından siparişini seç.', '“İade talebi oluştur” bağlantısına tıkla.', 'Ürünü sana gönderilen iade koduyla kargoya ver.'] },
    { type: 'tip', text: 'Açılmış plak, CD ve kasetlerde iade yalnızca üretim hatası durumunda kabul edilir.' },
  ], ['beden-degisimi', 'kargo-sureleri']],
  ['beden-degisimi', 'Beden değişimi yapabilir miyim?', 'iade', 'Tişört ve kapüşonlularda bir kez ücretsiz beden değişimi yapabilirsin.', [
    { type: 'p', text: 'Değişim talebini teslimattan sonraki 14 gün içinde oluşturmalısın. Yeni beden stokta yoksa ücret iadesi yapılır.' },
  ], ['iade-kosullari']],
  ['dijital-teslimat', 'Dijital ürünler nasıl teslim edilir?', 'dijital', 'Sesli kitap, e-bilet ve hediye kartları kargo gerektirmez.', [
    { type: 'ul', items: ['Sesli kitaplar ödemeden hemen sonra kitaplığına eklenir.', 'E-biletler QR kodlu PDF olarak e-posta ile gönderilir.', 'Hediye kartı kodları e-posta ile gelir.'] },
    { type: 'p', text: 'Sepetinde yalnızca dijital ürünler varsa ödeme sırasında kargo adımı “Dijital teslimat” olarak seçilir.' },
  ], ['hediye-karti-kullanma', 'konser-bileti']],
  ['hediye-karti-kullanma', 'Hediye kartımı nasıl kullanırım?', 'dijital', 'Hediye kartı kodunu Premium ödemesinde ya da Mağaza alışverişinde kullanabilirsin.', [
    { type: 'ol', items: ['Ödeme adımında “Hediye kartı kullan” seçeneğine tıkla.', 'Kartın üzerindeki 16 haneli kodu yaz.', 'Bakiyen sipariş tutarından düşülür.'] },
    { type: 'tip', text: 'Hediye kartları 12 ay boyunca geçerlidir ve nakde çevrilemez.' },
  ], ['dijital-teslimat']],
  ['konser-bileti', 'Konser biletimi başkasına devredebilir miyim?', 'dijital', 'E-biletler konserden 48 saat öncesine kadar devredilebilir.', [
    { type: 'p', text: 'Bilet devri için Siparişlerim sayfasındaki bilet satırında “Bileti devret” seçeneğini kullan. Devredilen bilet yeni sahibinin e-posta adresine gönderilir.' },
  ], ['dijital-teslimat']],
  ['hesap-guvenligi', 'Hesabımı nasıl güvende tutarım?', 'guvenlik', 'Güçlü bir şifre ve dikkatli kullanım hesabını korur.', [
    { type: 'ul', items: ['En az 8 karakterli, harf ve rakam içeren bir şifre kullan.', 'Aynı şifreyi başka sitelerde kullanma.', 'Ortak bilgisayarlarda işin bitince oturumu kapat.', 'Senden şifre isteyen e-postalara yanıt verme.'] },
  ], ['sifremi-unuttum', 'veri-gizliligi']],
  ['veri-gizliligi', 'Verilerim nasıl kullanılıyor?', 'guvenlik', 'Kişisel verilerin yalnızca hizmeti sunmak için işlenir.', [
    { type: 'p', text: 'Sepet, favori, adres ve sipariş bilgilerin hesabına bağlı olarak saklanır ve yalnızca sen erişebilirsin.' },
    { type: 'p', text: 'Ayrıntılar için Gizlilik Politikası sayfasını inceleyebilirsin.' },
  ], ['hesap-guvenligi']],
]
const helpArticles = help.map(([slug, title, category, summary, blocks, related]) => ({ slug, title, category, summary, blocks, related }))

const write = (name, data) => writeFileSync(join(OUT, `${name}.json`), JSON.stringify(data, null, 2) + '\n')
write('categories', categories)
write('brands', brands)
write('products', products)
write('campaigns', campaigns)
write('banners', banners)
write('plans', plans)
write('help-categories', helpCategories)
write('help-articles', helpArticles)

console.log(`Üretildi: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka, ${campaigns.length} kampanya, ${helpArticles.length} yardım makalesi`)
