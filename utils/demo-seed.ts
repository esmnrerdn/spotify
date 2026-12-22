// Demo modu örnek verisi: PDF'in istediği "en az 1 test kullanıcısı ve örnek sipariş".
// Yalnızca .env boşken (demo modu) çalışır; veriler tarayıcının localStorage'ında durur.
// Buradaki şifre gizli bir anahtar değil, README'de yazan deneme hesabının şifresidir.
import type { Order } from '~/types'

export const DEMO_ACCOUNT = {
  uid: 'demo_test_user',
  email: 'test@ornek.com',
  displayName: 'Test Kullanıcısı',
  password: 'deneme12345!',
} as const

export function createSampleOrder(apiBase: string): Order {
  const shipping = shippingMethods(1139.9, false)[0]!
  return {
    id: 'ornek-siparis-1',
    uid: DEMO_ACCOUNT.uid,
    items: [
      {
        lineId: 'p001|siyah',
        productId: 'p001',
        title: 'Son Vapur (Plak)',
        brandName: 'Gece Yolcuları',
        image: `${apiBase}/img/cover/p001-1.svg?c=e2364a&l=Son%20Vapur`,
        variantLabel: 'Siyah',
        unitPrice: 1139.9,
        quantity: 1,
        maxQuantity: 10,
        isDigital: false,
      },
    ],
    address: {
      id: 'ornek-adres',
      title: 'Ev',
      fullName: DEMO_ACCOUNT.displayName,
      phone: '0500 000 00 00',
      city: 'İstanbul',
      district: 'Kadıköy',
      line: 'Örnek Mahallesi, Deneme Sokak No: 1',
      postalCode: '34700',
      isDefault: true,
    },
    shipping,
    payment: { method: 'kart', cardHolder: DEMO_ACCOUNT.displayName, last4: '4242', brand: 'Visa', installments: 1 },
    couponCode: null,
    subtotal: 1139.9,
    shippingFee: shipping.price,
    discount: 0,
    total: roundMoney(1139.9 + shipping.price),
    status: 'teslim-edildi',
    createdAt: '2026-12-01T10:00:00.000Z',
  }
}
