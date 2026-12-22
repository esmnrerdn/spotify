// Ödeme akışı durumu: Adres → Kargo → Ödeme. Sipariş Firestore'a (orders) yazılır.
import type { Address, Coupon, Order, PaymentSummary, ShippingMethodId } from '~/types'

export const useCheckoutStore = defineStore('checkout', () => {
  const cart = useCartStore()
  const address = ref<Address | null>(null)
  const shippingId = ref<ShippingMethodId | null>(null)
  const couponCode = ref<string | null>(null)
  const lastOrderId = ref<string | null>(null)

  const shippingOptions = computed(() => shippingMethods(cart.subtotal, cart.onlyDigital))
  const shipping = computed(() => shippingOptions.value.find((m) => m.id === shippingId.value) ?? null)
  const coupon = computed<Coupon | null>(() => (couponCode.value ? findCoupon(couponCode.value) : null))
  const discount = computed(() => (coupon.value ? roundMoney(cart.subtotal * coupon.value.rate) : 0))
  const shippingFee = computed(() => (shipping.value ? shipping.value.price : cart.estimatedShipping))
  const total = computed(() => roundMoney(Math.max(0, cart.subtotal - discount.value + shippingFee.value)))

  const canChooseShipping = computed(() => address.value !== null)
  const canPay = computed(() => address.value !== null && shipping.value !== null)

  function setAddress(a: Address) {
    address.value = a
  }
  function setShipping(id: ShippingMethodId) {
    shippingId.value = id
  }
  function applyCoupon(code: string): Coupon | null {
    const found = findCoupon(code)
    couponCode.value = found ? found.code : null
    return found
  }
  function removeCoupon() {
    couponCode.value = null
  }
  function reset() {
    address.value = null
    shippingId.value = null
    couponCode.value = null
  }

  async function placeOrder(payment: PaymentSummary): Promise<Order> {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Sipariş için giriş yapmalısın')
    if (!address.value || !shipping.value) throw new Error('Adres ve kargo seçimi eksik')
    if (cart.isEmpty) throw new Error('Sepetin boş')
    const order = await useNuxtApp().$repo.createOrder({
      uid: auth.user.uid,
      items: cart.items.map((i) => ({ ...i })),
      address: { ...address.value },
      shipping: { ...shipping.value },
      payment,
      couponCode: couponCode.value,
      subtotal: cart.subtotal,
      shippingFee: shippingFee.value,
      discount: discount.value,
      total: total.value,
    })
    lastOrderId.value = order.id
    cart.clear()
    reset()
    return order
  }

  return {
    address, shippingId, couponCode, lastOrderId, shippingOptions, shipping, coupon, discount, shippingFee, total,
    canChooseShipping, canPay, setAddress, setShipping, applyCoupon, removeCoupon, reset, placeOrder,
  }
})
