<script setup lang="ts">
// Web Çalar tanıtım sayfası (CSR) — ilk projedeki sayfanın aynısı. Tam ekran, kendi üst çubuğu vardır.
definePageMeta({ layout: false })
usePageSeo({ title: 'Web Player', description: 'Spotify Web Player: popüler şarkılar, sanatçılar, albümler ve radyo.' })

const spotifyIcon = '/site/spotify-icon.png'

const songMedcezir = '/site/wp/song-medcezir.jpg'
const songAyna = '/site/wp/song-ayna.jpg'
const songVogue = '/site/wp/song-vogue.jpg'
const artSemicenk = '/site/wp/art-semicenk.jpg'
const artBlok3 = '/site/wp/art-blok3.jpg'
const artSimge = '/site/wp/art-simge.jpg'
const albManifesto = '/site/wp/alb-manifesto.jpg'
const albGeciyor = '/site/wp/alb-geciyor.jpg'
const albObsesif = '/site/wp/alb-obsesif.jpg'
const albVidrado = '/site/wp/alb-vidrado.jpg'
const radEzhel = '/site/wp/rad-ezhel.jpg'
const radAti242 = '/site/wp/rad-ati242.jpg'
const radSezen = '/site/wp/rad-sezen.jpg'
const radSemicenk = '/site/wp/rad-semicenk.jpg'
const albDivane = '/site/wp/alb-divane.jpg'
const albSonbahar = '/site/wp/alb-sonbahar.jpg'
const albNeon = '/site/wp/alb-neon.jpg'
const albAkkor = '/site/wp/alb-akkor.jpg'
const songAmor = '/site/wp/song-amor.jpg'
const songYinyang = '/site/wp/song-yinyang.jpg'
const songKirktan = '/site/wp/song-kirktan.jpg'
const songYavrum = '/site/wp/song-yavrum.jpg'
const artSezen = '/site/wp/art-sezen.jpg'
const artDedubluman = '/site/wp/art-dedubluman.jpg'
const artMabel = '/site/wp/art-mabel.jpg'
const artGulsen = '/site/wp/art-gulsen.jpg'
const auth = useAuthStore()
const query = ref('')
const searchInput = ref<HTMLInputElement | null>(null)

