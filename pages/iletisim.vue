<script setup lang="ts">
// İletişim (SSG) — form istemci tarafında doğrulanır; gönderim simülasyondur.
usePageSeo({ title: 'İletişim', description: 'Spotify Mağaza klonu ile ilgili soru ve geri bildirimlerini ilet.' })
const toast = useToast()
const sending = ref(false)
const sent = ref(false)
const topics = [
  { value: 'siparis', label: 'Siparişim hakkında' },
  { value: 'iade', label: 'İade ve değişim' },
  { value: 'hesap', label: 'Hesap ve giriş' },
  { value: 'oneri', label: 'Öneri / geri bildirim' },
]
const { values, errors, validate, touch, reset } = useFormValidation(
  { name: '', email: '', topic: '', message: '', consent: false },
  {
    name: [rules.required('Adını yaz'), rules.minLength(2)],
    email: [rules.required('E-posta adresini yaz'), rules.email()],
    topic: [rules.required('Bir konu seç')],
    message: [rules.required('Mesajını yaz'), rules.minLength(20, 'Mesajın en az 20 karakter olmalı'), rules.maxLength(1000)],
    consent: [rules.required('Kişisel verilerin işlenmesine onay vermelisin')],
  },
)
async function submit() {
  if (!validate()) return
  sending.value = true
  await new Promise((r) => setTimeout(r, 800))
  sending.value = false
  sent.value = true
  reset()
  toast.success('Mesajın bize ulaştı. Teşekkürler!')
}
</script>

<template>
  <div class="container contact">
    <div class="contact__info">
      <h1>İletişim</h1>
      <p>Sorularını ve geri bildirimlerini formdan iletebilirsin. Hafta içi 1 iş günü içinde dönüş yaparız.</p>
      <ul>
        <li><AtomsIcon name="mail" :size="20" /> destek@ornek-proje.test</li>
        <li><AtomsIcon name="clock" :size="20" /> Hafta içi 09.00–18.00</li>
        <li><AtomsIcon name="info" :size="20" /> Bu bir ders projesidir; form gerçek bir yere gönderilmez.</li>
      </ul>
      <NuxtLink to="/sss" class="u">Önce sıkça sorulan sorulara göz at</NuxtLink>
    </div>
    <div class="contact__card">
      <div v-if="sent" class="contact__sent" role="status">
        <AtomsIcon name="check-circle" :size="48" />
        <h2>Mesajın alındı</h2>
        <p>En kısa sürede e-posta ile dönüş yapacağız.</p>
        <AtomsButton variant="outline" size="sm" @click="sent = false">Yeni mesaj gönder</AtomsButton>
      </div>
      <form v-else novalidate @submit.prevent="submit">
        <MoleculesFormField id="c-name" label="Adın" :error="errors.name" required>
          <template #default="{ invalid }"><AtomsInput id="c-name" v-model="values.name" autocomplete="name" :invalid="invalid" @blur="touch('name')" /></template>
        </MoleculesFormField>
        <MoleculesFormField id="c-email" label="E-posta" :error="errors.email" required>
          <template #default="{ invalid }"><AtomsInput id="c-email" v-model="values.email" type="email" autocomplete="email" :invalid="invalid" @blur="touch('email')" /></template>
        </MoleculesFormField>
        <MoleculesFormField id="c-topic" label="Konu" :error="errors.topic" required>
          <template #default="{ invalid }"><AtomsSelect id="c-topic" v-model="values.topic" :options="topics" placeholder="Konu seç" :invalid="invalid" /></template>
        </MoleculesFormField>
        <MoleculesFormField id="c-msg" label="Mesajın" :error="errors.message" :hint="`${values.message.length}/1000`" required>
          <template #default="{ invalid }"><AtomsTextarea id="c-msg" v-model="values.message" :rows="5" :maxlength="1000" :invalid="invalid" @blur="touch('message')" /></template>
        </MoleculesFormField>
        <div>
          <AtomsCheckbox v-model="values.consent" :invalid="Boolean(errors.consent)">
            <NuxtLink to="/gizlilik" class="u">Gizlilik politikası</NuxtLink> kapsamında bilgilerimin işlenmesini kabul ediyorum.
          </AtomsCheckbox>
          <p v-if="errors.consent" class="err" role="alert">{{ errors.consent }}</p>
        </div>
        <AtomsButton type="submit" :loading="sending">Gönder</AtomsButton>
      </form>
    </div>
  </div>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  padding-top: 64px;
  padding-bottom: 96px;
}
.contact h1 {
  font-size: clamp(36px, 5vw, 56px);
  letter-spacing: -0.04em;
}
.contact__info p {
  margin: 12px 0 24px;
  color: var(--text-sub);
}
.contact__info ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}
.contact__info li {
  display: flex;
  gap: 10px;
  align-items: center;
}
.contact__card {
  padding: 32px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
}
.contact__card form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.contact__card :deep(.input),
.contact__card :deep(.textarea),
.contact__card :deep(select) {
  background: var(--bg-base);
}
.contact__sent {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  color: var(--green);
}
.contact__sent h2 {
  color: var(--text);
}
.contact__sent p {
  color: var(--text-sub);
}
.u {
  text-decoration: underline;
}
.err {
  margin-top: 6px;
  font-size: 13px;
  color: var(--error);
}
@media (max-width: 1023px) {
  .contact {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
