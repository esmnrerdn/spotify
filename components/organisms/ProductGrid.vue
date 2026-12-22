<script setup lang="ts">
// Organism: ürün ızgarası. Kart eylemlerini (favori, sepet, hızlı önizleme) yönetir.
import type { Product } from '~/types'

withDefaults(defineProps<{ products: Product[]; loading?: boolean; skeletonCount?: number }>(), { loading: false, skeletonCount: 12 })
const { isFavorite, onToggleFavorite, onAddToCart, onQuickView } = useProductActions()
</script>

<template>
  <div class="grid" :aria-busy="loading">
    <template v-if="loading">
      <div v-for="i in skeletonCount" :key="i" class="sk">
        <AtomsSkeleton height="auto" radius="6px" class="sk__img" />
        <AtomsSkeleton width="85%" height="14px" />
        <AtomsSkeleton width="55%" height="12px" />
        <AtomsSkeleton width="40%" height="14px" />
      </div>
    </template>
    <MoleculesProductCard
      v-for="(p, i) in products"
      v-else
      :key="p.id"
      :product="p"
      :eager="i < 4"
      :favorite="isFavorite(p.id)"
      @toggle-favorite="onToggleFavorite"
      @add-to-cart="onAddToCart"
      @quick-view="onQuickView"
    />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 4px 0;
}
.sk {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sk__img {
  aspect-ratio: 1;
}
@media (max-width: 767px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
