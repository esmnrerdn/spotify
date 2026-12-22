// Ürün verisi için useAsyncData sarmalayıcıları (SSR'da sunucuda çekilir, istemciye aktarılır).
import type { Product, ProductList } from '~/types'
import type { ApiQuery } from './useApi'

// Liste: params değiştiğinde (filtre, sıralama, sayfa) otomatik yeniden çeker.
export function useProductList(key: string, params: ComputedRef<ApiQuery>) {
  const api = useApi()
  return useAsyncData(key, () => api<ProductList>('/api/products', params.value), { watch: [params] })
}

export function useProduct(id: string) {
  const api = useApi()
  return useAsyncData(`product:${id}`, () => api<Product>(`/api/products/${encodeURIComponent(id)}`))
}

export function useSimilarProducts(id: string) {
  const api = useApi()
  return useAsyncData(`similar:${id}`, () => api<Product[]>(`/api/products/${encodeURIComponent(id)}/similar`, { limit: 10 }), { lazy: true })
}
