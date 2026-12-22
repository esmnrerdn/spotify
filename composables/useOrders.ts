// Siparişler (Firestore: orders, uid == kullanıcı).
import type { Order } from '~/types'

export function useOrders() {
  const auth = useAuthStore()
  const orders = ref<Order[]>([])
  const order = ref<Order | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function loadAll() {
    if (!auth.user) return
    loading.value = true
    error.value = null
    try {
      orders.value = await useNuxtApp().$repo.listOrders(auth.user.uid)
    } catch {
      error.value = 'Siparişlerin yüklenemedi.'
    } finally {
      loading.value = false
    }
  }

  async function loadOne(id: string) {
    if (!auth.user) return
    loading.value = true
    error.value = null
    try {
      order.value = await useNuxtApp().$repo.getOrder(auth.user.uid, id)
    } catch {
      error.value = 'Sipariş yüklenemedi.'
    } finally {
      loading.value = false
    }
  }

  return { orders, order, loading, error, loadAll, loadOne }
}
