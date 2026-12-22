// Kimlik doğrulama servisi arayüzü + demo modu uygulaması.
// Firebase Authentication uygulaması: services/firebase-auth.ts
import type { AppUser } from '~/types'

export interface AuthService {
  readonly mode: 'firebase' | 'demo'
  onChange(callback: (user: AppUser | null) => void): () => void
  signIn(email: string, password: string): Promise<AppUser>
  signUp(displayName: string, email: string, password: string): Promise<AppUser>
  signOut(): Promise<void>
  resetPassword(email: string): Promise<void>
}

// Hata kodları (Firebase ile aynı) → Türkçe mesaj
export function authErrorMessage(err: unknown): string {
  const code = typeof err === 'object' && err && 'code' in err ? String((err as { code: unknown }).code) : ''
  const map: Record<string, string> = {
    'auth/invalid-credential': 'E-posta adresi veya şifre hatalı.',
    'auth/wrong-password': 'E-posta adresi veya şifre hatalı.',
    'auth/user-not-found': 'Bu e-posta adresiyle kayıtlı bir hesap bulunamadı.',
    'auth/email-already-in-use': 'Bu e-posta adresi zaten kullanılıyor. Giriş yapmayı dene.',
    'auth/invalid-email': 'Geçerli bir e-posta adresi gir.',
    'auth/weak-password': 'Şifren en az 6 karakter olmalı.',
    'auth/too-many-requests': 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar dene.',
    'auth/network-request-failed': 'Ağ bağlantısı kurulamadı. İnternet bağlantını kontrol et.',
    'auth/operation-not-allowed': 'Firebase Console’da e-posta/şifre ile girişi etkinleştirmen gerekiyor.',
    'auth/api-key-not-valid.-please-pass-a-valid-api-key.': '.env dosyasındaki Firebase API anahtarı geçersiz.',
  }
  return map[code] ?? 'Bir hata oluştu. Lütfen tekrar dene.'
}

// --- Demo modu: kullanıcılar localStorage'da, şifre SHA-256 özetiyle saklanır (yalnızca demo) ---
const USERS_KEY = 'spn_demo_users'
const SESSION_KEY = 'spn_demo_session'
interface DemoUser {
  uid: string
  email: string
  displayName: string
  passwordHash: string
}
class DemoAuthError extends Error {
  constructor(public code: string) {
    super(code)
  }
}
async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')
}
function readUsers(): Record<string, DemoUser> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '{}') as Record<string, DemoUser>
  } catch {
    return {}
  }
}

// Test hesabı bu tarayıcıda yoksa oluşturur
async function ensureDemoAccount() {
  const users = readUsers()
  if (users[DEMO_ACCOUNT.email]) return
  const { uid, email, displayName, password } = DEMO_ACCOUNT
  users[email] = { uid, email, displayName, passwordHash: await sha256(`${email}:${password}`) }
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function createLocalAuthService(): AuthService {
  const listeners = new Set<(u: AppUser | null) => void>()
  const current = (): AppUser | null => {
    const uid = localStorage.getItem(SESSION_KEY)
    const u = Object.values(readUsers()).find((x) => x.uid === uid)
    return u ? { uid: u.uid, email: u.email, displayName: u.displayName } : null
  }
  const emit = () => {
    const u = current()
    listeners.forEach((l) => l(u))
  }
  return {
    mode: 'demo',
    onChange(cb) {
      listeners.add(cb)
      setTimeout(() => cb(current()), 0) // Firebase gibi asenkron ilk bildirim
      return () => listeners.delete(cb)
    },
    async signIn(email, password) {
      await ensureDemoAccount()
      const u = readUsers()[email.trim().toLowerCase()]
      if (!u || u.passwordHash !== (await sha256(`${email.trim().toLowerCase()}:${password}`))) throw new DemoAuthError('auth/invalid-credential')
      localStorage.setItem(SESSION_KEY, u.uid)
      emit()
      return { uid: u.uid, email: u.email, displayName: u.displayName }
    },
    async signUp(displayName, email, password) {
      await ensureDemoAccount()
      const key = email.trim().toLowerCase()
      const users = readUsers()
      if (users[key]) throw new DemoAuthError('auth/email-already-in-use')
      const user: DemoUser = { uid: `demo_${crypto.randomUUID().slice(0, 12)}`, email: key, displayName, passwordHash: await sha256(`${key}:${password}`) }
      users[key] = user
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
      localStorage.setItem(SESSION_KEY, user.uid)
      emit()
      return { uid: user.uid, email: user.email, displayName }
    },
    async signOut() {
      localStorage.removeItem(SESSION_KEY)
      emit()
    },
    async resetPassword(email) {
      await ensureDemoAccount()
      if (!readUsers()[email.trim().toLowerCase()]) throw new DemoAuthError('auth/user-not-found')
      // Demo modunda e-posta gönderilmez; arayüz başarı mesajı gösterir.
    },
  }
}
