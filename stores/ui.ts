// Arayüz durumu: çekmeceler (mini sepet, mobil menü, filtre paneli), modallar ve bildirimler.
import type { Address, AddressModalState, DrawerName, LoginModalState, QuickViewState, Toast } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const drawers = reactive<Record<DrawerName, boolean>>({ miniCart: false, mobileMenu: false, filterPanel: false })
  const addressModal = reactive<AddressModalState>({ open: false, editing: null })
  const loginModal = reactive<LoginModalState>({ open: false, reason: '' })
  const quickView = reactive<QuickViewState>({ open: false, productId: null })
  const toasts = ref<Toast[]>([])
  let nextToastId = 1

  function openDrawer(name: DrawerName) {
    for (const key of Object.keys(drawers) as DrawerName[]) drawers[key] = key === name
  }
  function closeDrawer(name: DrawerName) {
    drawers[name] = false
  }

  function openAddressModal(editing: Address | null = null) {
    addressModal.editing = editing
    addressModal.open = true
  }
  function closeAddressModal() {
    addressModal.open = false
    addressModal.editing = null
  }

  function openLoginModal(reason = '') {
    loginModal.reason = reason
    loginModal.open = true
  }
  function closeLoginModal() {
    loginModal.open = false
  }

  function openQuickView(productId: string) {
    quickView.productId = productId
    quickView.open = true
  }
  function closeQuickView() {
    quickView.open = false
  }

  function dismissToast(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }
  function pushToast(toast: Omit<Toast, 'id'>, duration = 3500): number {
    const id = nextToastId++
    toasts.value = [...toasts.value.slice(-2), { ...toast, id }]
    if (import.meta.client) window.setTimeout(() => dismissToast(id), duration)
    return id
  }

  // Sayfa değişince açık pencereleri kapat
  function closeAllOverlays() {
    for (const key of Object.keys(drawers) as DrawerName[]) drawers[key] = false
    quickView.open = false
    loginModal.open = false
  }

  return {
    drawers, addressModal, loginModal, quickView, toasts,
    openDrawer, closeDrawer, openAddressModal, closeAddressModal, openLoginModal, closeLoginModal,
    openQuickView, closeQuickView, pushToast, dismissToast, closeAllOverlays,
  }
})
