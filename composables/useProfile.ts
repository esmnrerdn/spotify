// Kullanıcı profili (Firestore: users/{uid}).
import type { UserProfile } from '~/types'

export function useProfile() {
  const auth = useAuthStore()
  const profile = ref<UserProfile | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function load() {
    if (!auth.user) return
    loading.value = true
    error.value = null
    try {
      const { uid, email, displayName } = auth.user
      profile.value = (await useNuxtApp().$repo.getProfile(uid)) ?? {
        uid, email, displayName, phone: '', birthDate: '', country: 'TR', marketing: false, createdAt: new Date().toISOString(),
      }
    } catch {
      error.value = 'Profil bilgilerin yüklenemedi.'
    } finally {
      loading.value = false
    }
  }

  async function save(patch: Partial<UserProfile>) {
    if (!profile.value) return
    const next = { ...profile.value, ...patch }
    await useNuxtApp().$repo.saveProfile(next)
    profile.value = next
    if (patch.displayName) auth.setDisplayName(patch.displayName)
  }

  return { profile, loading, error, load, save }
}
