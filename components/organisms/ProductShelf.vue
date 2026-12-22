<script setup lang="ts">
// Organism: ürün rafı (Shelf + ProductCard). Yüklenirken iskelet kartlar gösterir.
import type { Product } from '~/types'

withDefaults(defineProps<{ title: string; products: Product[]; to?: string; subtitle?: string; loading?: boolean }>(), {
  to: '', subtitle: '', loading: false,
})
const { isFavorite, onToggleFavorite, onAddToCart, onQuickView } = useProductActions()
</script>

<template>
  <OrganismsShelf v-if="loading || products.length" :title="title" :to="to" :subtitle="subtitle">
    <template v-if="loading">
      <div v-for="i in 6" :key="i" class="sk">
        <AtomsSkeleton height="auto" radius="6px" class="sk__img" />
        <AtomsSkeleton width="80%" height="14px" />
        <AtomsSkeleton width="50%" height="12px" />
      </div>
    </template>
    <MoleculesProductCard
      v-for="p in products"
      v-else
      :key="p.id"
      :product="p"
      :favorite="isFavorite(p.id)"
      @toggle-favorite="onToggleFavorite"
      @add-to-cart="onAddToCart"
      @quick-view="onQuickView"
    />
  </OrganismsShelf>
</template>

<style scoped>
.sk {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sk__img {
  aspect-ratio: 1;
}
</style>
