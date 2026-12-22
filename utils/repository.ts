// Kullanıcıya özel veri deposu (repository deseni).
// - Firebase yapılandırılmışsa: Cloud Firestore → services/firestore-repository.ts
// - .env boşsa: demo modu → tarayıcının localStorage'ı (bu dosya)
// Store'lar yalnızca bu arayüzü bilir; hangi arka uç kullanıldığıyla ilgilenmez.
import type { Address, AddressInput, CartItem, Order, OrderInput, Review, ReviewInput, UserProfile } from '~/types'

export interface UserDataRepository {
  readonly mode: 'firebase' | 'demo'
  getProfile(uid: string): Promise<UserProfile | null>
  saveProfile(profile: UserProfile): Promise<void>
  getCart(uid: string): Promise<CartItem[]>
  saveCart(uid: string, items: CartItem[]): Promise<void>
  getFavorites(uid: string): Promise<string[]>
  saveFavorites(uid: string, productIds: string[]): Promise<void>
  listAddresses(uid: string): Promise<Address[]>
  saveAddress(uid: string, input: AddressInput): Promise<Address>
  deleteAddress(uid: string, id: string): Promise<void>
  createOrder(input: OrderInput): Promise<Order>
  listOrders(uid: string): Promise<Order[]>
  getOrder(uid: string, id: string): Promise<Order | null>
  listProductReviews(productId: string): Promise<Review[]>
  listUserReviews(uid: string): Promise<Review[]>
  addReview(input: ReviewInput): Promise<Review>
  deleteReview(uid: string, id: string): Promise<void>
}

export const byNewest = <T extends { createdAt: string }>(a: T, b: T) => b.createdAt.localeCompare(a.createdAt)
export const sortAddresses = (list: Address[]) => [...list].sort((a, b) => Number(b.isDefault) - Number(a.isDefault) || a.title.localeCompare(b.title, 'tr'))

// ---------------------------------------------------------------------------
// Demo modu: aynı arayüz, veriler localStorage'da (yalnızca bu tarayıcıda).
// ---------------------------------------------------------------------------
const KEY = 'spn_demo_db'
interface DemoDb {
  users: Record<string, UserProfile>
  carts: Record<string, CartItem[]>
  favorites: Record<string, string[]>
  addresses: Record<string, Address[]>
  orders: Order[]
  reviews: Review[]
}

function readDb(): DemoDb {
  const empty: DemoDb = { users: {}, carts: {}, favorites: {}, addresses: {}, orders: [], reviews: [] }
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...empty, ...(JSON.parse(raw) as Partial<DemoDb>) } : empty
  } catch {
    return empty
  }
}
function writeDb(db: DemoDb) {
  localStorage.setItem(KEY, JSON.stringify(db))
}
function update<T>(fn: (db: DemoDb) => T): T {
  const db = readDb()
  const result = fn(db)
  writeDb(db)
  return result
}
const newId = () => (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/-/g, '').slice(0, 20)
// Gerçek bir ağ isteği gibi davranması için küçük gecikme
const delay = <T>(value: T, ms = 150) => new Promise<T>((r) => setTimeout(() => r(value), ms))

export function createLocalRepository(apiBase: string): UserDataRepository {
  // Test hesabının örnek siparişi (yoksa bir kez eklenir)
  update((db) => {
    if (!db.orders.some((o) => o.uid === DEMO_ACCOUNT.uid)) db.orders.push(createSampleOrder(apiBase))
  })
  return {
    mode: 'demo',
    getProfile: async (uid) => delay(readDb().users[uid] ?? null),
    saveProfile: async (profile) => delay(update((db) => void (db.users[profile.uid] = profile))),
    getCart: async (uid) => delay(readDb().carts[uid] ?? [], 50),
    saveCart: async (uid, items) => update((db) => void (db.carts[uid] = items)),
    getFavorites: async (uid) => delay(readDb().favorites[uid] ?? [], 50),
    saveFavorites: async (uid, ids) => update((db) => void (db.favorites[uid] = ids)),
    listAddresses: async (uid) => delay(sortAddresses(readDb().addresses[uid] ?? [])),
    saveAddress: async (uid, input) =>
      delay(
        update((db) => {
          const list = db.addresses[uid] ?? []
          const address: Address = { ...input, id: input.id ?? newId(), isDefault: input.isDefault || list.length === 0 }
          const others = list.filter((a) => a.id !== address.id).map((a) => (address.isDefault ? { ...a, isDefault: false } : a))
          db.addresses[uid] = [...others, address]
          return address
        }),
      ),
    deleteAddress: async (uid, id) => delay(update((db) => void (db.addresses[uid] = (db.addresses[uid] ?? []).filter((a) => a.id !== id)))),
    createOrder: async (input) =>
      delay(
        update((db) => {
          const order: Order = { ...input, id: newId(), status: 'alindi', createdAt: new Date().toISOString() }
          db.orders.push(order)
          return order
        }),
        400,
      ),
    listOrders: async (uid) => delay(readDb().orders.filter((o) => o.uid === uid).sort(byNewest)),
    getOrder: async (uid, id) => delay(readDb().orders.find((o) => o.id === id && o.uid === uid) ?? null),
    listProductReviews: async (productId) => delay(readDb().reviews.filter((r) => r.productId === productId).sort(byNewest)),
    listUserReviews: async (uid) => delay(readDb().reviews.filter((r) => r.uid === uid).sort(byNewest)),
    addReview: async (input) =>
      delay(
        update((db) => {
          const review: Review = { ...input, id: newId(), createdAt: new Date().toISOString() }
          db.reviews.push(review)
          return review
        }),
      ),
    deleteReview: async (uid, id) => delay(update((db) => void (db.reviews = db.reviews.filter((r) => !(r.id === id && r.uid === uid))))),
  }
}
