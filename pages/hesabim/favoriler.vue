<script setup lang="ts">
// Favorilerim — favori ürün kimlikleri Firestore'dan, ürün bilgileri Express API'den.
import type { ProductList } from '~/types'

useHead({ title: 'Favorilerim' })
const favorites = useFavoritesStore()
const api = useApi()
const ids = computed(() => favorites.ids.join(','))
const { data, pending, error, refresh } = useAsyncData('my-favorites', () => (ids.value ? api<ProductList>('/api/products', { ids: ids.value, limit: 60 }) : Promise.resolve(null)), {
  server: false,
  watch: [ids],
})
const items = computed(() => {
  const order = new Map(favorites.ids.map((id, i) => [id, i]))
  return [...(data.value?.items ?? [])].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0))
})
</script>

<template>
  <section class="acc-page">
    <h1>Favorilerim <span v-if="favorites.count">({{ favorites.count }})</span></h1>
    <MoleculesEmptyState v-if="!favorites.count" icon="heart" title="Favori listen boş" text="Ürün kartlarındaki kalp simgesiyle beğendiğin ürünleri buraya ekleyebilirsin." action-label="Mağazaya göz at" action-to="/magaza" />
    <MoleculesErrorState v-else-if="error" @retry="refresh()" />
    <OrganismsProductGrid v-else :products="items" :loading="pending && !data" :skeleton-count="Math.min(favorites.count, 8)" />
  </section>
</template>

<style scoped>
.acc-page h1 {
  font-size: 32px;
  letter-spacing: -0.02em;
  margin-bottom: 20px;
}
.acc-page h1 span {
  color: var(--text-sub);
  font-weight: 400;
}
</style>
