import { describe, expect, it } from 'vitest'
import { findCoupon, findShipping, FREE_SHIPPING_LIMIT, shippingMethods, STANDARD_SHIPPING_FEE } from '../utils/commerce'

describe('kargo seçenekleri', () => {
  it('limitin altında standart kargo ücretlidir', () => {
    const std = findShipping('standart', FREE_SHIPPING_LIMIT - 0.01, false)
    expect(std?.price).toBe(STANDARD_SHIPPING_FEE)
  })
  it('limit ve üzerinde standart kargo ücretsizdir', () => {
    expect(findShipping('standart', FREE_SHIPPING_LIMIT, false)?.price).toBe(0)
  })
  it('yalnızca dijital ürünlerde tek seçenek dijital teslimattır', () => {
    const list = shippingMethods(100, true)
    expect(list.map((m) => m.id)).toEqual(['dijital'])
    expect(list[0]?.price).toBe(0)
  })
  it('olmayan kargo yöntemi null döner', () => {
    expect(findShipping('dijital', 100, false)).toBeNull()
  })
})

describe('kuponlar', () => {
  it('kodu büyük/küçük harf ve boşluk fark etmeden bulur', () => {
    expect(findCoupon(' muzik10 ')?.rate).toBe(0.1)
    expect(findCoupon('ogrenci15')?.rate).toBe(0.15)
  })
  it('geçersiz kod null döner', () => {
    expect(findCoupon('BEDAVA')).toBeNull()
  })
})
