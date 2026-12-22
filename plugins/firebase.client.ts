// Firebase istemci eklentisi (yalnızca tarayıcıda çalışır).
// .env'de Firebase ayarları varsa Auth + Firestore başlatılır; yoksa demo moduna geçilir.
// Firebase SDK'sı dinamik olarak yüklenir: demo modunda hiç indirilmez, Firebase modunda ayrı parçalar hâlinde gelir.
// Sağlanan nesneler: $auth (AuthService), $repo (UserDataRepository), $dataMode
import type { AuthService } from '~/utils/auth-service'
import type { UserDataRepository } from '~/utils/repository'

export default defineNuxtPlugin(async () => {
  const cfg = useRuntimeConfig().public.firebase
  const configured = Boolean(cfg.apiKey && cfg.projectId && cfg.appId)

  let auth: AuthService
  let repo: UserDataRepository
  let dataMode: 'demo' | 'firebase'

  if (!configured) {
    auth = createLocalAuthService()
    repo = createLocalRepository(useRuntimeConfig().public.apiBase)
    dataMode = 'demo'
  } else {
    const [{ getApp, getApps, initializeApp }, { getAuth }, { getFirestore }, { createFirebaseAuthService }, { createFirestoreRepository }] =
      await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore'),
        import('~/services/firebase-auth'),
        import('~/services/firestore-repository'),
      ])
    const app = getApps().length
      ? getApp()
      : initializeApp({
          apiKey: cfg.apiKey,
          authDomain: cfg.authDomain,
          projectId: cfg.projectId,
          storageBucket: cfg.storageBucket,
          messagingSenderId: cfg.messagingSenderId,
          appId: cfg.appId,
        })
    auth = createFirebaseAuthService(getAuth(app))
    repo = createFirestoreRepository(getFirestore(app))
    dataMode = 'firebase'
  }

  return { provide: { auth, repo, dataMode } }
})
