// Katalog önbelleği: kategoriler, markalar ve son bakılan ürünler.
// Kategoriler/markalar birden çok bileşende (filtre paneli, menüler) kullanıldığı için bir kez çekilip burada tutulur.
import type { Brand, Category } from '~/types'

const RECENT_KEY = 'spn_recently_viewed'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const recentlyViewed = ref<string[]>([])

  const categoryBySlug = computed(() => new Map(categories.value.map((c) => [c.slug, c])))
  const brandBySlug = computed(() => new Map(brands.value.map((b) => [b.slug, b])))
  const artists = computed(() => brands.value.filter((b) => b.kind === 'artist'))

  async function ensureCategories() {
    if (categories.value.length) return categories.value
    categories.value = await useApi()<Category[]>('/api/categories')
    return categories.value
  }

  async function ensureBrands() {
    if (brands.value.length) return brands.value
    brands.value = await useApi()<Brand[]>('/api/brands')
    return brands.value
  }

  function loadRecentlyViewed() {
    if (!import.meta.client) return
    try {
      recentlyViewed.value = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') as string[]
    } catch {
      recentlyViewed.value = []
    }
  }

  function addRecentlyViewed(productId: string) {
    recentlyViewed.value = [productId, ...recentlyViewed.value.filter((id) => id !== productId)].slice(0, 12)
    if (import.meta.client) localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed.value))
  }

  return { categories, brands, recentlyViewed, categoryBySlug, brandBySlug, artists, ensureCategories, ensureBrands, loadRecentlyViewed, addRecentlyViewed }
})
