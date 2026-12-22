<script setup lang="ts">
// Organism: ürün değerlendirmeleri (Firestore: reviews). Liste + yorum formu (giriş gerekli).
const props = defineProps<{ productId: string; productTitle: string }>()
const auth = useAuthStore()
const toast = useToast()
const { requireLogin } = useAuth()
const { reviews, loading, error, average, loadForProduct, add } = useReviews()
const sending = ref(false)

const { values, errors, validate, touch, reset } = useFormValidation(
  { rating: 0, title: '', body: '' },
  {
    rating: [rules.minNumber(1, 'Lütfen 1–5 arası puan ver')],
    title: [rules.required('Başlık yaz'), rules.maxLength(60)],
    body: [rules.required('Yorumunu yaz'), rules.minLength(10, 'Yorumun en az 10 karakter olmalı'), rules.maxLength(1000)],
  },
)
const myReview = computed(() => reviews.value.find((r) => r.uid === auth.user?.uid))

onMounted(() => loadForProduct(props.productId))

async function submit() {
  if (!requireLogin('Yorum yapmak için giriş yap.')) return
  if (!validate()) return
  sending.value = true
  try {
    await add({ productId: props.productId, productTitle: props.productTitle, rating: Number(values.rating), title: values.title.trim(), body: values.body.trim() })
    reset()
    toast.success('Yorumun yayınlandı. Teşekkürler!')
  } catch {
    toast.error('Yorumun gönderilemedi.')
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section id="degerlendirmeler" class="rs">
    <header class="rs__head">
      <h2>Kullanıcı değerlendirmeleri</h2>
      <p v-if="reviews.length" class="rs__avg">
        <AtomsRating :model-value="average" :size="18" /> <strong>{{ average.toFixed(1) }}</strong> · {{ reviews.length }} yorum
      </p>
    </header>

    <div class="rs__layout">
      <div class="rs__list">
        <div v-if="loading" class="rs__loading"><AtomsSpinner :size="28" /></div>
        <MoleculesErrorState v-else-if="error" :message="error" @retry="loadForProduct(productId)" />
        <MoleculesEmptyState v-else-if="!reviews.length" icon="star" title="Henüz yorum yok" text="Bu ürünü ilk değerlendiren sen ol." />
        <MoleculesReviewItem v-for="r in reviews" v-else :key="r.id" :review="r" />
      </div>

      <div class="rs__form-wrap">
        <h3>Yorum yaz</h3>
        <p v-if="!auth.user" class="rs__login">
          Yorum yapmak için oturum açmalısın.
          <AtomsButton variant="white" size="sm" @click="requireLogin('Yorum yapmak için giriş yap.')">Oturum aç</AtomsButton>
        </p>
        <p v-else-if="myReview" class="rs__login">Bu ürünü değerlendirdin, teşekkürler! Yorumlarını Hesabım › Yorumlarım sayfasından yönetebilirsin.</p>
        <form v-else class="rs__form" novalidate @submit.prevent="submit">
          <div>
            <p class="rs__label" id="rate-label">Puanın</p>
            <AtomsRating v-model="values.rating" :readonly="false" :size="28" :invalid="Boolean(errors.rating)" aria-labelledby="rate-label" />
            <p v-if="errors.rating" class="rs__err" role="alert">{{ errors.rating }}</p>
          </div>
          <MoleculesFormField id="rv-title" label="Başlık" :error="errors.title">
            <template #default="{ invalid }"><AtomsInput id="rv-title" v-model="values.title" :maxlength="60" :invalid="invalid" @blur="touch('title')" /></template>
          </MoleculesFormField>
          <MoleculesFormField id="rv-body" label="Yorumun" :error="errors.body" :hint="`${values.body.length}/1000`">
            <template #default="{ invalid }"><AtomsTextarea id="rv-body" v-model="values.body" :rows="4" :maxlength="1000" :invalid="invalid" @blur="touch('body')" /></template>
          </MoleculesFormField>
          <AtomsButton type="submit" :loading="sending">Yorumu gönder</AtomsButton>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rs__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}
.rs__head h2 {
  font-size: 24px;
  letter-spacing: -0.02em;
}
.rs__avg {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-sub);
}
.rs__layout {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 40px;
  align-items: start;
}
.rs__loading {
  display: grid;
  place-items: center;
  padding: 40px;
}
.rs__form-wrap {
  padding: 24px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
}
.rs__form-wrap h3 {
  margin-bottom: 12px;
}
.rs__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.rs__label {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 6px;
}
.rs__err {
  margin-top: 6px;
  font-size: 13px;
  color: var(--error);
}
.rs__login {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  color: var(--text-sub);
  font-size: 14px;
}
@media (max-width: 1023px) {
  .rs__layout {
    grid-template-columns: 1fr;
  }
}
</style>
