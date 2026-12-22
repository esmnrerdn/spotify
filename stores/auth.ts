// Kimlik doğrulama durumu. Giriş/çıkış olunca sepet ve favoriler ilgili kullanıcıya göre yeniden yüklenir.
import type { AppUser, UserProfile } from '~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AppUser | null>(null)
  const ready = ref(false) // ilk oturum kontrolü + sepet/favori senkronu bitti mi?
  const isLoggedIn = computed(() => user.value !== null)

  let initPromise: Promise<void> | null = null
  const waiters: Array<() => void> = []
  const nextChange = () => new Promise<void>((resolve) => waiters.push(resolve))

  // Oturum dinleyicisini bir kez bağlar. Middleware'ler `await auth.init()` ile hazır olmayı bekler.
  function init(): Promise<void> {
    if (import.meta.server) return Promise.resolve()
    if (initPromise) return initPromise
    const { $auth } = useNuxtApp()
    initPromise = new Promise<void>((resolveInit) => {
      $auth.onChange(async (u) => {
        user.value = u
        try {
          await Promise.all([useCartStore().syncForUser(u), useFavoritesStore().syncForUser(u)])
        } catch {
          useUiStore().pushToast({ type: 'error', message: 'Hesap verilerin yüklenemedi. Firebase ayarlarını kontrol et.' })
        }
        ready.value = true
        resolveInit()
        waiters.splice(0).forEach((w) => w())
      })
    })
    return initPromise
  }

  async function login(email: string, password: string) {
    await init()
    const { $auth } = useNuxtApp()
    const changed = nextChange()
    await $auth.signIn(email.trim(), password)
    await changed
  }

  async function register(displayName: string, email: string, password: string, marketing: boolean, birthDate = '') {
    await init()
    const { $auth, $repo } = useNuxtApp()
    const changed = nextChange()
    const created = await $auth.signUp(displayName.trim(), email.trim(), password)
    await changed
    user.value = { ...created, displayName: displayName.trim() }
    const profile: UserProfile = {
      uid: created.uid, email: created.email, displayName: displayName.trim(), phone: '', birthDate, country: 'TR',
      marketing, createdAt: new Date().toISOString(),
    }
    // Firestore'a ulaşılamazsa setDoc hiç sonuçlanmaz; kayıt ekranı sonsuza kadar beklemesin
    try {
      await withTimeout($repo.saveProfile(profile))
    } catch {
      useUiStore().pushToast({ type: 'error', message: 'Hesabın açıldı ama profil bilgilerin kaydedilemedi.' })
    }
  }

  async function logout() {
    const { $auth } = useNuxtApp()
    const changed = nextChange()
    await $auth.signOut()
    await changed
  }

  async function resetPassword(email: string) {
    await useNuxtApp().$auth.resetPassword(email.trim())
  }

  function setDisplayName(name: string) {
    if (user.value) user.value = { ...user.value, displayName: name }
  }

  return { user, ready, isLoggedIn, init, login, register, logout, resetPassword, setDisplayName }
})
