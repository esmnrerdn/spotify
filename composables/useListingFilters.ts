// Listeleme sayfalarında filtre/sıralama/sayfa durumunu URL query ile eşitler.
import type { ListingFilters } from '~/types'

export function useListingFilters(keep: string[] = []) {
  const route = useRoute()
  const router = useRouter()
  const filters = computed(() => parseListing(route.query))
  const activeCount = computed(() => activeFilterCount(filters.value))

  function extra() {
    const out: Record<string, string> = {}
    for (const k of keep) {
      const v = route.query[k]
      if (typeof v === 'string' && v) out[k] = v
    }
    return out
  }

  // Filtre değişince 1. sayfaya döner (sayfa değişimi hariç)
  function update(patch: Partial<ListingFilters>) {
    const next: ListingFilters = { ...filters.value, ...patch, page: patch.page ?? 1 }
    return router.push({ query: listingToQuery(next, extra()) })
  }

  function reset() {
    return router.push({ query: extra() })
  }

  return { filters, activeCount, update, reset }
}
