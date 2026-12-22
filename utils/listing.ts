// Ürün listeleme sayfalarında filtre durumu URL'de tutulur (paylaşılabilir, geri tuşuyla çalışır).
// ?marka=a,b&kategori=x&min=100&max=900&stok=1&sirala=yeni&sayfa=2
import type { LocationQuery, LocationQueryRaw } from 'vue-router'
import { SORT_KEYS, type ListingFilters, type SortKey } from '~/types'

export const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: 'onerilen', label: 'Önerilen' },
  { value: 'cok-satan', label: 'Çok satanlar' },
  { value: 'yeni', label: 'En yeniler' },
  { value: 'fiyat-artan', label: 'Fiyat: düşükten yükseğe' },
  { value: 'fiyat-azalan', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'puan', label: 'En yüksek puan' },
]

const one = (v: LocationQuery[string]): string => (Array.isArray(v) ? (v[0] ?? '') : (v ?? '')) || ''
const list = (v: LocationQuery[string]): string[] => one(v).split(',').filter(Boolean)
const num = (v: LocationQuery[string]): number | null => {
  const n = Number(one(v))
  return one(v) !== '' && Number.isFinite(n) && n >= 0 ? n : null
}

export function parseListing(query: LocationQuery): ListingFilters {
  const sort = one(query.sirala)
  const page = Number(one(query.sayfa))
  return {
    brands: list(query.marka),
    categories: list(query.kategori),
    minPrice: num(query.min),
    maxPrice: num(query.max),
    inStock: one(query.stok) === '1',
    sort: (SORT_KEYS as readonly string[]).includes(sort) ? (sort as SortKey) : 'onerilen',
    page: Number.isInteger(page) && page > 0 ? page : 1,
  }
}

export function listingToQuery(f: ListingFilters, extra: LocationQueryRaw = {}): LocationQueryRaw {
  const q: LocationQueryRaw = { ...extra }
  if (f.brands.length) q.marka = f.brands.join(',')
  if (f.categories.length) q.kategori = f.categories.join(',')
  if (f.minPrice !== null) q.min = String(f.minPrice)
  if (f.maxPrice !== null) q.max = String(f.maxPrice)
  if (f.inStock) q.stok = '1'
  if (f.sort !== 'onerilen') q.sirala = f.sort
  if (f.page > 1) q.sayfa = String(f.page)
  return q
}

// API'ye gönderilecek parametreler (boş olanlar atlanır)
export function listingToApi(f: ListingFilters, fixed: Record<string, string> = {}, limit = 24): Record<string, string | number> {
  const p: Record<string, string | number> = { ...fixed, sort: f.sort, page: f.page, limit }
  if (f.brands.length) p.brand = f.brands.join(',')
  if (f.categories.length) p.category = f.categories.join(',')
  if (f.minPrice !== null) p.minPrice = f.minPrice
  if (f.maxPrice !== null) p.maxPrice = f.maxPrice
  if (f.inStock) p.inStock = 'true'
  return p
}

export function activeFilterCount(f: ListingFilters): number {
  return f.brands.length + f.categories.length + (f.minPrice !== null ? 1 : 0) + (f.maxPrice !== null ? 1 : 0) + (f.inStock ? 1 : 0)
}