// Kapak ve sanatçı fotoğrafları yerine telifsiz renk geçişli yer tutucular kullanılıyor.
// Kendi görsellerini eklemek istersen her öğeye `img: '/images/...'` ekleyebilirsin.
interface Card {
  img?: string
  title?: string
  name?: string
  artist?: string
  explicit?: boolean
  bg: string
}
const songs: Card[] = [
  { img: songMedcezir, title: 'Medcezir', artist: 'BEGE, Aleina', bg: 'linear-gradient(135deg,#3a3a3a,#0d0d0d)' },
  { img: songAyna, title: 'AYNA', artist: 'Baneva', explicit: true, bg: 'linear-gradient(135deg,#2f4a63,#0b1a2a)' },
  { img: songVogue, title: 'VOGUE (feat. Tame Impala & FKA Twigs)', artist: 'Don Toliver, Tame Impala, FKA twigs, Teezo Touchdown', explicit: true, bg: 'linear-gradient(135deg,#f2f2f2,#bdbdbd)' },
  { img: songAmor, title: 'Amor', artist: 'Adamlar', bg: 'linear-gradient(135deg,#4a4a4a,#1c1c1c)' },
  { img: songYinyang, title: 'YIN YANG', artist: 'Motive', bg: 'linear-gradient(135deg,#4d5a3a,#141a10)' },
  { img: songKirktan, title: 'Kırktan Sonra', artist: 'İsmail Türüt', bg: 'linear-gradient(135deg,#7a5a3b,#20140a)' },
  { img: songYavrum, title: 'Yavrum Nerdesin - Arabesk Version', artist: 'Yasin Kaplan', bg: 'linear-gradient(135deg,#6b2a2a,#1a0808)' },
  { title: 'Kırgınım', artist: 'BLOK3', bg: 'linear-gradient(135deg,#2a3f6b,#080f1f)' },
  { title: 'Gücüm Kalmadı', artist: 'Burak Bulut, Merve Özbey', bg: 'linear-gradient(135deg,#8a6a2a,#221a08)' },
  { title: 'PIONEER', artist: 'KAVAK, BAKAN', explicit: true, bg: 'linear-gradient(135deg,#2a6b5a,#08201a)' },
  { title: 'Bu Bir Vedaymış', artist: 'Ebru Yaşar, Shawty', bg: 'linear-gradient(135deg,#6b2a5a,#1f0819)' },
  { title: 'Yalvarar', artist: 'Pınar Ay', bg: 'linear-gradient(135deg,#5b2c6f,#1a0c22)' },
]
const artists: Card[] = [
  { img: artSemicenk, name: 'Semicenk', bg: 'radial-gradient(circle at 50% 35%,#e6c9a8,#8a6a4a 55%,#3b2a1a)' },
  { img: artBlok3, name: 'BLOK3', bg: 'radial-gradient(circle at 50% 35%,#f5d0d8,#9b3a52 55%,#2a0c14)' },
  { img: artSimge, name: 'Simge', bg: 'radial-gradient(circle at 50% 35%,#ffb067,#b2441c 55%,#3a0f05)' },
  { img: artSezen, name: 'Sezen Aksu', bg: 'radial-gradient(circle at 50% 35%,#ececec,#7d7d7d 55%,#2a2a2a)' },
  { img: artDedubluman, name: 'Dedublüman', bg: 'radial-gradient(circle at 50% 35%,#f2f2f2,#9a9a9a 55%,#2e2e2e)' },
  { img: artMabel, name: 'Mabel Matiz', bg: 'radial-gradient(circle at 50% 35%,#d9b48a,#8a5a30 55%,#2a160a)' },
  { img: artGulsen, name: 'Gülşen', bg: 'radial-gradient(circle at 50% 35%,#ffd9a8,#b0703a 55%,#3a1f0a)' },
  { name: 'Hande Yener', bg: 'radial-gradient(circle at 50% 35%,#f5c0e0,#a0306a 55%,#2a0a1c)' },
  { name: 'Yıldız Tilbe', bg: 'radial-gradient(circle at 50% 35%,#c9d6ff,#4a5fa8 55%,#101a3a)' },
  { name: 'Lvbel C5', bg: 'radial-gradient(circle at 50% 35%,#c8f5d0,#3a9b5a 55%,#0c2a14)' },
]
const albums: Card[] = [
  { img: albManifesto, title: 'Manifesto', artist: 'Ati242', bg: 'linear-gradient(135deg,#8a1c1c,#1a0505)' },
  { img: albGeciyor, title: 'Geçiyor Zaman', artist: 'Semicenk', bg: 'linear-gradient(135deg,#c9a46a,#3a2a10)' },
  { img: albObsesif, title: 'OBSESIF', artist: 'BLOK3', bg: 'linear-gradient(135deg,#1c1c1c,#5a5a5a)' },
  { img: albVidrado, title: 'Vidrado Em Você', artist: 'Dj Guuga, Mc Livinho', bg: 'linear-gradient(135deg,#e85a9a,#3a0a22)' },
  { img: albDivane, title: 'Divane', artist: 'Yaşar', bg: 'linear-gradient(135deg,#2a5a8a,#08172a)' },
  { img: albSonbahar, title: 'SONBAHAR', artist: 'Era7capone, Poizi, SNOW', bg: 'linear-gradient(135deg,#b0601c,#2a1205)' },
  { img: albNeon, title: 'NEON', artist: 'UZI', bg: 'linear-gradient(135deg,#222,#000)' },
  { img: albAkkor, title: 'AKKOR', artist: 'Melike Şahin', bg: 'linear-gradient(135deg,#eee,#555)' },
  { title: 'Aşkperest', artist: 'Yıldız Tilbe', bg: 'linear-gradient(135deg,#6b1a1a,#150404)' },
]
// Radyo kartları: orijinal tasarım (renkli kare, RADYO etiketi, büyük isim)
interface Radio {
  img?: string
  name: string
  with: string
  c: string
}
const radios: Radio[] = [
  { img: radEzhel, name: 'Ezhel', with: 'Motive, Ufo361, Ati242 ve daha fazlası ile', c: '#8fe0c4' },
  { img: radAti242, name: 'Ati242', with: 'UZI, BLOK3, Poizi ve daha fazlası ile', c: '#f59b42' },
  { img: radSezen, name: 'Sezen Aksu', with: 'Yalın, Gülden Karaböcek, Ahmet Kaya ve daha fazlası ile', c: '#f5a8c8' },
  { img: radSemicenk, name: 'Semicenk', with: 'BLOK3, Derya Bedavacı, Eypio ve daha fazlası ile', c: '#c3b4f5' },
  { name: 'Melike Şahin', with: 'Dedublüman, Mert Demir, Bengü ve daha fazlası ile', c: '#cdf564' },
  { name: 'BLOK3', with: 'Semicenk, Lvbel C5, Uzi ve daha fazlası ile', c: '#ffc864' },
]
interface Chart {
  top: string
  mid: string
  place: string
  title: string
  sub: string
  c1: string
  c2: string
  weekly?: boolean
}
const charts: Chart[] = [
  { top: 'En Popüler', mid: 'Şarkılar', place: 'GLOBAL', title: 'En Popüler Şarkılar Global', sub: 'Dünyada en çok dinlenen parçaların haftalık güncellemesi', c1: '#7f5af0', c2: '#3a1c8a', weekly: true },
  { top: 'En Popüler', mid: 'Şarkılar', place: 'TÜRKİYE', title: 'En Popüler Şarkılar Türkiye', sub: 'Türkiye\'de en çok dinlenen parçaların haftalık güncellemesi', c1: '#1db954', c2: '#0b5a28', weekly: true },
  { top: 'Top 50', mid: '', place: 'GLOBAL', title: 'Top 50 - Global', sub: 'Dünyada en çok dinlenen parçaların günlük güncellemesi', c1: '#4a90e2', c2: '#12305a' },
  { top: 'Top 50', mid: '', place: 'TÜRKİYE', title: 'Top 50 - Türkiye', sub: 'Türkiye\'de en çok dinlenen parçaların günlük güncellemesi', c1: '#e2364a', c2: '#5a0f18' },
]
interface FootLink {
  t: string
  u?: string
  to?: string
}
const footCols: { h: string; l: FootLink[] }[] = [
  { h: 'Şirket', l: [
    { t: 'Hakkında', u: 'https://www.spotify.com/tr/about-us/contact/' },
    { t: 'İş İlanları', u: 'https://www.lifeatspotify.com/' },
    { t: 'For the Record', u: 'https://newsroom.spotify.com/' },
  ] },
  { h: 'Topluluklar', l: [
    { t: 'Sanatçılar İçin', u: 'https://artists.spotify.com/' },
    { t: 'İçerik Üreticiler İçin', u: 'https://creators.spotify.com/' },
    { t: 'Yazarlar İçin', u: 'https://authors.spotify.com/' },
    { t: 'Geliştiriciler', u: 'https://developer.spotify.com/' },
    { t: 'Reklam', u: 'https://ads.spotify.com/' },
    { t: 'Yatırımcılar', u: 'https://investors.spotify.com/' },
    { t: 'Satıcılar', u: 'https://spotifyforvendors.com/' },
  ] },
  { h: 'Faydalı bağlantılar', l: [
    { t: 'Destek', to: '/destek' },
    { t: 'Ücretsiz Mobil Uygulama', to: '/ucretsiz' },
    { t: 'Ülkelere göre popüler', to: '/search' },
    { t: 'Popüler şarkı sözleri', to: '/search' },
    { t: 'Müziklerini içe aktar', to: '/destek/makale/calma-listelerini-spotify-a-aktarma' },
  ] },
  { h: 'Spotify Planları', l: [
    { t: 'Premium Bireysel', to: '/premium/bireysel' },
    { t: 'Premium Duo', to: '/' },
    { t: 'Premium Aile', to: '/premium/aile' },
    { t: 'Premium Öğrenci', to: '/premium/ogrenci' },
    { t: 'Spotify Free', to: '/ucretsiz' },
  ] },
]
const legal: FootLink[] = [
  { t: 'Yasal', u: 'https://www.spotify.com/tr/legal/' },
  { t: 'Güvenlik ve Gizlilik Merkezi', to: '/guvenlik-ve-gizlilik' },
  { t: 'Gizlilik Politikası', u: 'https://www.spotify.com/tr/legal/privacy-policy/' },
  { t: 'Tanımlama Bilgisi Ayarları', u: 'https://www.spotify.com/tr/legal/cookies-policy/' },
  { t: 'Reklamlar Hakkında', u: 'https://www.spotify.com/tr/legal/privacy-policy/' },
  { t: 'Erişilebilirlik', u: 'https://www.spotify.com/tr/accessibility/' },
]

