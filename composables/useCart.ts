// Ürünü (seçilen varyantlarla) sepet satırına çevirip sepete ekler.
import type { CartItem, Product } from '~/types'

export type VariantSelection = Record<string, string> // { beden: 'm', renk: 'siyah' }

export function lineFromProduct(product: Product, selection: VariantSelection): Omit<CartItem, 'quantity'> {
  const chosen = product.variants.flatMap((v) => v.options.filter((o) => o.id === selection[v.id]))
  const priceDiff = chosen.reduce((s, o) => s + o.priceDiff, 0)
  const stock = Math.min(product.stock, ...chosen.map((o) => o.stock))
  return {
    lineId: [product.id, ...product.variants.map((v) => selection[v.id] ?? '')].join('|'),
    productId: product.id,
    title: product.title,
    brandName: product.brandName,
    image: product.images[0] ?? '',
    variantLabel: chosen.map((o) => o.label).join(' · '),
    unitPrice: roundMoney(product.price + priceDiff),
    maxQuantity: Math.max(1, Math.min(10, stock)),
    isDigital: product.isDigital,
  }
}

export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()

  // Varyant eksikse veya stok yoksa false döner
  function addProduct(product: Product, selection: VariantSelection = {}, quantity = 1, openMiniCart = true): boolean {
    if (product.stock <= 0) {
      ui.pushToast({ type: 'error', message: 'Bu ürün şu anda stokta yok.' })
      return false
    }
    const missing = product.variants.find((v) => !selection[v.id])
    if (missing) {
      ui.pushToast({ type: 'info', message: `Lütfen ${missing.name.toLocaleLowerCase('tr')} seç.` })
      return false
    }
    cart.add(lineFromProduct(product, selection), quantity)
    if (openMiniCart) ui.openDrawer('miniCart')
    else ui.pushToast({ type: 'success', message: 'Sepetine eklendi.', action: { label: 'Sepete git', to: '/sepet' } })
    return true
  }

  return { cart, addProduct }
}
