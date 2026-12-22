<script setup lang="ts">
// Molecule: sıralama seçimi.
import type { SortKey } from '~/types'

const model = defineModel<SortKey>({ required: true })
const options = SORT_OPTIONS.map((o) => ({ value: o.value, label: o.label }))
const value = computed({
  get: () => model.value as string,
  set: (v: string) => {
    const found = SORT_OPTIONS.find((o) => o.value === v)
    if (found) model.value = found.value
  },
})
</script>

<template>
  <div class="sort">
    <AtomsIcon name="sort" :size="18" class="sort__icon" />
    <label class="sr-only" for="sort-select">Sırala</label>
    <AtomsSelect id="sort-select" v-model="value" :options="options" compact />
  </div>
</template>

<style scoped>
.sort {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 230px;
}
.sort__icon {
  color: var(--text-sub);
}
</style>
