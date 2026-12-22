// Ürün yorumları (Firestore: reviews). Herkes okuyabilir, yalnızca giriş yapan kullanıcı yazabilir.
import type { Review } from '~/types'

export function useReviews() {
  const auth = useAuthStore()
  const reviews = ref<Review[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function run(task: () => Promise<Review[]>, failMessage: string) {
    loading.value = true
    error.value = null
    try {
      reviews.value = await task()
    } catch {
      error.value = failMessage
    } finally {
      loading.value = false
    }
  }

  const loadForProduct = (productId: string) => run(() => useNuxtApp().$repo.listProductReviews(productId), 'Yorumlar yüklenemedi.')
  const loadMine = () => run(() => (auth.user ? useNuxtApp().$repo.listUserReviews(auth.user.uid) : Promise.resolve([])), 'Yorumların yüklenemedi.')

  async function add(input: { productId: string; productTitle: string; rating: number; title: string; body: string }) {
    if (!auth.user) throw new Error('Yorum için giriş gerekli')
    const review = await useNuxtApp().$repo.addReview({ ...input, uid: auth.user.uid, userName: auth.user.displayName || 'Spotify kullanıcısı' })
    reviews.value = [review, ...reviews.value]
    return review
  }

  async function remove(id: string) {
    if (!auth.user) return
    await useNuxtApp().$repo.deleteReview(auth.user.uid, id)
    reviews.value = reviews.value.filter((r) => r.id !== id)
  }

  const average = computed(() => (reviews.value.length ? reviews.value.reduce((s, r) => s + r.rating, 0) / reviews.value.length : 0))

  return { reviews, loading, error, average, loadForProduct, loadMine, add, remove }
}
