// Yalnızca misafirlerin göreceği sayfalar (giriş, kayıt, şifre sıfırlama). Girişliyse yönlendirir.
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (auth.user) {
    const target = typeof to.query.yonlendir === 'string' && to.query.yonlendir.startsWith('/') ? to.query.yonlendir : '/hesabim'
    return navigateTo(target)
  }
})
