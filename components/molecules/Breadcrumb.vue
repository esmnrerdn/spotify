<script setup lang="ts">
// Molecule: sayfa yolu (Ana sayfa › Mağaza › Plak).
import type { BreadcrumbItem } from '~/types'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav class="crumbs" aria-label="Sayfa yolu">
    <ol>
      <li v-for="(item, i) in items" :key="item.label">
        <NuxtLink v-if="item.to && i < items.length - 1" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
        <AtomsIcon v-if="i < items.length - 1" name="chevron-right" :size="14" class="crumbs__sep" />
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.crumbs ol {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--text-sub);
}
.crumbs li {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.crumbs a:hover {
  color: var(--text);
  text-decoration: underline;
}
.crumbs [aria-current] {
  color: var(--text);
}
.crumbs__sep {
  opacity: 0.6;
}
</style>