const initials = (s: string): string => s.split(/[ ,(]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
// Arama: yazdıkça bu sayfadaki şarkı, sanatçı, albüm ve radyolarda süzer (Türkçe harf duyarlı)
const q = computed(() => query.value.trim().toLocaleLowerCase('tr'))
const has = (...xs: (string | undefined)[]): boolean => xs.some((x) => (x ?? '').toLocaleLowerCase('tr').includes(q.value))
const foundSongs = computed(() => (q.value ? songs.filter((s) => has(s.title, s.artist)) : []))
const foundArtists = computed(() => (q.value ? artists.filter((a) => has(a.name)) : []))
const foundAlbums = computed(() => (q.value ? albums.filter((a) => has(a.title, a.artist)) : []))
const foundRadios = computed(() => (q.value ? radios.filter((r) => has(r.name, r.with)) : []))
const nothingFound = computed(() => !foundSongs.value.length && !foundArtists.value.length && !foundAlbums.value.length && !foundRadios.value.length)
function search() {
  searchInput.value?.blur()
}

// Çalma listeleri: giriş yapan kullanıcı için tarayıcıda (localStorage) tutulur; misafir girişe yönlendirilir
interface MyPlaylist {
  id: string
  name: string
}
const myLists = ref<MyPlaylist[]>([])
const listKey = (): string => `wp-playlists:${auth.user?.uid ?? ''}`
function loadLists() {
  if (!import.meta.client || !auth.user) {
    myLists.value = []
    return
  }
  try {
    const raw = localStorage.getItem(listKey())
    const parsed: unknown = raw ? JSON.parse(raw) : []
    myLists.value = Array.isArray(parsed) ? (parsed as MyPlaylist[]) : []
  } catch {
    myLists.value = []
  }
}
function createPlaylist() {
  if (!auth.user) {
    void navigateTo({ path: '/giris', query: { yonlendir: '/web-player' } })
    return
  }
  myLists.value = [...myLists.value, { id: String(Date.now()), name: `Çalma Listem #${myLists.value.length + 1}` }]
  try {
    localStorage.setItem(listKey(), JSON.stringify(myLists.value))
  } catch {
    // depolama kapalıysa liste yalnızca bu oturumda kalır
  }
}
onMounted(loadLists)
watch(() => auth.user?.uid, loadLists)
function focusSearch() {
  searchInput.value?.focus()
}
// Sağ panel varsayılan olarak kapalı (orijinaldeki gibi ince şerit + ok)
const npOpen = ref(false)
// Raf kaydırma okları
function scrollRow(e: Event, dir: number) {
  const row = (e.currentTarget as HTMLElement).parentElement?.querySelector('.row')
  row?.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: 'smooth' })
}
</script>

