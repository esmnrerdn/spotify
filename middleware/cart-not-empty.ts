// Ödeme adımları boş sepetle açılamaz.
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  await useAuthStore().init() // sepet, oturum kontrolüyle birlikte yüklenir
  if (useCartStore().isEmpty) {
    return navigateTo('/sepet')
  }
})
