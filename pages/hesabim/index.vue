<script setup lang="ts">
// Profilim — Firestore users/{uid} belgesi.
useHead({ title: 'Profilim' })
const auth = useAuthStore()
const toast = useToast()
const favorites = useFavoritesStore()
const { profile, loading, error, load, save } = useProfile()
const saving = ref(false)

const { values, errors, validate, touch, reset } = useFormValidation(
  { displayName: '', phone: '', birthDate: '', country: 'TR', marketing: false },
  {
    displayName: [rules.required('Ad boş olamaz'), rules.minLength(2), rules.maxLength(30)],
    phone: [rules.phoneTR()],
    birthDate: [rules.pattern(/^\d{4}-\d{2}-\d{2}$/, 'Tarihi YYYY-AA-GG biçiminde gir')],
  },
)
onMounted(async () => {
  await load()
  if (profile.value) {
    const p = profile.value
    reset({ displayName: p.displayName, phone: p.phone, birthDate: p.birthDate, country: p.country, marketing: p.marketing })
  }
})

async function submit() {
  if (!validate()) return
  saving.value = true
  try {
    await save({ ...values, displayName: values.displayName.trim() })
    toast.success('Profilin güncellendi.')
  } catch {
    toast.error('Profil kaydedilemedi.')
  } finally {
    saving.value = false
  }
}
const countries = [
  { value: 'TR', label: 'Türkiye' },
  { value: 'DE', label: 'Almanya' },
  { value: 'NL', label: 'Hollanda' },
  { value: 'GB', label: 'Birleşik Krallık' },
]
</script>

<template>
  <section class="acc-page">
    <h1>Profilim</h1>
    <div class="cards">
      <NuxtLink to="/hesabim/siparisler" class="card"><AtomsIcon name="box" /><span>Siparişlerim</span></NuxtLink>
      <NuxtLink to="/hesabim/favoriler" class="card"><AtomsIcon name="heart" /><span>{{ favorites.count }} favori</span></NuxtLink>
      <NuxtLink to="/hesabim/adresler" class="card"><AtomsIcon name="pin" /><span>Adreslerim</span></NuxtLink>
      <NuxtLink to="/" class="card card--premium"><AtomsIcon name="music" /><span>Planın: Ücretsiz · Premium’a geç</span></NuxtLink>
    </div>

    <div v-if="loading" class="acc-page__loading"><AtomsSpinner /></div>
    <MoleculesErrorState v-else-if="error" :message="error" @retry="load" />
    <form v-else class="pf" novalidate @submit.prevent="submit">
      <h2>Profil bilgileri</h2>
      <MoleculesFormField id="pf-email" label="E-posta" hint="E-posta adresi giriş bilgindir, buradan değiştirilemez.">
        <AtomsInput id="pf-email" :model-value="auth.user?.email ?? ''" disabled />
      </MoleculesFormField>
      <MoleculesFormField id="pf-name" label="Ad" :error="errors.displayName" required>
        <template #default="{ invalid }"><AtomsInput id="pf-name" v-model="values.displayName" :invalid="invalid" @blur="touch('displayName')" /></template>
      </MoleculesFormField>
      <div class="pf__row">
        <MoleculesFormField id="pf-phone" label="Cep telefonu" :error="errors.phone">
          <template #default="{ invalid }"><AtomsInput id="pf-phone" v-model="values.phone" type="tel" placeholder="05XX XXX XX XX" :invalid="invalid" @blur="touch('phone')" /></template>
        </MoleculesFormField>
        <MoleculesFormField id="pf-birth" label="Doğum tarihi" :error="errors.birthDate">
          <template #default="{ invalid }"><AtomsInput id="pf-birth" v-model="values.birthDate" placeholder="1999-04-23" :invalid="invalid" @blur="touch('birthDate')" /></template>
        </MoleculesFormField>
      </div>
      <MoleculesFormField id="pf-country" label="Ülke">
        <AtomsSelect id="pf-country" v-model="values.country" :options="countries" />
      </MoleculesFormField>
      <AtomsToggle v-model="values.marketing" label="Kampanya ve yeni ürün e-postaları" />
      <div class="pf__actions">
        <AtomsButton type="submit" :loading="saving">Profili kaydet</AtomsButton>
      </div>
    </form>
  </section>
</template>

<style scoped>
.acc-page h1 {
  font-size: 32px;
  letter-spacing: -0.02em;
  margin-bottom: 20px;
}
.acc-page__loading {
  display: grid;
  place-items: center;
  min-height: 200px;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
  margin-bottom: 32px;
}
.card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  font-weight: 700;
  transition: background-color 0.15s;
}
.card:hover {
  background: var(--bg-highlight);
}
.card--premium {
  background: linear-gradient(135deg, #af2896, #509bf5);
  color: #fff;
}
.pf {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 560px;
}
.pf h2 {
  font-size: 22px;
}
.pf__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.pf__actions {
  margin-top: 8px;
}
@media (max-width: 767px) {
  .pf__row {
    grid-template-columns: 1fr;
  }
}
</style>