<template>
  <div class="legacy wp">
    <!-- Üst çubuk -->
    <header class="top">
      <div class="left">
        <NuxtLink to="/web-player" class="logo" aria-label="Spotify"><img :src="spotifyIcon" alt="" /></NuxtLink>
        <NuxtLink to="/web-player" class="home" aria-label="Ana Sayfa">
          <svg viewBox="0 0 24 24"><path d="M13.5 1.515a3 3 0 0 0-3 0L3 5.845a2 2 0 0 0-1 1.732V21a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6h4v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7.577a2 2 0 0 0-1-1.732l-7.5-4.33z"/></svg>
        </NuxtLink>
        <form class="search" @submit.prevent="search">
          <svg class="mag" viewBox="0 0 24 24"><path d="M10.533 1.279c-5.18 0-9.407 4.14-9.407 9.279s4.226 9.279 9.407 9.279c2.234 0 4.29-.77 5.907-2.058l4.353 4.353a1 1 0 1 0 1.414-1.414l-4.344-4.344a9.157 9.157 0 0 0 2.077-5.816c0-5.14-4.226-9.28-9.407-9.28zm-7.407 9.279c0-4.006 3.302-7.28 7.407-7.28s7.407 3.274 7.407 7.28-3.302 7.279-7.407 7.279-7.407-3.273-7.407-7.28z"/></svg>
          <input ref="searchInput" v-model="query" type="text" placeholder="Ne çalmak istiyorsun?" />
          <span class="sep"></span>
          <NuxtLink to="/search" class="browse" aria-label="Göz at">
            <svg viewBox="0 0 24 24"><path d="M15 15.5c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"/><path d="M1.513 9.37A1 1 0 0 1 2.291 9h19.418a1 1 0 0 1 .979 1.208l-2.339 11a1 1 0 0 1-.978.792H4.63a1 1 0 0 1-.978-.792l-2.339-11a1 1 0 0 1 .201-.837zM3.525 11l1.913 9h13.123l1.913-9H3.525zM4 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4h-2V3H6v3H4V2z"/></svg>
          </NuxtLink>
        </form>
      </div>
      <nav class="right">
        <div class="links">
          <NuxtLink to="/premium/bireysel">Premium</NuxtLink>
          <NuxtLink to="/destek">Destek</NuxtLink>
          <NuxtLink to="/indir">İndir</NuxtLink>
        </div>
        <span class="vbar"></span>
        <NuxtLink to="/indir" class="install">
          <svg viewBox="0 0 16 16"><path d="M4.995 8.745a.75.75 0 0 1 1.06 0L7.25 9.939V4a.75.75 0 0 1 1.5 0v5.94l1.195-1.195a.75.75 0 1 1 1.06 1.06L8 12.811l-.528-.528a.945.945 0 0 1-.005-.005L4.995 9.805a.75.75 0 0 1 0-1.06z"/><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z"/></svg>
          Uygulamayı Yükle
        </NuxtLink>
        <!-- Giriş yapıldıysa hesap menüsü, yapılmadıysa Kaydol / Oturum aç -->
        <OrganismsUserMenu v-if="auth.user" />
        <template v-else>
          <NuxtLink to="/kayit" class="signup">Kaydol</NuxtLink>
          <NuxtLink to="/giris" class="login">Oturum aç</NuxtLink>
        </template>
      </nav>
    </header>

    <!-- Üç sütun -->
    <div class="main" :class="{ npc: !npOpen }">
      <aside class="lib panel">
        <div class="lib-head">
          <h2>Kitaplığın</h2>
          <button type="button" class="create" title="Çalma listesi veya klasör oluştur" @click="createPlaylist"><svg viewBox="0 0 16 16"><path d="M15.25 8a.75.75 0 0 1-.75.75H8.75v5.75a.75.75 0 0 1-1.5 0V8.75H1.5a.75.75 0 0 1 0-1.5h5.75V1.5a.75.75 0 0 1 1.5 0v5.75h5.75a.75.75 0 0 1 .75.75z"/></svg>Oluştur</button>
        </div>
        <div class="lib-scroll">
          <ul v-if="myLists.length" class="mylists">
            <li v-for="l in myLists" :key="l.id">
              <span class="ml-art"><svg viewBox="0 0 24 24"><path d="M6 3h15v15.167a3.5 3.5 0 1 1-3.5-3.5H19V5H8v13.167a3.5 3.5 0 1 1-3.5-3.5H6V3zm0 13.667H4.5a1.5 1.5 0 1 0 1.5 1.5v-1.5zm13 0h-1.5a1.5 1.5 0 1 0 1.5 1.5v-1.5z"/></svg></span>
              <span class="ml-text"><span class="ml-name">{{ l.name }}</span><span class="ml-sub">Çalma listesi • {{ auth.user?.displayName }}</span></span>
            </li>
          </ul>
          <section v-else class="promo">
            <h3>İlk çalma listeni oluştur</h3>
            <p>Çok kolay. Sana yardımcı olacağız</p>
            <button type="button" class="pill" @click="createPlaylist">Çalma listesi oluştur</button>
          </section>
          <section class="promo">
            <h3>Takip etmek isteyeceğin podcast'ler bulalım</h3>
            <p>Yeni bölümler yayınlandığında sana haber vereceğiz</p>
            <NuxtLink to="/search" class="pill">Podcast'lere göz at</NuxtLink>
          </section>
        </div>
        <div class="legal">
          <div class="legal-links">
            <template v-for="l in legal" :key="l.t"><NuxtLink v-if="l.to" :to="l.to">{{ l.t }}</NuxtLink><a v-else :href="l.u" target="_blank" rel="noopener">{{ l.t }}</a></template>
          </div>
          <a href="https://www.spotify.com/tr/legal/cookies-policy/" target="_blank" rel="noopener" class="cookies">Çerezler</a>
          <button class="lang">
            <svg viewBox="0 0 16 16"><path d="M8.152 16H8a8 8 0 1 1 .152 0zm-.41-14.202c-.226.168-.592.501-.958 1.023-.307.437-.613.995-.865 1.679h4.162a6.53 6.53 0 0 0-.865-1.68 4.7 4.7 0 0 0-.958-1.022c-.157-.116-.235-.15-.258-.16a.734.734 0 0 0-.258.16zm2.633 4.202H5.625a12.8 12.8 0 0 0-.112 2h4.974a12.8 12.8 0 0 0-.112-2zm-.29 3.5H5.915c.069.453.163.873.276 1.261h3.618a10 10 0 0 0 .276-1.261zm-.785 2.761H6.7c.258.672.56 1.218.862 1.648.366.522.732.855.958 1.023.157.116.235.15.258.16a.734.734 0 0 0 .258-.16c.226-.168.592-.501.958-1.023.302-.43.604-.976.862-1.648zm-4.94 0H2.393a6.52 6.52 0 0 0 3.477 3.354 7.88 7.88 0 0 1-.64-1.047 9.4 9.4 0 0 1-.83-2.307zM1.63 9.5h2.44a14.3 14.3 0 0 1-.077-2H1.53a6.5 6.5 0 0 0 .1 2zm-.075-3.5h2.465c.03-.708.12-1.375.258-2H2.393a6.47 6.47 0 0 0-.838 2zm4.315-4.354A6.52 6.52 0 0 0 2.393 4.5h1.837c.226-.86.506-1.63.83-2.307.2-.41.415-.76.64-1.047zm4.26 0c.225.287.44.637.64 1.047.324.677.604 1.447.83 2.307h1.837a6.52 6.52 0 0 0-3.307-3.354zM14.445 6h-2.465c-.138-.625-.228-1.292-.258-2h2.465a6.47 6.47 0 0 1 .258 2zm.025 1.5h-2.463a14.3 14.3 0 0 1-.077 2h2.44a6.5 6.5 0 0 0 .1-2zm-.77 3.5h-1.837a9.4 9.4 0 0 1-.83 2.307c-.2.41-.415.76-.64 1.047A6.52 6.52 0 0 0 13.7 11z"/></svg>
            Türkçe
          </button>
        </div>
      </aside>

      <main class="feed panel">
        <template v-if="q">
          <p v-if="nothingFound" class="noresult">“{{ query.trim() }}” için sonuç bulunamadı.<br /><span>Yazımı kontrol et veya başka bir arama yap.</span></p>
          <section v-if="foundSongs.length" class="shelf">
            <div class="shelf-head"><h2>Şarkılar</h2></div>
            <div class="grid">
              <div v-for="s in foundSongs" :key="s.title" class="card">
                <div class="art" :style="{ background: s.bg }"><img v-if="s.img" class="cover" :src="s.img" alt="" loading="lazy" /><span v-else class="ini">{{ initials(s.title ?? "") }}</span></div>
                <div class="title">{{ s.title }}</div>
                <div class="sub"><span v-if="s.explicit" class="e">E</span>{{ s.artist }}</div>
              </div>
            </div>
          </section>
          <section v-if="foundArtists.length" class="shelf">
            <div class="shelf-head"><h2>Sanatçılar</h2></div>
            <div class="grid">
              <div v-for="a in foundArtists" :key="a.name" class="card">
                <div class="art round" :style="{ background: a.bg }"><img v-if="a.img" class="cover" :src="a.img" alt="" loading="lazy" /><span v-else class="ini">{{ initials(a.name ?? "") }}</span></div>
                <div class="title">{{ a.name }}</div>
                <div class="sub">Sanatçı</div>
              </div>
            </div>
          </section>
          <section v-if="foundAlbums.length" class="shelf">
            <div class="shelf-head"><h2>Albümler</h2></div>
            <div class="grid">
              <div v-for="al in foundAlbums" :key="al.title" class="card">
                <div class="art" :style="{ background: al.bg }"><img v-if="al.img" class="cover" :src="al.img" alt="" loading="lazy" /><span v-else class="ini">{{ initials(al.title ?? "") }}</span></div>
                <div class="title">{{ al.title }}</div>
                <div class="sub">{{ al.artist }}</div>
              </div>
            </div>
          </section>
          <section v-if="foundRadios.length" class="shelf">
            <div class="shelf-head"><h2>Radyo</h2></div>
            <div class="grid">
              <div v-for="r in foundRadios" :key="r.name" class="card">
                <div class="art" :style="{ background: r.c }"><img v-if="r.img" class="cover" :src="r.img" alt="" loading="lazy" /><span v-else class="ini">{{ initials(r.name) }}</span></div>
                <div class="title">{{ r.name }} Radyo</div>
                <div class="sub">{{ r.with }}</div>
              </div>
            </div>
          </section>
        </template>
        <template v-else>
        <section class="shelf">
          <div class="shelf-head">
            <h2><NuxtLink to="/search">Popüler şarkılar</NuxtLink></h2>
            <NuxtLink to="/search" class="all">Tümünü göster</NuxtLink>
          </div>
          <div class="rowwrap"><button class="arr l" aria-label="Geri" @click="scrollRow($event, -1)"><svg viewBox="0 0 16 16"><path d="M11.03.47a.75.75 0 0 1 0 1.06L4.56 8l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.44 8 9.97.47a.75.75 0 0 1 1.06 0z"/></svg></button><button class="arr r" aria-label="İleri" @click="scrollRow($event, 1)"><svg viewBox="0 0 16 16"><path d="M4.97.47a.75.75 0 0 0 0 1.06L11.44 8l-6.47 6.47a.75.75 0 1 0 1.06 1.06L13.56 8 6.03.47a.75.75 0 0 0-1.06 0z"/></svg></button><div class="row">
            <div v-for="(s, i) in songs" :key="s.title" class="card">
              <div class="art" :style="{ background: s.bg }"><img v-if="s.img" class="cover" :src="s.img" alt="" :loading="i < 6 ? 'eager' : 'lazy'" :fetchpriority="i === 0 ? 'high' : undefined" /><span v-else class="ini">{{ initials(s.title ?? "") }}</span><NuxtLink to="/giris" class="play" aria-label="Çal"><svg viewBox="0 0 24 24"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg></NuxtLink></div>
              <div class="title">{{ s.title }}</div>
              <div class="sub"><span v-if="s.explicit" class="e">E</span>{{ s.artist }}</div>
            </div>
          </div></div>
        </section>
        <section class="shelf">
          <div class="shelf-head">
            <h2><NuxtLink to="/search">Popüler sanatçılar</NuxtLink></h2>
            <NuxtLink to="/search" class="all">Tümünü göster</NuxtLink>
          </div>
          <div class="rowwrap"><button class="arr l" aria-label="Geri" @click="scrollRow($event, -1)"><svg viewBox="0 0 16 16"><path d="M11.03.47a.75.75 0 0 1 0 1.06L4.56 8l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.44 8 9.97.47a.75.75 0 0 1 1.06 0z"/></svg></button><button class="arr r" aria-label="İleri" @click="scrollRow($event, 1)"><svg viewBox="0 0 16 16"><path d="M4.97.47a.75.75 0 0 0 0 1.06L11.44 8l-6.47 6.47a.75.75 0 1 0 1.06 1.06L13.56 8 6.03.47a.75.75 0 0 0-1.06 0z"/></svg></button><div class="row">
            <div v-for="a in artists" :key="a.name" class="card">
              <div class="art round" :style="{ background: a.bg }"><img v-if="a.img" class="cover" :src="a.img" alt="" loading="lazy" /><span v-else class="ini">{{ initials(a.name ?? "") }}</span><NuxtLink to="/giris" class="play" aria-label="Çal"><svg viewBox="0 0 24 24"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg></NuxtLink></div>
              <div class="title">{{ a.name }}</div>
              <div class="sub">Sanatçı</div>
            </div>
          </div></div>
        </section>
        <section class="shelf">
          <div class="shelf-head">
            <h2><NuxtLink to="/search">Popüler albümler ve single'lar</NuxtLink></h2>
            <NuxtLink to="/search" class="all">Tümünü göster</NuxtLink>
          </div>
          <div class="rowwrap"><button class="arr l" aria-label="Geri" @click="scrollRow($event, -1)"><svg viewBox="0 0 16 16"><path d="M11.03.47a.75.75 0 0 1 0 1.06L4.56 8l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.44 8 9.97.47a.75.75 0 0 1 1.06 0z"/></svg></button><button class="arr r" aria-label="İleri" @click="scrollRow($event, 1)"><svg viewBox="0 0 16 16"><path d="M4.97.47a.75.75 0 0 0 0 1.06L11.44 8l-6.47 6.47a.75.75 0 1 0 1.06 1.06L13.56 8 6.03.47a.75.75 0 0 0-1.06 0z"/></svg></button><div class="row">
            <div v-for="al in albums" :key="al.title" class="card">
              <div class="art" :style="{ background: al.bg }"><img v-if="al.img" class="cover" :src="al.img" alt="" loading="lazy" /><span v-else class="ini">{{ initials(al.title ?? "") }}</span><NuxtLink to="/giris" class="play" aria-label="Çal"><svg viewBox="0 0 24 24"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg></NuxtLink></div>
              <div class="title">{{ al.title }}</div>
              <div class="sub"><span v-if="al.explicit" class="e">E</span>{{ al.artist }}</div>
            </div>
          </div></div>
        </section>
        <section class="shelf">
          <div class="shelf-head">
            <h2><NuxtLink to="/search">Popüler radyo</NuxtLink></h2>
            <NuxtLink to="/search" class="all">Tümünü göster</NuxtLink>
          </div>
          <div class="rowwrap"><button class="arr l" aria-label="Geri" @click="scrollRow($event, -1)"><svg viewBox="0 0 16 16"><path d="M11.03.47a.75.75 0 0 1 0 1.06L4.56 8l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.44 8 9.97.47a.75.75 0 0 1 1.06 0z"/></svg></button><button class="arr r" aria-label="İleri" @click="scrollRow($event, 1)"><svg viewBox="0 0 16 16"><path d="M4.97.47a.75.75 0 0 0 0 1.06L11.44 8l-6.47 6.47a.75.75 0 1 0 1.06 1.06L13.56 8 6.03.47a.75.75 0 0 0-1.06 0z"/></svg></button><div class="row">
            <div v-for="r in radios" :key="r.name" class="card">
              <div class="art radio" :style="{ background: r.c }">
                <img v-if="r.img" class="cover" :src="r.img" :alt="r.name + ' radyo'" loading="lazy" />
                <template v-else>
                  <span class="r-tag"><i></i>RADYO</span>
                  <span class="r-name">{{ r.name }}</span>
                  <span class="r-disc"></span>
                </template>
                <NuxtLink to="/giris" class="play" aria-label="Çal"><svg viewBox="0 0 24 24"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg></NuxtLink>
              </div>
              <div class="sub">{{ r.with }}</div>
            </div>
          </div></div>
        </section>
        <section class="shelf">
          <div class="shelf-head">
            <h2><NuxtLink to="/search">Öne çıkan listeler</NuxtLink></h2>
            <NuxtLink to="/search" class="all">Tümünü göster</NuxtLink>
          </div>
          <div class="rowwrap"><button class="arr l" aria-label="Geri" @click="scrollRow($event, -1)"><svg viewBox="0 0 16 16"><path d="M11.03.47a.75.75 0 0 1 0 1.06L4.56 8l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.44 8 9.97.47a.75.75 0 0 1 1.06 0z"/></svg></button><button class="arr r" aria-label="İleri" @click="scrollRow($event, 1)"><svg viewBox="0 0 16 16"><path d="M4.97.47a.75.75 0 0 0 0 1.06L11.44 8l-6.47 6.47a.75.75 0 1 0 1.06 1.06L13.56 8 6.03.47a.75.75 0 0 0-1.06 0z"/></svg></button><div class="row">
            <div v-for="c in charts" :key="c.title" class="card">
              <div class="art chart" :style="{ background: `linear-gradient(160deg, ${c.c1}, ${c.c2})` }">
                <span class="c-txt"><b>{{ c.top }}</b><b v-if="c.mid">{{ c.mid }}</b></span>
                <span class="c-place">{{ c.place }}</span>
                <span v-if="c.weekly" class="c-week">Haftalık Müzik Listeleri</span>
                <NuxtLink to="/giris" class="play" aria-label="Çal"><svg viewBox="0 0 24 24"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg></NuxtLink>
              </div>
              <div class="sub">{{ c.sub }}</div>
            </div>
          </div></div>
        </section>
        </template>
        <footer class="ffoot">
          <div class="ff-top">
            <div class="ff-cols">
              <div v-for="col in footCols" :key="col.h" class="ff-col">
                <h3>{{ col.h }}</h3>
                <template v-for="l in col.l" :key="l.t"><NuxtLink v-if="l.to" :to="l.to">{{ l.t }}</NuxtLink><a v-else :href="l.u" target="_blank" rel="noopener">{{ l.t }}</a></template>
              </div>
            </div>
            <div class="ff-social">
              <a href="https://www.instagram.com/spotify/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 16 16"><path d="M8 1.44c2.136 0 2.389.009 3.233.047.78.036 1.203.166 1.485.276.348.128.663.332.921.598.266.258.47.573.599.921.11.282.24.706.275 1.485.039.844.047 1.097.047 3.233s-.008 2.389-.047 3.232c-.035.78-.166 1.204-.275 1.486a2.654 2.654 0 0 1-1.518 1.518c-.282.11-.706.24-1.486.275-.843.039-1.097.047-3.233.047s-2.39-.008-3.232-.047c-.78-.035-1.204-.165-1.486-.275a2.477 2.477 0 0 1-.921-.599 2.477 2.477 0 0 1-.599-.92c-.11-.282-.24-.706-.275-1.486-.038-.844-.047-1.096-.047-3.232s.009-2.39.047-3.233c.036-.78.166-1.203.275-1.485.129-.348.333-.663.599-.921a2.49 2.49 0 0 1 .92-.599c.283-.11.707-.24 1.487-.275.843-.038 1.096-.047 3.232-.047L8 1.441zm.001-1.442c-2.172 0-2.445.01-3.298.048-.852.039-1.433.174-1.942.372a3.919 3.919 0 0 0-1.417.923c-.407.4-.722.883-.923 1.417-.198.509-.333 1.09-.372 1.942C.01 5.555 0 5.827 0 8s.01 2.445.048 3.298c.039.852.174 1.433.372 1.942.2.534.516 1.017.923 1.417.4.407.883.722 1.417.923.509.198 1.09.333 1.942.372.853.039 1.126.048 3.298.048s2.445-.009 3.298-.048c.852-.039 1.433-.174 1.942-.372a4.09 4.09 0 0 0 2.34-2.34c.198-.509.333-1.09.372-1.942.039-.853.048-1.126.048-3.298s-.009-2.445-.048-3.298c-.039-.852-.174-1.433-.372-1.942a3.919 3.919 0 0 0-.923-1.417A3.914 3.914 0 0 0 13.24.42c-.51-.198-1.09-.333-1.942-.372C10.445.01 10.173 0 8 0z"/><path d="M8 3.892a4.108 4.108 0 1 0 0 8.216 4.108 4.108 0 0 0 0-8.216zm0 6.775a2.667 2.667 0 1 1 0-5.334 2.667 2.667 0 0 1 0 5.334zm4.27-5.977a.96.96 0 1 0 0-1.92.96.96 0 0 0 0 1.92z"/></svg></a>
              <a href="https://x.com/spotify" target="_blank" rel="noopener" aria-label="X"><svg viewBox="0 0 16 16"><path d="M9.294 6.928 14.357 1h-1.2L8.762 6.147 5.25 1H1.2l5.31 7.784L1.2 15h1.2l4.642-5.436L10.751 15h4.05L9.294 6.928zM7.651 8.852l-.538-.775L2.832 1.91h1.843l3.454 4.977.538.775 4.491 6.47h-1.843l-3.664-5.28z"/></svg></a>
              <a href="https://www.facebook.com/Spotify" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 16 16"><path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/></svg></a>
            </div>
          </div>
          <hr />
          <p class="ff-copy">© 2026 Spotify AB</p>
        </footer>
      </main>

      <aside class="np panel" :class="{ closed: !npOpen }">
        <button class="np-toggle" :aria-label="npOpen ? 'Paneli kapat' : 'Paneli aç'" @click="npOpen = !npOpen">
          <svg viewBox="0 0 16 16" :class="{ flip: npOpen }"><path d="M11.03.47a.75.75 0 0 1 0 1.06L4.56 8l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.44 8 9.97.47a.75.75 0 0 1 1.06 0z"/></svg>
        </button>
        <template v-if="npOpen">
          <h3>Çalacak bir şeyler bul</h3>
          <button class="ara" @click="focusSearch">Ara</button>
        </template>
      </aside>
    </div>

    <!-- Alt önizleme bandı -->
    <NuxtLink v-if="!auth.user" to="/kayit" class="banner">
      <div>
        <div class="b-title">Spotify Önizlemesi</div>
        <div class="b-text">Şarkı ve podcast'lere sınırsız erişim ve aralarda çıkan reklamlar için kaydol. Kredi kartına gerek yok.</div>
      </div>
      <span class="b-btn">Ücretsiz kaydol</span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.wp {
  height: 100vh; display: grid; grid-template-rows: 64px 1fr auto; grid-template-columns: minmax(0, 1fr); background: #000; color: #fff;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; overflow: hidden;
}
svg { fill: currentColor; }

