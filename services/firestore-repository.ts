// Cloud Firestore deposu (UserDataRepository arayüzünün Firebase uygulaması).
// Bu dosya yalnızca Firebase yapılandırıldığında plugins/firebase.client.ts tarafından dinamik olarak yüklenir.
import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, where, writeBatch, type Firestore,
} from 'firebase/firestore'
import type { Address, CartItem, Order, Review, UserProfile } from '~/types'
import { byNewest, sortAddresses, type UserDataRepository } from '~/utils/repository'

// ---------------------------------------------------------------------------
// Firestore koleksiyonları:
//   users/{uid}                 profil
//   carts/{uid}                 { items: CartItem[] }
//   favorites/{uid}             { productIds: string[] }
//   addresses/{uid}/items/{id}  adresler
//   orders/{id}                 { uid, ... }  (sorgu: uid == kullanıcı)
//   reviews/{id}                { uid, productId, ... }
// Güvenlik kuralları: firestore.rules
// ---------------------------------------------------------------------------
export function createFirestoreRepository(db: Firestore): UserDataRepository {
  return {
    mode: 'firebase',

    async getProfile(uid) {
      const snap = await getDoc(doc(db, 'users', uid))
      return snap.exists() ? (snap.data() as UserProfile) : null
    },
    async saveProfile(profile) {
      await setDoc(doc(db, 'users', profile.uid), profile, { merge: true })
    },

    async getCart(uid) {
      const snap = await getDoc(doc(db, 'carts', uid))
      return snap.exists() ? ((snap.data().items as CartItem[] | undefined) ?? []) : []
    },
    async saveCart(uid, items) {
      await setDoc(doc(db, 'carts', uid), { items, updatedAt: new Date().toISOString() })
    },

    async getFavorites(uid) {
      const snap = await getDoc(doc(db, 'favorites', uid))
      return snap.exists() ? ((snap.data().productIds as string[] | undefined) ?? []) : []
    },
    async saveFavorites(uid, productIds) {
      await setDoc(doc(db, 'favorites', uid), { productIds, updatedAt: new Date().toISOString() })
    },

    async listAddresses(uid) {
      const snap = await getDocs(collection(db, 'addresses', uid, 'items'))
      return sortAddresses(snap.docs.map((d) => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id })))
    },
    async saveAddress(uid, input) {
      const items = collection(db, 'addresses', uid, 'items')
      const existing = await getDocs(items)
      const isFirst = existing.empty
      const ref = input.id ? doc(items, input.id) : doc(items)
      const address: Address = { ...input, id: ref.id, isDefault: input.isDefault || isFirst }
      const batch = writeBatch(db)
      if (address.isDefault) {
        for (const d of existing.docs) if (d.id !== ref.id && d.data().isDefault) batch.update(d.ref, { isDefault: false })
      }
      const { id: _id, ...data } = address
      batch.set(ref, data)
      await batch.commit()
      return address
    },
    async deleteAddress(uid, id) {
      await deleteDoc(doc(db, 'addresses', uid, 'items', id))
    },

    async createOrder(input) {
      const data: Omit<Order, 'id'> = { ...input, status: 'alindi', createdAt: new Date().toISOString() }
      const ref = await addDoc(collection(db, 'orders'), data)
      return { ...data, id: ref.id }
    },
    async listOrders(uid) {
      const snap = await getDocs(query(collection(db, 'orders'), where('uid', '==', uid)))
      return snap.docs.map((d) => ({ ...(d.data() as Omit<Order, 'id'>), id: d.id })).sort(byNewest)
    },
    async getOrder(uid, id) {
      const snap = await getDoc(doc(db, 'orders', id))
      if (!snap.exists()) return null
      const order = { ...(snap.data() as Omit<Order, 'id'>), id: snap.id }
      return order.uid === uid ? order : null
    },

    async listProductReviews(productId) {
      const snap = await getDocs(query(collection(db, 'reviews'), where('productId', '==', productId)))
      return snap.docs.map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id })).sort(byNewest)
    },
    async listUserReviews(uid) {
      const snap = await getDocs(query(collection(db, 'reviews'), where('uid', '==', uid)))
      return snap.docs.map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id })).sort(byNewest)
    },
    async addReview(input) {
      const data: Omit<Review, 'id'> = { ...input, createdAt: new Date().toISOString() }
      const ref = await addDoc(collection(db, 'reviews'), data)
      return { ...data, id: ref.id }
    },
    async deleteReview(_uid, id) {
      await deleteDoc(doc(db, 'reviews', id))
    },
  }
}
