// Kullanıcının adresleri (Firestore: addresses/{uid}/items). Liste useState ile paylaşılır:
// adres modalında kaydedilen adres hem hesap sayfasında hem ödeme adımında hemen görünür.
import type { Address, AddressInput } from '~/types'

export function useAddresses() {
  const auth = useAuthStore()
  const list = useState<Address[]>('addresses', () => [])
  const loading = useState<boolean>('addresses-loading', () => false)
  const error = ref<string | null>(null)

  function uid(): string {
    if (!auth.user) throw new Error('Adresler için giriş gerekli')
    return auth.user.uid
  }

  async function load() {
    loading.value = true
    error.value = null
    try {
      list.value = await useNuxtApp().$repo.listAddresses(uid())
    } catch {
      error.value = 'Adreslerin yüklenemedi.'
    } finally {
      loading.value = false
    }
  }

  async function save(input: AddressInput): Promise<Address> {
    const saved = await useNuxtApp().$repo.saveAddress(uid(), input)
    await load()
    return saved
  }

  async function remove(id: string) {
    await useNuxtApp().$repo.deleteAddress(uid(), id)
    await load()
  }

  async function makeDefault(address: Address) {
    await save({ ...address, isDefault: true })
  }

  return { list, loading, error, load, save, remove, makeDefault }
}
