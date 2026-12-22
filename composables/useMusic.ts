import type { MusicCatalog } from '~/types'

// Örnek müzik kataloğu (Express /api/music). Birden çok bileşende aynı anahtarla paylaşılır.
export function useMusic() {
  const api = useApi()
  return useAsyncData('music-catalog', () => api<MusicCatalog>('/api/music'))
}
