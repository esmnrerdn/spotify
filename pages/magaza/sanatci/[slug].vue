<script setup lang="ts">
// Marka / sanatçı mağazası sayfası (SSR).
import type { Brand, ProductList } from '~/types'

definePageMeta({ layout: 'player' })
const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const ui = useUiStore()

const { data: brand, error: brandError } = await useAsyncData(`brand:${slug}`, () => api<Brand>(`/api/brands/${encodeURIComponent(slug)}`))
if (brandError.value) {
  const notFound = brandError.value.statusCode === 404
  throw createError({ statusCode: notFound ? 404 : brandError.value.statusCode, statusMessage: notFound ? 'Sanatçı mağazası bulunamadı' : brandError.value.statusMessage, fatal: true })
}

const { data: popular } = await useAsyncData(`brand-popular:${slug}`, () => api<ProductList>('/api/products', { brand: slug, sort: 'cok-satan', limit: 8 }))
const { filters, update, reset } = useListingFilters()
const params = computed(() => listingToApi(filters.value, { brand: slug }))
const { data: list, pending, error, refresh } = await useProductList(`brand-products:${slug}`, params)

usePageSeo({
  title: () => `${brand.value?.name ?? ''} mağazası`,
  description: () => brand.value?.bio ?? '',
  image: () => brand.value?.image,
})
const kindLabel = computed(() => (brand.value?.kind === 'artist' ? 'Doğrulanmış sanatçı' : brand.value?.kind === 'publisher' ? 'Yayınevi' : 'Resmî mağaza'))

function goPage(page: number) {
  update({ page })
  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div v-if="brand" class="br">
    <header class="br__hero" :style="{ backgroundImage: `url(${brand.banner})`, '--c': brand.color }">
      <div class="br__hero-inner">
        <AtomsImage :src="brand.image" :alt="brand.name" rounded="full" shadow class="br__avatar" eager />
        <div>
          <p class="br__kind"><AtomsIcon name="verified" :size="20" class="br__verified" /> {{ kindLabel }}</p>
          <h1>{{ brand.name }}</h1>
          <p v-if="brand.monthlyListeners" class="br__listeners">{{ formatNumber(brand.monthlyListeners) }} aylık dinleyici</p>
        </div>
      </div>
    </header>

    <div class="br__actions">
      <AtomsButton size="lg" round aria-label="Mağaza ürünlerine git" @click="goPage(1)"><AtomsIcon name="cart" /></AtomsButton>
      <span class="br__genre">{{ brand.genre }} · {{ brand.productCount }} ürün</span>
    </div>

    <OrganismsProductShelf v-if="popular?.items.length" title="Popüler ürünler" :products="popular.items" />

    <section class="br__about">
      <h2>Hakkında</h2>
      <p>{{ brand.bio }}</p>
    </section>

    <section id="products" class="br__all">
      <div class="br__toolbar">
        <h2>Tüm ürünler</h2>
        <div class="br__tools">
          <AtomsButton variant="dark" size="sm" @click="ui.openDrawer('filterPanel')"><AtomsIcon name="filter" :size="16" /> Filtrele</AtomsButton>
          <MoleculesSortSelect :model-value="filters.sort" @update:model-value="update({ sort: $event })" />
        </div>
      </div>
      <MoleculesErrorState v-if="error" @retry="refresh()" />
      <template v-else>
        <OrganismsProductGrid :products="list?.items ?? []" :loading="pending && !list" :skeleton-count="8" />
        <MoleculesEmptyState v-if="list && !list.items.length && !pending" icon="filter" title="Ürün bulunamadı" text="Filtreleri temizleyip tekrar dene.">
          <AtomsButton variant="white" @click="reset">Filtreleri temizle</AtomsButton>
        </MoleculesEmptyState>
        <MoleculesPagination v-if="list" :page="list.page" :total-pages="list.totalPages" @change="goPage" />
      </template>
    </section>

    <OrganismsFilterPanel :facets="list?.facets ?? null" :filters="filters" :total="list?.total ?? 0" :hide="['brands']" @update="update" @reset="reset" />
  </div>
</template>

<style scoped>
.br__hero {
  min-height: 340px;
  display: flex;
  align-items: flex-end;
  background-size: cover;
  background-position: center;
  background-color: var(--c);
}
.br__hero-inner {
  width: 100%;
  display: flex;
  align-items: flex-end;
  gap: 24px;
  padding: 24px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
}
.br__avatar {
  width: 180px;
  flex: none;
}
.br__kind {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
}
.br__verified {
  color: #4cb3ff;
}
.br__hero h1 {
  font-size: clamp(40px, 7vw, 96px);
  letter-spacing: -0.04em;
  line-height: 1;
  margin: 6px 0 8px;
}
.br__listeners {
  font-size: 15px;
}
.br__actions {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
}
.br__genre {
  color: var(--text-sub);
  font-size: 14px;
}
.br__about {
  margin: 8px 24px 40px;
  padding: 24px;
  max-width: 720px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
}
.br__about h2,
.br__all h2 {
  font-size: 24px;
  letter-spacing: -0.02em;
}
.br__about p {
  margin-top: 10px;
  color: var(--text-sub);
  line-height: 1.7;
}
.br__all {
  padding: 0 12px;
}
.br__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 0 12px 12px;
}
.br__tools {
  display: flex;
  gap: 12px;
  align-items: center;
}
@media (max-width: 767px) {
  .br__hero {
    min-height: 260px;
  }
  .br__hero-inner {
    flex-direction: column;
    align-items: flex-start;
    padding: 16px;
  }
  .br__avatar {
    width: 120px;
  }
  .br__about {
    margin: 8px 12px 32px;
  }
}
</style>
