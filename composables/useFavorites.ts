// Favori ekle/çıkar (giriş yoksa giriş modalı açılır).
import type { Product } from '~/types'

export function useFavorites() {
  const favorites = useFavoritesStore()
  const ui = useUiStore()
  const { requireLogin } = useAuth()

  async function toggle(product: Pick<Product, 'id' | 'title'>) {
    if (!requireLogin('Favorilerine eklemek için giriş yap.')) return
    try {
      const added = await favorites.toggle(product.id)
      ui.pushToast(
        added
          ? { type: 'success', message: 'Favorilerine eklendi.', action: { label: 'Favorilerim', to: '/hesabim/favoriler' } }
          : { type: 'info', message: 'Favorilerinden çıkarıldı.' },
      )
    } catch {
      ui.pushToast({ type: 'error', message: 'Favoriler güncellenemedi.' })
    }
  }

  return { isFavorite: (id: string) => favorites.has(id), toggle, count: computed(() => favorites.count) }
}
