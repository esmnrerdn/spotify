// Ürün kartlarındaki ortak eylemler (ProductGrid ve ProductShelf aynı mantığı kullanır).
import type { Product } from '~/types'

export function useProductActions() {
  const ui = useUiStore()
  const { addProduct } = useCart()
  const { isFavorite, toggle } = useFavorites()

  function onAddToCart(product: Product) {
    // Varyantlı ürünlerde önce seçim yapılsın diye hızlı önizleme açılır
    if (product.variants.length) ui.openQuickView(product.id)
    else addProduct(product)
  }

  return {
    isFavorite,
    onToggleFavorite: (p: Product) => toggle(p),
    onAddToCart,
    onQuickView: (p: Product) => ui.openQuickView(p.id),
  }
}
