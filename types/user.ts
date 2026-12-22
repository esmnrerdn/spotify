// Kullanıcıya özel veri tipleri — Firebase (Auth + Firestore) veya demo modunda localStorage.

export interface AppUser {
  uid: string
  email: string
  displayName: string
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone: string
  birthDate: string
  country: string
  marketing: boolean
  createdAt: string
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  postalCode: string
  isDefault: boolean
}

export type AddressInput = Omit<Address, 'id'> & { id?: string }

export interface Review {
  id: string
  productId: string
  productTitle: string
  uid: string
  userName: string
  rating: number
  title: string
  body: string
  createdAt: string
}

export type ReviewInput = Omit<Review, 'id' | 'createdAt'>
