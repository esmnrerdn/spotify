<script setup lang="ts">
// Arama sonuçları (SSR). Sorgu boşsa "Göz at" kategorileri ve tüm ürünler listelenir.
import type { SearchResult } from '~/types'

definePageMeta({ layout: 'player' })
const route = useRoute()
const api = useApi()
const ui = useUiStore()
const catalog = useCatalogStore()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))

const { filters, update, reset, activeCount } = useListingFilters(['q'])
const params = computed(() => ({ ...listingToApi(filters.value), q: q.value }))
const { data, pending, error, refresh } = await useAsyncData('search', () => api<SearchResult>('/api/search', params.value), { watch: [params] })
await useAsyncData('categories', () => catalog.ensureCategories())

usePageSeo({
  title: () => (q.value ? `“${q.value}” için arama sonuçları` : 'Ara ve göz at'),
  description: () => (q.value ? `Spotify Mağaza’da “${q.value}” için ${data.value?.products.total ?? 0} sonuç.` : 'Kategorilere göz at ya da plak, merch, sesli kitap ve biletler arasında ara.'),
})

function goPage(page: number) {
  update({ page })
  document.getElementById('main')?.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="search">
    <template v-if="!q">
      <section class="search__browse">
        <h1>Göz at</h1>
        <div class="search__cats">
          <MoleculesCategoryCard v-for="c in catalog.categories" :key="c.id" :category="c" />
        </div>
      </section>
    </template>
    <template v-else>
      <h1 class="search__title">“{{ q }}” için sonuçlar</h1>
      <section v-if="data?.brands.length" class="search__brands">
        <h2>Sanatçılar ve mağazalar</h2>
        <div class="search__brand-row">
          <MoleculesBrandCard v-for="b in data.brands" :key="b.id" :brand="b" />
        </div>
      </section>
      <nav v-if="data?.categories.length" class="search__chips" aria-label="Eşleşen kategoriler">
        <NuxtLink v-for="c in data.categories" :key="c.id" :to="`/magaza/kategori/${c.slug}`" class="chip">{{ c.name }}</NuxtLink>
      </nav>
    </template>

    <section class="search__products">
      <div class="search__toolbar">
        <h2>{{ q ? 'Ürünler' : 'Tüm ürünler' }} <span v-if="data">({{ formatNumber(data.products.total) }})</span></h2>
        <div class="search__tools">
          <AtomsButton variant="dark" size="sm" @click="ui.openDrawer('filterPanel')">
            <AtomsIcon name="filter" :size="16" /> Filtrele<span v-if="activeCount"> ({{ activeCount }})</span>
          </AtomsButton>
          <MoleculesSortSelect :model-value="filters.sort" @update:model-value="update({ sort: $event })" />
        </div>
      </div>
      <MoleculesErrorState v-if="error" @retry="refresh()" />
      <template v-else>
        <OrganismsProductGrid :products="data?.products.items ?? []" :loading="pending && !data" />
        <MoleculesEmptyState
          v-if="data && !data.products.items.length && !pending"
          icon="search"
          :title="q ? `“${q}” için sonuç bulunamadı` : 'Ürün bulunamadı'"
          text="Yazımı kontrol et, daha az kelime kullan ya da filtreleri temizle."
        >
          <AtomsButton v-if="activeCount" variant="white" @click="reset">Filtreleri temizle</AtomsButton>
          <AtomsButton v-else variant="white" to="/magaza">Mağazaya dön</AtomsButton>
        </MoleculesEmptyState>
        <MoleculesPagination v-if="data" :page="data.products.page" :total-pages="data.products.totalPages" @change="goPage" />
      </template>
    </section>
    <OrganismsFilterPanel :facets="data?.products.facets ?? null" :filters="filters" :total="data?.products.total ?? 0" @update="update" @reset="reset" />
  </div>
</template>

<style scoped>
.search {
  padding: 24px 12px 0;
}
.search h1,
.search__title {
  font-size: 28px;
  letter-spacing: -0.02em;
  padding: 0 12px 16px;
}
.search h2 {
  font-size: 22px;
  letter-spacing: -0.02em;
}
.search h2 span {
  color: var(--text-sub);
  font-weight: 400;
  font-size: 16px;
}
.search__cats {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  padding: 0 12px 40px;
}
.search__brands {
  padding: 0 12px 16px;
}
.search__brand-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
}
.search__chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding: 0 12px 20px;
}
.chip {
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  font-size: 14px;
}
.chip:hover {
  background: var(--bg-highlight);
}
.search__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 0 12px 12px;
}
.search__tools {
  display: flex;
  gap: 12px;
  align-items: center;
}
@media (max-width: 767px) {
  .search__cats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
}
</style>
