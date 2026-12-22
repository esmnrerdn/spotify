// Nuxt yapılandırması
// - routeRules: her sayfa grubunun render modu (SSR / SSG / CSR) burada seçilir.
//   Gerekçeler README.md > "Render stratejisi" tablosunda.
// - runtimeConfig: API adresi ve Firebase ayarları .env dosyasından okunur (repoya anahtar konmaz).
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false, // `npm install` sırasında Nuxt'un telemetri sorusu kurulumu bekletmesin

  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    typeCheck: false, // `npm run typecheck` ile ayrıca kontrol edilir
  },

  // Atomic Design klasörleri otomatik içe aktarılır: <AtomsButton>, <MoleculesSearchBar>, <OrganismsSiteHeader>
  components: [{ path: '~/components', pathPrefix: true }],

  pinia: { storesDirs: ['./stores/**'] },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s - Spotify',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#121212' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/site/spotify-icon.png' },
        { rel: 'apple-touch-icon', href: '/site/spotify-icon.png' },
        // Figtree ve Archivo yazı tipleri yalnızca onları kullanan düzenlerde yüklenir (composables/useSiteFonts.ts);
        // Mağaza (player) düzeni ve Web Player bu dış CSS'i beklemeden açılır.
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  runtimeConfig: {
    public: {
      siteUrl: 'http://localhost:3000',
      apiBase: 'http://localhost:3001', // NUXT_PUBLIC_API_BASE
      firebase: {
        apiKey: '', // NUXT_PUBLIC_FIREBASE_API_KEY
        authDomain: '', // NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN
        projectId: '', // NUXT_PUBLIC_FIREBASE_PROJECT_ID
        storageBucket: '', // NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET
        messagingSenderId: '', // NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
        appId: '', // NUXT_PUBLIC_FIREBASE_APP_ID
      },
    },
  },

  routeRules: {
    // SSR — SEO ve ilk yükleme hızı önemli, içerik API'den geliyor ve sık değişiyor
    '/': { ssr: true },
    '/premium/**': { ssr: true },
    '/magaza': { ssr: true },
    '/magaza/**': { ssr: true },
    '/ara': { ssr: true },
    '/destek': { ssr: true },
    '/guvenlik-ve-gizlilik': { prerender: true },
    '/destek/makale/guvenlik-ve-gizlilik-merkezi': { redirect: '/guvenlik-ve-gizlilik' },
    '/destek/**': { ssr: true },

    // SSG — içerik nadiren değişir, build sırasında statik HTML üretilir
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik': { prerender: true },
    '/iade-kosullari': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    '/indir': { prerender: true },
    '/ucretsiz': { prerender: true },

    // CSR — kullanıcıya özel, giriş gerektiren içerik; SEO gerekmez
    '/app': { ssr: false },
    '/search': { ssr: false },
    '/library': { ssr: false },
    '/playlist/**': { ssr: false },
    '/web-player': { ssr: false },
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/odeme/**': { ssr: false },
    '/siparis-onay/**': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifre-sifirla': { ssr: false },
  },

  nitro: {
    prerender: {
      crawlLinks: false, // yalnızca routeRules'ta prerender: true olan sayfalar statik üretilir
    },
  },

  vite: {
    build: {
      // En büyük parça Firestore SDK'sıdır (~560 kB) ve yalnızca Firebase yapılandırıldığında
      // dinamik olarak yüklenir (plugins/firebase.client.ts). Bu yüzden uyarı sınırı biraz yükseltildi.
      chunkSizeWarningLimit: 650,
    },
  },
  hooks: {
    // Firebase SDK (~700 KB) yalnızca .env doluysa dinamik yüklenir. Nuxt varsayılan olarak tüm dinamik parçaları
    // <link rel="prefetch"> ile önceden indirir; bu, demo modunda gereksiz indirme yapıp ilk açılışı yavaşlatıyordu.
    'build:manifest'(manifest) {
      for (const [key, chunk] of Object.entries(manifest)) {
        if (/firebase|services\//.test(key)) {
          chunk.prefetch = false
          chunk.preload = false
        }
      }
    },
  },
})
