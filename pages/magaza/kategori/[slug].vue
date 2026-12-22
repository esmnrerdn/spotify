<script setup lang="ts">
// Kategori listeleme (SSR) — filtre, sıralama ve sayfalama URL'de tutulur.
import type { Category } from '~/types'

definePageMeta({ layout: 'player' })
const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const ui = useUiStore()

const { data: category, error: categoryError } = await useAsyncData(`category:${slug}`, () => api<Category>(`/api/categories/${encodeURIComponent(slug)}`))
if (categoryError.value) {
  const notFound = categoryError.value.statusCode === 404
  throw createError({ statusCode: notFound ? 404 : categoryError.value.statusCode, statusMessage: notFound ? 'Kategori bulunamadı' : categoryError.value.statusMessage, fatal: true })
}

const { filters, update, reset, activeCount } = useListingFilters()
const params = computed(() => listingToApi(filters.value, { category: slug }))
const { data: list, pending, error, refresh } = await useProductList(`category-products:${slug}`, params)

usePageSeo({
  title: () => category.value?.name ?? 'Kategori',
  description: () => `${category.value?.name ?? ''}: ${category.value?.description ?? ''} Spotify Mağaza’da ${list.value?.total ?? ''} ürün.`,
})

function goPage(page: number) {
  update({ page })
  document.getElementById('main')?.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div v-if="category" class="cat">
    <header class="cat__hero" :style="{ '--c': category.color }">
      <MoleculesBreadcrumb :items="[{ label: 'Mağaza', to: '/magaza' }, { label: category.name }]" />
      <h1>{{ category.name }}</h1>
      <p>{{ category.description }}</p>
    </header>

    <div class="cat__toolbar">
      <p class="cat__count" aria-live="polite">{{ list ? `${formatNumber(list.total)} ürün` : '' }}</p>
      <div class="cat__tools">
        <AtomsButton variant="dark" size="sm" class="cat__filter-btn" @click="ui.openDrawer('filterPanel')">
          <AtomsIcon name="filter" :size="16" /> Filtrele<span v-if="activeCount"> ({{ activeCount }})</span>
        </AtomsButton>
        <MoleculesSortSelect :model-value="filters.sort" @update:model-value="update({ sort: $event })" />
      </div>
    </div>

    <div class="cat__body">
      <OrganismsFilterSidebar class="cat__side" :facets="list?.facets ?? null" :filters="filters" :hide="['categories']" @update="update" @reset="reset" />
      <div class="cat__results">
        <MoleculesErrorState v-if="error" @retry="refresh()" />
        <template v-else>
          <OrganismsProductGrid :products="list?.items ?? []" :loading="pending && !list" />
          <MoleculesEmptyState
            v-if="list && !list.items.length && !pending"
            icon="filter"
            title="Bu filtrelerle ürün bulunamadı"
            text="Filtreleri azaltmayı ya da fiyat aralığını genişletmeyi dene."
          >
            <AtomsButton variant="white" @click="reset">Filtreleri temizle</AtomsButton>
          </MoleculesEmptyState>
          <MoleculesPagination v-if="list" :page="list.page" :total-pages="list.totalPages" @change="goPage" />
        </template>
      </div>
    </div>

    <OrganismsFilterPanel :facets="list?.facets ?? null" :filters="filters" :total="list?.total ?? 0" :hide="['categories']" @update="update" @reset="reset" />
  </div>
</template>

<style scoped>
.cat__hero {
  padding: 32px 24px 28px;
  background: linear-gradient(var(--c), color-mix(in srgb, var(--c) 35%, var(--bg-base)));
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.cat__hero h1 {
  font-size: clamp(40px, 7vw, 88px);
  letter-spacing: -0.04em;
  line-height: 1;
}
.cat__hero p {
  max-width: 560px;
  color: rgba(255, 255, 255, 0.85);
}
.cat__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 24px 8px;
  flex-wrap: wrap;
}
.cat__count {
  color: var(--text-sub);
  font-size: 14px;
}
.cat__tools {
  display: flex;
  gap: 12px;
  align-items: center;
}
.cat__filter-btn {
  display: none;
}
.cat__body {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 16px;
  padding: 0 12px 0 24px;
}
.cat__side {
  position: sticky;
  top: 0;
  align-self: start;
  padding-top: 8px;
}
@media (max-width: 1199px) {
  .cat__body {
    grid-template-columns: minmax(0, 1fr);
    padding: 0 12px;
  }
  .cat__side {
    display: none;
  }
  .cat__filter-btn {
    display: inline-flex;
  }
}
@media (max-width: 767px) {
  .cat__toolbar {
    padding: 16px 12px 4px;
  }
  .cat__hero {
    padding: 24px 16px;
  }
}
</style>
