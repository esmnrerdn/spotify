// Sepet durumu. Misafirken localStorage'da, giriş yapınca Firestore'da (carts/{uid}) tutulur.
// Giriş anında misafir sepeti hesaptaki sepetle birleştirilir.
import type { AppUser, CartItem } from '~/types'

const GUEST_KEY = 'spn_guest_cart'

function readGuest(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(GUEST_KEY) ?? '[]') as CartItem[]
  } catch {
    return []
  }
}

function merge(base: CartItem[], extra: CartItem[]): CartItem[] {
  const out = base.map((i) => ({ ...i }))
  for (const item of extra) {
    const same = out.find((i) => i.lineId === item.lineId)
    if (same) same.quantity = Math.min(same.maxQuantity, same.quantity + item.quantity)
    else out.push({ ...item })
  }
  return out
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const ownerUid = ref<string | null>(null)

  const count = computed(() => items.value.reduce((n, i) => n + i.quantity, 0))
  const subtotal = computed(() => roundMoney(items.value.reduce((s, i) => s + i.unitPrice * i.quantity, 0)))
  const isEmpty = computed(() => items.value.length === 0)
  const onlyDigital = computed(() => items.value.length > 0 && items.value.every((i) => i.isDigital))
  const estimatedShipping = computed(() => (onlyDigital.value || subtotal.value >= FREE_SHIPPING_LIMIT || isEmpty.value ? 0 : STANDARD_SHIPPING_FEE))
  const remainingForFreeShipping = computed(() => (onlyDigital.value ? 0 : Math.max(0, roundMoney(FREE_SHIPPING_LIMIT - subtotal.value))))

  async function persist() {
    if (import.meta.server) return
    try {
      if (ownerUid.value) await useNuxtApp().$repo.saveCart(ownerUid.value, items.value)
      else localStorage.setItem(GUEST_KEY, JSON.stringify(items.value))
    } catch {
      useUiStore().pushToast({ type: 'error', message: 'Sepetin kaydedilemedi.' })
    }
  }

  function add(line: Omit<CartItem, 'quantity'>, quantity = 1) {
    const existing = items.value.find((i) => i.lineId === line.lineId)
    if (existing) existing.quantity = Math.min(existing.maxQuantity, existing.quantity + quantity)
    else items.value.push({ ...line, quantity: Math.min(line.maxQuantity, quantity) })
    void persist()
  }

  function setQuantity(lineId: string, quantity: number) {
    const item = items.value.find((i) => i.lineId === lineId)
    if (!item) return
    item.quantity = Math.max(1, Math.min(item.maxQuantity, quantity))
    void persist()
  }

  function remove(lineId: string) {
    items.value = items.value.filter((i) => i.lineId !== lineId)
    void persist()
  }

  function clear() {
    items.value = []
    void persist()
  }

  // Oturum değişince çağrılır (auth store)
  async function syncForUser(user: AppUser | null) {
    if (!user) {
      ownerUid.value = null
      items.value = readGuest()
      return
    }
    const remote = await useNuxtApp().$repo.getCart(user.uid)
    const guest = readGuest()
    ownerUid.value = user.uid
    items.value = merge(remote, guest)
    if (guest.length) {
      localStorage.removeItem(GUEST_KEY)
      await persist()
    }
  }

  return { items, ownerUid, count, subtotal, isEmpty, onlyDigital, estimatedShipping, remainingForFreeShipping, add, setQuantity, remove, clear, syncForUser }
})
