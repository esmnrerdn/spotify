// Oturum başlatma (tarayıcıda).
// SSR sayfalarında hidrasyon uyuşmazlığı olmasın diye oturum kontrolü, sayfa TAMAMEN hidrasyona
// uğradıktan sonra (onNuxtReady) başlar. Böylece sunucu ve istemcinin ilk çizimi aynı olur;
// kullanıcı adı, sepet adedi gibi bilgiler hemen ardından güncellenir.
// (CSR sayfalarında middleware'ler auth.init()'i zaten daha önce çağırır.)
export default defineNuxtPlugin({
  name: 'session',
  setup(nuxtApp) {
    const auth = useAuthStore()
    const catalog = useCatalogStore()
    const ui = useUiStore()

    onNuxtReady(() => {
      catalog.loadRecentlyViewed()
      void auth.init()
    })

    // Sayfa değişince açık çekmece ve modalları kapat
    nuxtApp.hook('page:start', () => ui.closeAllOverlays())
  },
})
