// JSON veri dosyalarını bir kez okuyup bellekte tutar.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Banner, Brand, Campaign, Category, HelpArticle, HelpCategory, Plan, Product, SupportBlock, SupportCategory, SupportIndexEntry, MusicCatalog } from '../../types'

interface SupportData {
  categories: SupportCategory[]
  quickHelp: string[]
  index: SupportIndexEntry[]
  // İlgili makalelerde adı geçen ama içeriği/kategorisi olmayan başlıklar (ilk projedeki gibi "yakında eklenecek" sayfası açılır)
  extra: SupportIndexEntry[]
  articles: Record<string, { title: string; blocks: SupportBlock[]; related?: string[] }>
}

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')

function load<T>(name: string): T {
  return JSON.parse(readFileSync(join(DATA_DIR, `${name}.json`), 'utf8')) as T
}

export const db = {
  products: load<Product[]>('products'),
  categories: load<Category[]>('categories'),
  brands: load<Brand[]>('brands'),
  campaigns: load<Campaign[]>('campaigns'),
  banners: load<Banner[]>('banners'),
  plans: load<Plan[]>('plans'),
  helpCategories: load<HelpCategory[]>('help-categories'),
  helpArticles: load<HelpArticle[]>('help-articles'),
  support: load<SupportData>('support'),
  music: load<MusicCatalog>('music'),
}

export const productById = new Map(db.products.map((p) => [p.id, p]))
export const categoryBySlug = new Map(db.categories.map((c) => [c.slug, c]))
export const categoryById = new Map(db.categories.map((c) => [c.id, c]))
export const brandBySlug = new Map(db.brands.map((b) => [b.slug, b]))
export const brandById = new Map(db.brands.map((b) => [b.id, b]))
export const campaignBySlug = new Map(db.campaigns.map((k) => [k.slug, k]))
