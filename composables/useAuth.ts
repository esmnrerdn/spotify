// Auth store'u sayfa/bileşenlerde kullanmak için kısayollar.
export function useAuth() {
  const auth = useAuthStore()
  const ui = useUiStore()

  // Giriş yapılmamışsa giriş modalını açar ve false döner
  function requireLogin(reason = 'Devam etmek için giriş yap.'): boolean {
    if (auth.user) return true
    ui.openLoginModal(reason)
    return false
  }

  async function logout() {
    await auth.logout()
    ui.pushToast({ type: 'info', message: 'Oturumun kapatıldı.' })
    await navigateTo('/')
  }

  return {
    user: computed(() => auth.user),
    isLoggedIn: computed(() => auth.isLoggedIn),
    ready: computed(() => auth.ready),
    requireLogin,
    logout,
  }
}
