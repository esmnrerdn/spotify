import { describe, expect, it } from 'vitest'
import { toSafeJson } from '../utils/json-ld'
import { supportSlug } from '../utils/support'
import { withTimeout } from '../utils/with-timeout'

describe('supportSlug', () => {
  it('Türkçe başlıktan adres parçası üretir', () => {
    expect(supportSlug('Fiyat güncellemeleri')).toBe('fiyat-guncellemeleri')
    expect(supportSlug('Çalma listelerini Spotify’a aktarma')).toBe('calma-listelerini-spotify-a-aktarma')
  })
})

describe('toSafeJson', () => {
  it('JSON-LD içinde </script> kapanışını kaçırır', () => {
    const out = toSafeJson({ name: '</script><b>' })
    expect(out).not.toContain('<')
    expect(JSON.parse(out)).toEqual({ name: '</script><b>' })
  })
})

describe('withTimeout', () => {
  it('zamanında biten sözü geçirir', async () => {
    await expect(withTimeout(Promise.resolve(42), 50)).resolves.toBe(42)
  })
  it('süre dolunca hata verir', async () => {
    await expect(withTimeout(new Promise<never>(() => {}), 20)).rejects.toThrow()
  })
})
