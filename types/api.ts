// Express API yanıt sözleşmesi — tüm uçlar bu biçimde döner.

export type ApiErrorCode = 'NOT_FOUND' | 'INVALID_PARAM' | 'SERVER_ERROR'

export interface ApiSuccess<T> {
  success: true
  data: T
}

export interface ApiFailure {
  success: false
  error: {
    code: ApiErrorCode
    message: string
  }
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure

export interface Paginated<T> {
  items: T[]
  page: number
  limit: number
  total: number
  totalPages: number
}

export const SORT_KEYS = ['onerilen', 'cok-satan', 'yeni', 'fiyat-artan', 'fiyat-azalan', 'puan'] as const
export type SortKey = (typeof SORT_KEYS)[number]

export interface ProductQuery {
  category?: string
  brand?: string
  campaign?: string
  q?: string
  ids?: string
  tag?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  sort?: SortKey
  page?: number
  limit?: number
}

// Filtre panelindeki seçenekler (facet) — liste yanıtıyla birlikte gelir
export interface FacetItem {
  slug: string
  name: string
  count: number
}

export interface Facets {
  brands: FacetItem[]
  categories: FacetItem[]
  priceRange: { min: number; max: number }
}

export interface ProductList<T = import('./catalog').Product> extends Paginated<T> {
  facets: Facets
}

// Ürün listeleme sayfalarında URL query → ProductQuery dönüşümü için (ör. ?marka=x&sirala=yeni)
export interface ListingFilters {
  brands: string[]
  categories: string[]
  minPrice: number | null
  maxPrice: number | null
  inStock: boolean
  sort: SortKey
  page: number
}
