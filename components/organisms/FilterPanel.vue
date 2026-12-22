<script setup lang="ts">
// Organism: mobilde filtreler soldan açılan çekmecede gösterilir.
import type { Facets, ListingFilters } from '~/types'

withDefaults(defineProps<{ facets: Facets | null; filters: ListingFilters; total: number; hide?: Array<'categories' | 'brands'> }>(), { hide: () => [] })
const emit = defineEmits<{ update: [patch: Partial<ListingFilters>]; reset: [] }>()
const ui = useUiStore()
const open = computed({ get: () => ui.drawers.filterPanel, set: (v: boolean) => (v ? ui.openDrawer('filterPanel') : ui.closeDrawer('filterPanel')) })
</script>

<template>
  <MoleculesDrawer v-model:open="open" title="Filtreler" side="left">
    <OrganismsFilterSidebar :facets="facets" :filters="filters" :hide="hide" @update="emit('update', $event)" @reset="emit('reset')" />
    <template #footer>
      <AtomsButton block @click="open = false">{{ total }} ürünü göster</AtomsButton>
    </template>
  </MoleculesDrawer>
</template>
