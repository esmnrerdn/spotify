import { describe, expect, it } from 'vitest'
import { discountPercent, formatDate, formatNumber, formatPlanPrice, formatPrice, initials, orderNumber, roundMoney } from '../utils/format'
import { formatClock } from '../utils/music'

// Intl çıktısındaki bölünmez boşlukları normal boşluğa çevirir (Node sürümleri arasında fark olabilir)
const plain = (s: string) => s.replace(/\u00a0|\u202f/g, ' ')

describe('formatPrice', () => {
  it('Türk lirasını kuruşlu ve Türkçe ayraçlarla yazar', () => {
    expect(plain(formatPrice(1329.9))).toBe('₺1.329,90')
    expect(plain(formatPrice(0))).toBe('₺0,00')
  })
})

describe('formatPlanPrice', () => {
  it('Spotify plan fiyatlarını kuruşsuz yazar', () => {
    expect(plain(formatPlanPrice(115))).toBe('₺115')
  })
  it('kuruş varsa gösterir', () => {
    expect(plain(formatPlanPrice(59.99))).toBe('₺59,99')
  })
})

describe('formatNumber ve formatDate', () => {
  it('binlik ayracı nokta olur', () => {
    expect(formatNumber(1234567)).toBe('1.234.567')
  })
  it('tarihi İstanbul saatine göre Türkçe yazar', () => {
    // UTC 31 Aralık 22:30 → İstanbul'da 1 Ocak
    expect(formatDate('2026-12-31T22:30:00Z')).toBe('1 Ocak 2027')
  })
})

describe('para ve indirim hesapları', () => {
  it('roundMoney iki basamağa yuvarlar', () => {
    expect(roundMoney(10.005 * 3)).toBe(30.02)
    expect(roundMoney(0.1 + 0.2)).toBe(0.3)
  })
  it('discountPercent indirim oranını tam sayı verir', () => {
    expect(discountPercent(80, 100)).toBe(20)
    expect(discountPercent(100, null)).toBe(0)
    expect(discountPercent(120, 100)).toBe(0)
  })
})

describe('metin yardımcıları', () => {
  it('initials ilk iki kelimenin baş harflerini Türkçe büyük harfle verir', () => {
    expect(initials('esmanur erden')).toBe('EE')
    expect(initials('ilkay  şahin  test')).toBe('İŞ')
    expect(initials('')).toBe('')
  })
  it('orderNumber sipariş kodunu üretir', () => {
    expect(orderNumber('abcdef123456')).toBe('SP-ABCDEF12')
  })
  it('formatClock saniyeyi dakika:saniye yapar', () => {
    expect(formatClock(214)).toBe('3:34')
    expect(formatClock(5)).toBe('0:05')
  })
})