/* Üst çubuk */
.top { display: flex; align-items: center; justify-content: space-between; padding: 0 8px 0 24px; gap: 16px; }
.left { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; }
.logo { margin-right: 16px; flex: none; }
.logo img { display: block; width: 32px; height: 32px; border-radius: 50%;  }
.home { width: 48px; height: 48px; flex: none; border-radius: 50%; background: #1f1f1f; display: grid; place-items: center; color: #fff; transition: transform .15s, background .15s; }
.home svg { width: 24px; height: 24px; }
.home:hover { transform: scale(1.04); background: #2a2a2a; }
.search { position: relative; min-width: 0; display: flex; align-items: center; height: 48px; width: 100%; max-width: 474px; background: #1f1f1f; border-radius: 500px; padding: 0 12px; border: 1px solid transparent; transition: background .15s, border-color .15s; }
.search:hover { background: #2a2a2a; border-color: #333; }
.search:focus-within { border: 2px solid #fff; }
.mag { width: 24px; height: 24px; color: #b3b3b3; flex: none; }
.search input { flex: 1; min-width: 0; background: none; border: none; outline: none; color: #fff; font-size: 16px; padding: 0 12px; }
.search input::placeholder { color: #b3b3b3; }
.sep { width: 1px; height: 24px; background: #7c7c7c; margin-right: 12px; }
.browse { color: #b3b3b3; display: grid; transition: color .15s, transform .15s; }
.browse svg { width: 24px; height: 24px; }
.browse:hover { color: #fff; transform: scale(1.04); }

.right { display: flex; align-items: center; flex: none; }
.links { display: flex; gap: 8px; padding-right: 8px; }
.links a { color: #b3b3b3; font-weight: 700; font-size: 16px; padding: 0 2px; transition: color .15s, transform .15s; }
.links a:hover { color: #fff; transform: scale(1.04); }
.vbar { width: 1px; height: 32px; background: #fff; margin: 0 24px 0 16px; }
.install { display: inline-flex; align-items: center; gap: 8px; color: #b3b3b3; font-weight: 700; font-size: 14px; margin-right: 24px; transition: color .15s, transform .15s; }
.install svg { width: 16px; height: 16px; }
.install:hover { color: #fff; transform: scale(1.04); }
.signup { color: #b3b3b3; font-weight: 700; font-size: 16px; padding: 8px 32px 8px 8px; transition: color .15s, transform .15s; }
.signup:hover { color: #fff; transform: scale(1.04); }
.login { background: #fff; color: #000; font-weight: 700; font-size: 16px; height: 48px; padding: 0 32px; border-radius: 500px; display: inline-flex; align-items: center; transition: transform .15s, background .15s; }
.login:hover { transform: scale(1.04); background: #f0f0f0; }

/* Ana düzen */
.main { display: grid; grid-template-columns: minmax(280px, 25%) minmax(0, 1fr) minmax(280px, 25%); gap: 8px; padding: 0 8px; min-height: 0; }
.panel { background: #121212; border-radius: 8px; min-height: 0; }

.lib { display: flex; flex-direction: column; overflow: hidden; }
.lib-head { display: flex; align-items: center; justify-content: space-between; padding: 16px 16px 8px 24px; }
.lib-head h2 { font-size: 16px; font-weight: 700; margin: 0; }
.create { display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 16px 0 12px; border-radius: 500px; background: #1f1f1f; color: #fff; font-weight: 700; font-size: 14px; transition: background .15s, transform .15s; }
.create svg { width: 16px; height: 16px; }
.create:hover { background: #2a2a2a; transform: scale(1.04); }
.lib-scroll { overflow-y: auto; padding: 8px 8px 0; flex: 1; min-height: 0; }
.promo { background: #1f1f1f; border-radius: 8px; padding: 16px 20px; margin: 8px 0 16px; }
.promo h3 { font-size: 16px; font-weight: 700; line-height: 1.5; margin: 0; }
.promo p { font-size: 14px; margin: 8px 0 20px; color: #fff; line-height: 1.45; }
.pill { display: inline-block; background: #fff; color: #000; font-weight: 700; font-size: 14px; padding: 8px 16px; border-radius: 500px; transition: transform .15s, background .15s; }
.pill:hover { transform: scale(1.04); background: #f0f0f0; }
button.pill, button.create { border: 0; font-family: inherit; cursor: pointer; }
.mylists { list-style: none; margin: 0; padding: 0; }
.mylists li { display: flex; align-items: center; gap: 12px; padding: 8px; border-radius: 6px; cursor: pointer; }
.mylists li:hover { background: #1f1f1f; }
.ml-art { width: 48px; height: 48px; flex-shrink: 0; border-radius: 4px; background: #282828; display: grid; place-items: center; }
.ml-art svg { width: 24px; height: 24px; fill: #b3b3b3; }
.ml-text { display: flex; flex-direction: column; min-width: 0; }
.ml-name { font-size: 16px; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ml-sub { font-size: 14px; color: #b3b3b3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
.noresult { text-align: center; font-size: 24px; font-weight: 700; margin: 80px 16px; }
.noresult span { display: inline-block; margin-top: 8px; font-size: 16px; font-weight: 400; color: #b3b3b3; }
.legal { padding: 24px 24px 32px; }
.legal-links { display: flex; flex-wrap: wrap; gap: 8px 16px; }
.legal-links a, .cookies { font-size: 11px; color: #b3b3b3; }
.legal-links a:hover, .cookies:hover { color: #fff; }
.cookies { display: inline-block; margin: 16px 0 32px; color: #fff; }
.lang { display: flex; align-items: center; gap: 4px; border: 1px solid #7c7c7c; border-radius: 500px; padding: 0 15px 0 11px; height: 32px; font-weight: 700; font-size: 14px; color: #fff; transition: transform .15s, border-color .15s; }
.lang svg { width: 16px; height: 16px; }
.lang:hover { transform: scale(1.04); border-color: #fff; }

/* Orta akış */
.feed { overflow-y: auto; padding: 16px 12px 24px; background: linear-gradient(#1f1f1f 0, #121212 240px); }
.shelf { margin-bottom: 24px; }
.shelf-head { display: flex; align-items: flex-end; justify-content: space-between; padding: 0 12px 4px; }
.shelf-head h2 { font-size: 24px; font-weight: 700; margin: 0; letter-spacing: -0.02em; }
.shelf-head h2 a:hover { text-decoration: underline; }
.all { color: #b3b3b3; font-size: 14px; font-weight: 700; }
.all:hover { text-decoration: underline; color: #fff; }
.row { display: grid; grid-auto-flow: column; grid-auto-columns: max(160px, calc(100% / 5.4)); overflow-x: auto; scrollbar-width: none; }
.row::-webkit-scrollbar { display: none; }
.card { padding: 12px; border-radius: 6px; cursor: pointer; transition: background .2s; min-width: 0; }
.card:hover { background: #1f1f1f; }
.art { position: relative; aspect-ratio: 1; border-radius: 6px; display: grid; place-items: center; margin-bottom: 8px; box-shadow: 0 8px 24px rgba(0,0,0,.5); }
.art.round { border-radius: 50%; }
.ini { font-size: 34px; font-weight: 800; color: rgba(255,255,255,.55); mix-blend-mode: overlay; }
.play { position: absolute; right: 8px; bottom: 8px; width: 48px; height: 48px; border-radius: 50%; background: #1ed760; color: #000; display: grid; place-items: center; box-shadow: 0 8px 8px rgba(0,0,0,.3); opacity: 0; transform: translateY(8px); transition: opacity .3s, transform .3s; }
.play svg { width: 24px; height: 24px; }
.card:hover .play { opacity: 1; transform: translateY(0); }
.play:hover { transform: scale(1.04) !important; background: #3be477; }
.title { font-size: 16px; color: #fff; line-height: 1.5; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.sub { font-size: 14px; color: #b3b3b3; line-height: 1.45; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.e { display: inline-grid; place-items: center; width: 16px; height: 16px; border-radius: 2px; background: #b3b3b3; color: #121212; font-size: 10.5px; font-weight: 700; margin-right: 4px; vertical-align: 1px; }

/* Sağ panel */
.np { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; padding: 24px; text-align: center; }
.np h3 { font-size: 24px; font-weight: 700; margin: 0; letter-spacing: -0.02em; }
.ara { background: #1ed760; color: #000; font-weight: 700; font-size: 14px; padding: 8px 18px; border-radius: 500px; transition: transform .15s, background .15s; }
.ara:hover { transform: scale(1.04); background: #3be477; }


.main.npc { grid-template-columns: minmax(280px, 25%) minmax(0, 1fr) 40px; }
.np { position: relative; }
.np.closed { padding: 0; }
.np-toggle { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; color: #b3b3b3; }
.np:not(.closed) .np-toggle { left: 20px; top: 20px; transform: none; }
.np-toggle:hover { color: #fff; background: #1f1f1f; }
.np-toggle svg { width: 16px; height: 16px; }
.np-toggle svg.flip { transform: rotate(180deg); }
.rowwrap { position: relative; }
.arr { position: absolute; top: 34%; z-index: 2; width: 32px; height: 32px; border-radius: 50%; background: #1f1f1f; color: #fff; display: grid; place-items: center; opacity: 0; transition: opacity .2s, background .15s; box-shadow: 0 4px 12px rgba(0,0,0,.5); }
.arr svg { width: 16px; height: 16px; }
.arr.l { left: 4px; } .arr.r { right: 4px; }
.rowwrap:hover .arr { opacity: 1; }
.arr:hover { background: #2a2a2a; }


.cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
/* Radyo kartları (orijinal CSS tasarım) */
.art.radio { overflow: hidden; place-items: stretch; display: block; }
.r-tag { position: absolute; left: 10px; top: 10px; display: flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 800; letter-spacing: .08em; color: #000; }
.r-tag i { width: 12px; height: 12px; border-radius: 50%; border: 2.5px solid #000; box-sizing: border-box; }
.r-name { position: absolute; left: 10px; right: 10px; bottom: 10px; font-size: clamp(20px, 2.2vw, 30px); font-weight: 800; line-height: 1; color: #000; letter-spacing: -0.03em; z-index: 1; }
.r-disc { position: absolute; right: -18%; top: 16%; width: 70%; aspect-ratio: 1; border-radius: 50%; background: repeating-radial-gradient(circle, rgba(0,0,0,.22) 0 2px, rgba(0,0,0,.1) 2px 6px); box-shadow: inset 0 0 0 10px rgba(0,0,0,.12); }
.r-disc::after { content: ''; position: absolute; inset: 40%; border-radius: 50%; background: rgba(255,255,255,.55); }
/* Liste kartları */
.art.chart { overflow: hidden; display: block; }
.c-txt { position: absolute; left: 12px; top: 12px; display: flex; flex-direction: column; font-size: clamp(18px, 2vw, 26px); line-height: 1.02; letter-spacing: -0.03em; }
.c-place { position: absolute; left: 12px; bottom: 30px; font-size: 12px; font-weight: 800; letter-spacing: .12em; }
.c-week { position: absolute; left: 12px; right: 8px; bottom: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 10px; font-weight: 700; color: rgba(255,255,255,.85); }
.art.chart::after { content: ''; position: absolute; right: -20%; bottom: -20%; width: 70%; aspect-ratio: 1; border-radius: 50%; background: rgba(255,255,255,.12); }

/* Akış içi alt bilgi */
.ffoot { padding: 40px 12px 24px; margin-top: 16px; border-top: 1px solid #292929; }
.ff-top { display: flex; justify-content: space-between; gap: 24px; }
.ff-cols { display: flex; flex-wrap: wrap; gap: 24px 40px; }
.ff-col { display: flex; flex-direction: column; gap: 8px; min-width: 130px; }
.ff-col h3 { font-size: 16px; font-weight: 700; margin: 0 0 4px; }
.ff-col a { color: #b3b3b3; font-size: 16px; line-height: 1.5; }
.ff-col a:hover { color: #fff; text-decoration: underline; }
.ff-social { display: flex; gap: 16px; align-self: flex-start; }
.ff-social a { width: 40px; height: 40px; border-radius: 50%; background: #292929; display: grid; place-items: center; color: #fff; transition: background .15s; }
.ff-social a:hover { background: #727272; }
.ff-social svg { width: 16px; height: 16px; }
.ffoot hr { border: none; border-top: 1px solid #292929; margin: 32px 0 24px; }
.ff-copy { color: #b3b3b3; font-size: 14px; margin: 0; }
@media (max-width: 720px) { .ff-top { flex-direction: column; } }

/* Alt bant */
.banner { margin: 8px; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 11px 24px 7px 15px; border-radius: 4px; background: linear-gradient(90deg, #af2896, #509bf5); color: #fff; }
.b-title { font-size: 14px; font-weight: 700; }
.b-text { font-size: 16px; font-weight: 400; margin-top: 2px; }
.b-btn { flex: none; background: #fff; color: #000; font-weight: 700; font-size: 16px; padding: 14px 32px; border-radius: 500px; transition: transform .15s; }
.banner:hover .b-btn { transform: scale(1.04); }

/* Dar ekranlar */
@media (max-width: 1100px) {
  .main, .main.npc { grid-template-columns: 280px minmax(0, 1fr); }
  .np { display: none; }
  .links, .vbar, .install { display: none; }
}
@media (max-width: 720px) {
  .main, .main.npc { grid-template-columns: minmax(0, 1fr); }
  .row { grid-auto-columns: 42%; }
  .arr { display: none; }
  .lib { display: none; }
  .top { padding: 0 8px; }
  .logo { margin-right: 4px; }
  .signup { display: none; }
  .login { padding: 0 16px; height: 40px; font-size: 14px; }
  .home { display: none; }
  .search { height: 40px; }
  .search { max-width: none; }
  .search .sep, .search .browse { display: none; }
  .b-text { font-size: 13px; }
  .banner { padding: 10px 12px; gap: 12px; }
  .b-btn { padding: 10px 16px; font-size: 14px; }
}
</style>
