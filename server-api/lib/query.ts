// Ürün filtreleme, sıralama, sayfalama ve facet hesaplama.
import type { Request } from 'express'
import type { Facets, FacetItem, Paginated, Product, ProductList, ProductTag, SortKey } from '../../types'
import { SORT_KEYS } from '../../types/api'
import { brandById, brandBySlug, campaignBySlug, categoryById, categoryBySlug } from './data'
import { badParam, qBool, qEnum, qInt, qList, qNum, qStr } from './http'

const TAGS: readonly ProductTag[] = ['yeni', 'cok-satan', 'indirim', 'sinirli', 'imzali', 'on-siparis']

export interface ProductFilter {
  categories: string[] // kategori slug'ları
  brands: string[] // marka slug'ları
  campaign?: string
  q?: string
  ids: string[]
  tag?: ProductTag
  minPrice?: number
  maxPrice?: number
  inStock: boolean
}

export interface ListParams {
  filter: ProductFilter
  sort: SortKey
  page: number
  limit: number
}

// Türkçe karakterleri sadeleştirerek arama yapar ("şarkı" ≈ "sarki")
export function norm(s: string): string {
  return s
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export function parseListParams(req: Request, defaults: Partial<ProductFilter> = {}): ListParams {
  const tag = qStr(req, 'tag')
  if (tag !== undefined && !(TAGS as readonly string[]).includes(tag)) throw badParam('tag', `şunlardan biri olmalı: ${TAGS.join(', ')}`)
  const filter: ProductFilter = {
    categories: qList(req, 'category'),
    brands: qList(req, 'brand'),
    campaign: qStr(req, 'campaign'),
    q: qStr(req, 'q'),
    ids: qList(req, 'ids'),
    tag: tag as ProductTag | undefined,
    minPrice: qNum(req, 'minPrice'),
    maxPrice: qNum(req, 'maxPrice'),
    inStock: qBool(req, 'inStock'),
    ...defaults,
  }
  for (const slug of filter.categories) if (!categoryBySlug.has(slug)) throw badParam('category', `“${slug}” diye bir kategori yok`)
  for (const slug of filter.brands) if (!brandBySlug.has(slug)) throw badParam('brand', `“${slug}” diye bir marka yok`)
  if (filter.campaign && !campaignBySlug.has(filter.campaign)) throw badParam('campaign', `“${filter.campaign}” diye bir kampanya yok`)
  if (filter.minPrice !== undefined && filter.maxPrice !== undefined && filter.minPrice > filter.maxPrice) {
    throw badParam('minPrice', 'maxPrice değerinden büyük olamaz')
  }
  return {
    filter,
    sort: qEnum(req, 'sort', SORT_KEYS, 'onerilen'),
    page: qInt(req, 'page', { def: 1, min: 1, max: 1000 }),
    limit: qInt(req, 'limit', { def: 24, min: 1, max: 60 }),
  }
}

function matchesText(p: Product, q: string): boolean {
  const hay = norm(`${p.title} ${p.brandName} ${p.categoryName} ${p.description}`)
  return norm(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word))
}

// skip: facet hesaplarken ilgili filtreyi devre dışı bırakmak için
export function filterProducts(list: Product[], f: ProductFilter, skip: 'brands' | 'categories' | null = null): Product[] {
  const catIds = new Set(f.categories.map((s) => categoryBySlug.get(s)?.id))
  const brandIds = new Set(f.brands.map((s) => brandBySlug.get(s)?.id))
  const campaignId = f.campaign ? campaignBySlug.get(f.campaign)?.id : undefined
  const ids = new Set(f.ids)
  return list.filter(
    (p) =>
      (skip === 'categories' || catIds.size === 0 || catIds.has(p.categoryId)) &&
      (skip === 'brands' || brandIds.size === 0 || brandIds.has(p.brandId)) &&
      (!campaignId || p.campaignIds.includes(campaignId)) &&
      (ids.size === 0 || ids.has(p.id)) &&
      (!f.tag || p.tags.includes(f.tag)) &&
      (f.minPrice === undefined || p.price >= f.minPrice) &&
      (f.maxPrice === undefined || p.price <= f.maxPrice) &&
      (!f.inStock || p.stock > 0) &&
      (!f.q || matchesText(p, f.q)),
  )
}

export function sortProducts(list: Product[], sort: SortKey): Product[] {
  const out = [...list]
  const score = (p: Product) => p.popularity * 0.6 + p.rating * 80 + (p.tags.includes('yeni') ? 120 : 0)
  switch (sort) {
    case 'cok-satan':
      return out.sort((a, b) => b.popularity - a.popularity)
    case 'yeni':
      return out.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    case 'fiyat-artan':
      return out.sort((a, b) => a.price - b.price)
    case 'fiyat-azalan':
      return out.sort((a, b) => b.price - a.price)
    case 'puan':
      return out.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    default:
      return out.sort((a, b) => score(b) - score(a))
  }
}

export function paginate<T>(list: T[], page: number, limit: number): Paginated<T> {
  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit
  return { items: list.slice(start, start + limit), page, limit, total, totalPages }
}

function countBy(list: Product[], key: 'brandId' | 'categoryId'): FacetItem[] {
  const counts = new Map<string, number>()
  for (const p of list) counts.set(p[key], (counts.get(p[key]) ?? 0) + 1)
  const items: FacetItem[] = []
  for (const [id, count] of counts) {
    const ref = key === 'brandId' ? brandById.get(id) : categoryById.get(id)
    if (ref) items.push({ slug: ref.slug, name: ref.name, count })
  }
  return items.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'tr'))
}

export function computeFacets(all: Product[], f: ProductFilter): Facets {
  const withoutBrand = filterProducts(all, f, 'brands')
  const withoutCategory = filterProducts(all, f, 'categories')
  const priceBase = filterProducts(all, { ...f, minPrice: undefined, maxPrice: undefined })
  const prices = priceBase.map((p) => p.price)
  return {
    brands: countBy(withoutBrand, 'brandId'),
    categories: countBy(withoutCategory, 'categoryId'),
    priceRange: { min: prices.length ? Math.floor(Math.min(...prices)) : 0, max: prices.length ? Math.ceil(Math.max(...prices)) : 0 },
  }
}

export function listProducts(all: Product[], params: ListParams): ProductList {
  const filtered = sortProducts(filterProducts(all, params.filter), params.sort)
  return { ...paginate(filtered, params.page, params.limit), facets: computeFacets(all, params.filter) }
}
