<script setup lang="ts">
// Mağaza ana sayfası (SSR) — banner, kampanya, kategori ve ürün rafları.
import type { Banner, Brand, Campaign, Product, ProductList } from '~/types'

definePageMeta({ layout: 'player' })
usePageSeo({
  title: 'Mağaza',
  description: 'Plaklar, sanatçı merch ürünleri, sesli kitaplar, konser biletleri ve hediye kartları Spotify Mağaza’da.',
})

const api = useApi()
const catalog = useCatalogStore()
const { data, pending, error, refresh } = await useAsyncData('store-home', async () => {
  const [banners, campaigns, categories, artists, newest, bestsellers, audiobooks, picks] = await Promise.all([
    api<Banner[]>('/api/banners', { placement: 'store' }),
    api<Campaign[]>('/api/campaigns'),
    catalog.ensureCategories(),
    api<Brand[]>('/api/brands', { kind: 'artist' }),
    api<ProductList>('/api/products', { sort: 'yeni', limit: 12 }),
    api<ProductList>('/api/products', { sort: 'cok-satan', limit: 12 }),
    api<ProductList>('/api/products', { category: 'sesli-kitap', limit: 12 }),
    api<Product[]>('/api/recommendations', { limit: 12 }),
  ])
  return { banners, campaigns, categories, artists, newest: newest.items, bestsellers: bestsellers.items, audiobooks: audiobooks.items, picks }
})

// Son bakılan ürünler (yalnızca tarayıcıda; localStorage'dan)
const recentIds = computed(() => catalog.recentlyViewed.join(','))
const { data: recent } = useAsyncData('store-recent', () => (recentIds.value ? api<ProductList>('/api/products', { ids: recentIds.value, limit: 12 }) : Promise.resolve(null)), {
  server: false,
  watch: [recentIds],
})
const recentItems = computed(() => {
  const order = new Map(catalog.recentlyViewed.map((id, i) => [id, i]))
  return [...(recent.value?.items ?? [])].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0))
})

const chips = [
  { to: '/magaza', label: 'Tümü' },
  { to: '/magaza/kategori/plak', label: 'Plak' },
  { to: '/magaza/kategori/tisort', label: 'Merch' },
  { to: '/magaza/kategori/sesli-kitap', label: 'Sesli kitap' },
  { to: '/magaza/kategori/konser-bileti', label: 'Konser' },
  { to: '/magaza/kategori/hediye-karti', label: 'Hediye kartı' },
]
</script>

<template>
  <div class="store">
    <nav class="store__chips" aria-label="Hızlı kategoriler">
      <NuxtLink v-for="c in chips" :key="c.to" :to="c.to" class="chip" exact-active-class="is-on">{{ c.label }}</NuxtLink>
    </nav>

    <MoleculesErrorState v-if="error" class="store__error" @retry="refresh()" />

    <template v-else-if="pending && !data">
      <div class="store__sk"><AtomsSkeleton height="300px" radius="8px" /></div>
      <OrganismsProductShelf title="Yeni çıkanlar" :products="[]" loading />
      <OrganismsProductShelf title="Çok satanlar" :products="[]" loading />
    </template>

    <!-- Ekranın altındaki raflar görünür olunca etkinleşir (hydrate-on-visible): ilk açılışta daha az JavaScript çalışır -->
    <template v-else-if="data">
      <h1 class="sr-only">Spotify Mağaza</h1>
      <OrganismsHeroCarousel :banners="data.banners" />

      <OrganismsShelf v-if="data.campaigns.length" title="Kampanyalar" wide>
        <MoleculesCampaignCard v-for="k in data.campaigns" :key="k.id" :campaign="k" />
      </OrganismsShelf>

      <LazyOrganismsProductShelf hydrate-on-visible title="Yeni çıkanlar" to="/ara?sirala=yeni" :products="data.newest" />

      <LazyOrganismsShelf hydrate-on-visible title="Sanatçı mağazaları" subtitle="Sevdiğin sanatçıların resmî ürünleri">
        <MoleculesBrandCard v-for="b in data.artists" :key="b.id" :brand="b" />
      </LazyOrganismsShelf>

      <LazyOrganismsProductShelf hydrate-on-visible title="Çok satanlar" to="/ara?sirala=cok-satan" :products="data.bestsellers" />

      <section class="store__browse">
        <MoleculesShelfHeader title="Kategorilere göz at" to="/ara" link-text="Tümünü göster" />
        <div class="store__cats">
          <MoleculesCategoryCard v-for="c in data.categories" :key="c.id" :category="c" />
        </div>
      </section>

      <LazyOrganismsProductShelf hydrate-on-visible title="Sesli kitaplar" to="/magaza/kategori/sesli-kitap" :products="data.audiobooks" />
      <LazyOrganismsProductShelf hydrate-on-visible title="Senin için seçtiklerimiz" subtitle="Puanı yüksek ve çok sevilenler" :products="data.picks" />
      <OrganismsProductShelf v-if="recentItems.length" title="Son baktıkların" :products="recentItems" />
    </template>
  </div>
</template>

<style scoped>
.store {
  padding: 16px 12px 0;
  background: linear-gradient(var(--bg-elevated) 0, var(--bg-base) 260px);
  min-height: 100%;
}
.store__chips {
  display: flex;
  gap: 8px;
  padding: 0 12px 20px;
  overflow-x: auto;
  scrollbar-width: none;
}
.chip {
  flex: none;
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.07);
  font-size: 14px;
  transition: background-color 0.15s;
}
.chip:hover {
  background: rgba(255, 255, 255, 0.12);
}
.chip.is-on {
  background: var(--text);
  color: var(--bg);
}
.store__sk {
  padding: 0 12px 32px;
}
.store__error {
  margin: 0 12px;
}
.store__browse {
  margin-bottom: 32px;
}
.store__cats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  padding: 12px;
}
@media (max-width: 767px) {
  .store__cats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
}
</style>
