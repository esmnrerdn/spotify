// Firebase Authentication (e-posta/şifre) ile AuthService uygulaması.
// Yalnızca Firebase yapılandırıldığında dinamik olarak yüklenir.
import {
  createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword,
  signOut as fbSignOut, updateProfile, type Auth, type User,
} from 'firebase/auth'
import type { AppUser } from '~/types'
import type { AuthService } from '~/utils/auth-service'

const toAppUser = (u: User): AppUser => ({ uid: u.uid, email: u.email ?? '', displayName: u.displayName ?? (u.email ?? '').split('@')[0] ?? '' })

export function createFirebaseAuthService(auth: Auth): AuthService {
  return {
    mode: 'firebase',
    onChange: (cb) => onAuthStateChanged(auth, (u) => cb(u ? toAppUser(u) : null)),
    async signIn(email, password) {
      const cred = await signInWithEmailAndPassword(auth, email, password)
      return toAppUser(cred.user)
    },
    async signUp(displayName, email, password) {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(cred.user, { displayName })
      return { ...toAppUser(cred.user), displayName }
    },
    signOut: () => fbSignOut(auth),
    resetPassword: (email) => sendPasswordResetEmail(auth, email),
  }
}
