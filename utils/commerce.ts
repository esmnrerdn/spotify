// Sepet / ödeme kuralları: kargo seçenekleri ve kuponlar (simülasyon).
import type { Coupon, ShippingMethod, ShippingMethodId } from '~/types'

export const FREE_SHIPPING_LIMIT = 750
export const STANDARD_SHIPPING_FEE = 49.9

export function shippingMethods(subtotal: number, onlyDigital: boolean): ShippingMethod[] {
  if (onlyDigital) {
    return [{ id: 'dijital', label: 'Dijital teslimat', description: 'Kodlar ve e-biletler e-posta adresine gönderilir', price: 0, eta: 'Hemen' }]
  }
  return [
    {
      id: 'standart',
      label: 'Standart teslimat',
      description: subtotal >= FREE_SHIPPING_LIMIT ? `${formatPrice(FREE_SHIPPING_LIMIT)} üzeri siparişlerde ücretsiz` : 'Anlaşmalı kargo firmasıyla',
      price: subtotal >= FREE_SHIPPING_LIMIT ? 0 : STANDARD_SHIPPING_FEE,
      eta: '2–4 iş günü',
    },
    { id: 'hizli', label: 'Hızlı teslimat', description: 'Ertesi gün kapında (16.00’ya kadar verilen siparişlerde)', price: 89.9, eta: '1–2 iş günü' },
  ]
}

export function findShipping(id: ShippingMethodId | null, subtotal: number, onlyDigital: boolean): ShippingMethod | null {
  return shippingMethods(subtotal, onlyDigital).find((m) => m.id === id) ?? null
}

export const COUPONS: Coupon[] = [
  { code: 'MUZIK10', rate: 0.1, description: 'Tüm siparişlerde %10 indirim' },
  { code: 'OGRENCI15', rate: 0.15, description: 'Öğrencilere özel %15 indirim' },
]

export function findCoupon(code: string): Coupon | null {
  // Türkçe büyük harfte i → İ olur; kupon kodları noktasız I ile yazıldığı için İ → I çevrilir (muzik10 → MUZIK10)
  const c = code.trim().toLocaleUpperCase('tr').replace(/İ/g, 'I')
  return COUPONS.find((k) => k.code === c) ?? null
}
