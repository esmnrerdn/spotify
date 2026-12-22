// Ödeme adımlarının sırası korunur: adres seçilmeden kargo, kargo seçilmeden ödeme adımına geçilemez.
export default defineNuxtRouteMiddleware((to) => {
  const checkout = useCheckoutStore()
  if (to.path === '/odeme' || to.path === '/odeme/') return navigateTo('/odeme/adres', { replace: true })
  if (to.path.startsWith('/odeme/kargo') && !checkout.canChooseShipping) return navigateTo('/odeme/adres')
  if (to.path.startsWith('/odeme/odeme') && !checkout.canPay) return navigateTo(checkout.canChooseShipping ? '/odeme/kargo' : '/odeme/adres')
})
