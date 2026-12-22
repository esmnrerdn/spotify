// Favori ürünler (Firestore: favorites/{uid}). Favori eklemek için giriş gerekir.
import type { AppUser } from '~/types'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])
  const ownerUid = ref<string | null>(null)
  const set = computed(() => new Set(ids.value))
  const count = computed(() => ids.value.length)

  function has(productId: string): boolean {
    return set.value.has(productId)
  }

  // Yeni durumu döndürür (true = eklendi)
  async function toggle(productId: string): Promise<boolean> {
    if (!ownerUid.value) throw new Error('Favoriler için giriş gerekli')
    const added = !has(productId)
    const previous = ids.value
    ids.value = added ? [productId, ...ids.value] : ids.value.filter((id) => id !== productId)
    try {
      await useNuxtApp().$repo.saveFavorites(ownerUid.value, ids.value)
    } catch (err) {
      ids.value = previous // iyimser güncellemeyi geri al
      throw err
    }
    return added
  }

  async function syncForUser(user: AppUser | null) {
    ownerUid.value = user?.uid ?? null
    ids.value = user ? await useNuxtApp().$repo.getFavorites(user.uid) : []
  }

  return { ids, count, has, toggle, syncForUser }
})
