// Sepet, ödeme ve sipariş tipleri.
import type { Address } from './user'

export interface CartItem {
  lineId: string // productId + seçilen varyantlar (aynı ürünün farklı bedenleri ayrı satırdır)
  productId: string
  title: string
  brandName: string
  image: string
  variantLabel: string
  unitPrice: number
  quantity: number
  maxQuantity: number
  isDigital: boolean
}

export type ShippingMethodId = 'standart' | 'hizli' | 'dijital'

export interface ShippingMethod {
  id: ShippingMethodId
  label: string
  description: string
  price: number
  eta: string
}

export interface PaymentSummary {
  method: 'kart'
  cardHolder: string
  last4: string
  brand: 'Visa' | 'Mastercard' | 'Troy' | 'Kart'
  installments: number
}

export interface CardForm {
  cardHolder: string
  cardNumber: string
  expiry: string
  cvv: string
  installments: string
  agreement: boolean
}

export type OrderStatus = 'alindi' | 'hazirlaniyor' | 'kargoda' | 'teslim-edildi'

export interface Order {
  id: string
  uid: string
  items: CartItem[]
  address: Address
  shipping: ShippingMethod
  payment: PaymentSummary
  couponCode: string | null
  subtotal: number
  shippingFee: number
  discount: number
  total: number
  status: OrderStatus
  createdAt: string
}

export type OrderInput = Omit<Order, 'id' | 'createdAt' | 'status'>

export interface Coupon {
  code: string
  rate: number
  description: string
}
