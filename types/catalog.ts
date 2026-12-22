// Katalog tipleri — Express API (server-api) ve ön yüz aynı tipleri kullanır.

export type CategoryIcon =
  | 'vinyl'
  | 'cd'
  | 'cassette'
  | 'shirt'
  | 'hoodie'
  | 'cap'
  | 'poster'
  | 'book'
  | 'ticket'
  | 'gift'
  | 'premium'

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  color: string
  icon: CategoryIcon
  productCount: number
}

export type BrandKind = 'artist' | 'publisher' | 'official'

export interface Brand {
  id: string
  slug: string
  name: string
  kind: BrandKind
  genre: string
  bio: string
  color: string
  monthlyListeners: number
  verified: boolean
  image: string
  banner: string
  productCount: number
}

export interface VariantOption {
  id: string
  label: string
  priceDiff: number
  stock: number
}

export interface ProductVariant {
  id: string
  name: string
  options: VariantOption[]
}

export type ProductTag = 'yeni' | 'cok-satan' | 'indirim' | 'sinirli' | 'imzali' | 'on-siparis'

export interface Product {
  id: string
  slug: string
  title: string
  brandId: string
  brandSlug: string
  brandName: string
  categoryId: string
  categorySlug: string
  categoryName: string
  price: number
  oldPrice: number | null
  images: string[]
  description: string
  features: string[]
  variants: ProductVariant[]
  rating: number
  reviewCount: number
  stock: number
  tags: ProductTag[]
  isDigital: boolean
  popularity: number
  createdAt: string
  campaignIds: string[]
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  discountRate: number
  color: string
  endsAt: string
  banner: string
  productIds: string[]
}

export type BannerPlacement = 'home' | 'store' | 'category'

export interface Banner {
  id: string
  title: string
  subtitle: string
  cta: string
  link: string
  color: string
  image: string
  placement: BannerPlacement
}

export interface Plan {
  id: string
  slug: string
  name: string
  productId: string
  price: number
  accounts: number
  color: string
  trial: string
  tagline: string
  features: string[]
  terms: string
}

export type HelpBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'tip'; text: string }

export interface HelpArticle {
  slug: string
  title: string
  category: string
  summary: string
  blocks: HelpBlock[]
  related: string[]
}

export interface HelpCategory {
  id: string
  name: string
  description: string
  icon: string
}

export type HelpArticleSummary = Omit<HelpArticle, 'blocks' | 'related'>

export interface HelpIndex {
  categories: HelpCategory[]
  articles: HelpArticleSummary[]
}

export interface HelpArticleDetail {
  article: HelpArticle
  category: HelpCategory
  related: HelpArticleSummary[]
}

export type SuggestionType = 'product' | 'brand' | 'category'

export interface SearchSuggestion {
  type: SuggestionType
  id: string
  label: string
  sublabel: string
  link: string
  image: string
}

export interface SearchResult {
  query: string
  products: import('./api').ProductList<Product>
  brands: Brand[]
  categories: Category[]
}
