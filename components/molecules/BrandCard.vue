<script setup lang="ts">
// Molecule: sanatçı / mağaza kartı (yuvarlak görsel).
import type { Brand } from '~/types'

defineProps<{ brand: Brand }>()
const kindLabel: Record<Brand['kind'], string> = { artist: 'Sanatçı mağazası', publisher: 'Yayınevi', official: 'Resmî mağaza' }
</script>

<template>
  <NuxtLink :to="`/magaza/sanatci/${brand.slug}`" class="bc">
    <AtomsImage :src="brand.image" :alt="brand.name" rounded="full" shadow />
    <h3 class="bc__name">{{ brand.name }}</h3>
    <p class="bc__kind">{{ kindLabel[brand.kind] }}</p>
  </NuxtLink>
</template>

<style scoped>
.bc {
  display: block;
  padding: 12px;
  border-radius: var(--radius-sm);
  transition: background-color 0.2s;
  min-width: 0;
}
.bc:hover {
  background: var(--bg-elevated);
}
.bc__name {
  margin-top: 10px;
  font-size: 16px;
  font-weight: 400;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bc__kind {
  font-size: 14px;
  color: var(--text-sub);
}
</style>
