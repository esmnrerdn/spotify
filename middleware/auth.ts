// Giriş zorunlu sayfalar (hesap, ödeme). Giriş yoksa /giris'e yönlendirir ve dönüş adresini saklar.
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (!auth.user) {
    return navigateTo({ path: '/giris', query: { yonlendir: to.fullPath } })
  }
})
