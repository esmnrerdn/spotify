import { describe, expect, it } from 'vitest'
import { activeFilterCount, listingToApi, listingToQuery, parseListing } from '../utils/listing'

describe('parseListing (URL → filtre)', () => {
  it('Türkçe query parametrelerini okur', () => {
    const f = parseListing({ marka: 'a,b', min: '100', max: '900', stok: '1', sirala: 'yeni', sayfa: '2' })
    expect(f).toEqual({ brands: ['a', 'b'], categories: [], minPrice: 100, maxPrice: 900, inStock: true, sort: 'yeni', page: 2 })
  })
  it('hatalı değerlerde güvenli varsayılanlara döner', () => {
    const f = parseListing({ sirala: 'rastgele', sayfa: '-3', min: 'abc' })
    expect(f.sort).toBe('onerilen')
    expect(f.page).toBe(1)
    expect(f.minPrice).toBeNull()
  })
})

describe('filtre → URL ve API', () => {
  const f = parseListing({ marka: 'gece-yolculari', sirala: 'fiyat-artan', sayfa: '3' })
  it('URL ile API arasında gidip gelince filtre korunur', () => {
    expect(parseListing(listingToQuery(f) as Record<string, string>)).toEqual(f)
  })
  it('API parametreleri İngilizce adlarla gönderilir', () => {
    const api = listingToApi(f)
    expect(api.sort).toBe('fiyat-artan')
    expect(api.page).toBe(3)
  })
  it('etkin filtre sayısını sayar', () => {
    expect(activeFilterCount(parseListing({}))).toBe(0)
    expect(activeFilterCount(f)).toBeGreaterThan(0)
  })
})
