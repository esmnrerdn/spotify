// Açık temayı yalnızca tema destekleyen düzenlerde (Mağaza: player, Hesabım: account) <html data-theme="light"> ile uygular.
const THEMED_LAYOUTS = new Set(['player', 'account'])

export default defineNuxtPlugin(() => {
  const { theme, loadTheme } = useTheme()
  const route = useRoute()

  function apply() {
    const layout = typeof route.meta.layout === 'string' ? route.meta.layout : 'default'
    const light = theme.value === 'light' && THEMED_LAYOUTS.has(layout)
    if (light) document.documentElement.dataset.theme = 'light'
    else delete document.documentElement.dataset.theme
  }

  // Kayıtlı seçim hidrasyondan sonra okunur (sunucu ve tarayıcının ilk çizimi aynı kalsın)
  onNuxtReady(() => {
    loadTheme()
    apply()
  })
  watch([theme, () => route.meta.layout], apply)
})
