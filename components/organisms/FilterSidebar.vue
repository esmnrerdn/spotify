<script setup lang="ts">
// Organism: filtre paneli (kategori, sanatçı/marka, fiyat aralığı, stok). Değişiklikleri emit eder;
// sayfa bunları URL'ye yazar ve API'den yeniden çeker.
import type { Facets, ListingFilters } from '~/types'

const props = withDefaults(defineProps<{ facets: Facets | null; filters: ListingFilters; hide?: Array<'categories' | 'brands'> }>(), { hide: () => [] })
const emit = defineEmits<{ update: [patch: Partial<ListingFilters>]; reset: [] }>()

const showAllBrands = ref(false)
const brands = computed(() => (props.facets?.brands ?? []).slice(0, showAllBrands.value ? undefined : 6))
const min = ref(props.filters.minPrice?.toString() ?? '')
const max = ref(props.filters.maxPrice?.toString() ?? '')
watch(() => [props.filters.minPrice, props.filters.maxPrice], ([a, b]) => {
  min.value = a?.toString() ?? ''
  max.value = b?.toString() ?? ''
})

function toggle(list: string[], slug: string): string[] {
  return list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]
}
const priceError = computed(() => (min.value && max.value && Number(min.value) > Number(max.value) ? 'En düşük fiyat, en yüksekten büyük olamaz' : ''))
function applyPrice() {
  if (priceError.value) return
  emit('update', { minPrice: min.value ? Number(min.value) : null, maxPrice: max.value ? Number(max.value) : null })
}
const inStock = computed({ get: () => props.filters.inStock, set: (v: boolean) => emit('update', { inStock: v }) })
const active = computed(() => activeFilterCount(props.filters))
</script>

<template>
  <div class="fs">
    <div class="fs__head">
      <h2>Filtrele</h2>
      <button v-if="active" type="button" class="fs__reset" @click="emit('reset')">Temizle ({{ active }})</button>
    </div>

    <MoleculesFilterGroup v-if="!hide.includes('categories') && facets?.categories.length" title="Kategori" :count="filters.categories.length">
      <AtomsCheckbox
        v-for="c in facets.categories"
        :key="c.slug"
        :model-value="filters.categories.includes(c.slug)"
        @update:model-value="emit('update', { categories: toggle(filters.categories, c.slug) })"
      >
        {{ c.name }} <span class="fs__n">({{ c.count }})</span>
      </AtomsCheckbox>
    </MoleculesFilterGroup>

    <MoleculesFilterGroup v-if="!hide.includes('brands') && facets?.brands.length" title="Sanatçı / Marka" :count="filters.brands.length">
      <AtomsCheckbox
        v-for="b in brands"
        :key="b.slug"
        :model-value="filters.brands.includes(b.slug)"
        @update:model-value="emit('update', { brands: toggle(filters.brands, b.slug) })"
      >
        {{ b.name }} <span class="fs__n">({{ b.count }})</span>
      </AtomsCheckbox>
      <button v-if="(facets?.brands.length ?? 0) > 6" type="button" class="fs__more" @click="showAllBrands = !showAllBrands">
        {{ showAllBrands ? 'Daha az göster' : `Tümünü göster (${facets?.brands.length})` }}
      </button>
    </MoleculesFilterGroup>

    <MoleculesFilterGroup title="Fiyat" :count="(filters.minPrice !== null ? 1 : 0) + (filters.maxPrice !== null ? 1 : 0)">
      <form class="fs__price" @submit.prevent="applyPrice">
        <label class="sr-only" for="min-price">En düşük fiyat</label>
        <AtomsInput id="min-price" v-model="min" type="number" inputmode="numeric" :placeholder="facets ? `En az ${facets.priceRange.min}` : 'En az'" :invalid="Boolean(priceError)" />
        <span aria-hidden="true">–</span>
        <label class="sr-only" for="max-price">En yüksek fiyat</label>
        <AtomsInput id="max-price" v-model="max" type="number" inputmode="numeric" :placeholder="facets ? `En çok ${facets.priceRange.max}` : 'En çok'" :invalid="Boolean(priceError)" />
        <AtomsButton type="submit" size="sm" variant="white" class="fs__apply">Uygula</AtomsButton>
      </form>
      <p v-if="priceError" class="fs__err" role="alert">{{ priceError }}</p>
    </MoleculesFilterGroup>

    <MoleculesFilterGroup title="Stok durumu">
      <AtomsToggle v-model="inStock" label="Yalnızca stoktakiler" />
    </MoleculesFilterGroup>
  </div>
</template>

<style scoped>
.fs__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 6px;
}
.fs__head h2 {
  font-size: 18px;
}
.fs__reset,
.fs__more {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-sub);
  text-decoration: underline;
  text-align: left;
}
.fs__reset:hover,
.fs__more:hover {
  color: var(--text);
}
.fs__n {
  color: var(--text-muted);
}
.fs__price {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 8px;
}
.fs__price :deep(.input) {
  height: 40px;
  font-size: 14px;
  padding: 0 10px;
}
.fs__apply {
  grid-column: 1 / -1;
}
.fs__err {
  font-size: 12px;
  color: var(--error);
}
</style>
