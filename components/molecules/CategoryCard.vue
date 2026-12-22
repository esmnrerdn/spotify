<script setup lang="ts">
// Molecule: renkli kategori kutusu (Spotify "Göz at" kutuları gibi).
import type { Category } from '~/types'
import type { IconName } from '~/components/atoms/Icon.vue'

const props = defineProps<{ category: Category }>()
const ICON: Record<Category['icon'], IconName> = {
  vinyl: 'disc', cd: 'disc', cassette: 'music', shirt: 'shirt', hoodie: 'shirt', cap: 'gift', poster: 'box',
  book: 'book', ticket: 'ticket', gift: 'gift', premium: 'music',
}
const icon = computed(() => ICON[props.category.icon])
</script>

<template>
  <NuxtLink :to="`/magaza/kategori/${category.slug}`" class="cc" :style="{ backgroundColor: category.color }">
    <h3 class="cc__name">{{ category.name }}</h3>
    <span class="cc__art" aria-hidden="true"><AtomsIcon :name="icon" :size="56" /></span>
  </NuxtLink>
</template>

<style scoped>
.cc {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  border-radius: var(--radius);
  overflow: hidden;
  padding: 16px;
  transition: transform 0.15s;
}
.cc:hover {
  transform: scale(1.02);
}
.cc__name {
  position: relative;
  z-index: 1;
  font-size: 22px;
  letter-spacing: -0.02em;
  max-width: 70%;
  line-height: 1.15;
}
.cc__art {
  position: absolute;
  right: -10px;
  bottom: -8px;
  width: 96px;
  height: 96px;
  display: grid;
  place-items: center;
  transform: rotate(25deg);
  border-radius: var(--radius-sm);
  background: rgba(0, 0, 0, 0.25);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  color: #fff;
}
@media (max-width: 767px) {
  .cc__name {
    font-size: 17px;
  }
}
</style>
