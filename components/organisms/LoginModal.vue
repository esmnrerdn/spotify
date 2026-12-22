<script setup lang="ts">
// Organism: giriş modalı (favori/yorum gibi giriş gerektiren eylemlerde açılır).
const ui = useUiStore()
const auth = useAuthStore()
const toast = useToast()
const route = useRoute()
const loading = ref(false)
const formError = ref('')
const open = computed({ get: () => ui.loginModal.open, set: (v: boolean) => (v ? ui.openLoginModal(ui.loginModal.reason) : ui.closeLoginModal()) })

const { values, errors, validate, touch, reset } = useFormValidation(
  { email: '', password: '' },
  { email: [rules.required('E-posta adresini gir'), rules.email()], password: [rules.required('Şifreni gir')] },
)
watch(open, (v) => {
  if (v) {
    reset()
    formError.value = ''
  }
})

async function submit() {
  formError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await auth.login(values.email, values.password)
    ui.closeLoginModal()
    toast.success(`Tekrar hoş geldin, ${auth.user?.displayName ?? ''}!`)
  } catch (err) {
    formError.value = authErrorMessage(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <MoleculesModal v-model:open="open" title="Spotify’da oturum aç" size="sm">
    <p v-if="ui.loginModal.reason" class="lm__reason">{{ ui.loginModal.reason }}</p>
    <p v-if="formError" class="lm__error" role="alert"><AtomsIcon name="alert" :size="18" /> {{ formError }}</p>
    <form class="lm" novalidate @submit.prevent="submit">
      <MoleculesFormField id="lm-email" label="E-posta adresi" :error="errors.email">
        <template #default="{ invalid }"><AtomsInput id="lm-email" v-model="values.email" type="email" autocomplete="email" :invalid="invalid" @blur="touch('email')" /></template>
      </MoleculesFormField>
      <MoleculesFormField id="lm-pass" label="Şifre" :error="errors.password">
        <template #default="{ invalid }"><AtomsInput id="lm-pass" v-model="values.password" type="password" autocomplete="current-password" :invalid="invalid" @blur="touch('password')" /></template>
      </MoleculesFormField>
      <AtomsButton type="submit" block :loading="loading">Oturum aç</AtomsButton>
    </form>
    <p class="lm__alt">
      <NuxtLink to="/sifre-sifirla">Şifreni mi unuttun?</NuxtLink>
    </p>
    <p class="lm__alt">
      Hesabın yok mu? <NuxtLink :to="`/kayit?yonlendir=${encodeURIComponent(route.fullPath)}`">Spotify’a kaydol</NuxtLink>
    </p>
  </MoleculesModal>
</template>

<style scoped>
.lm {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.lm__reason {
  color: var(--text-sub);
  margin-bottom: 16px;
}
.lm__error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  margin-bottom: 16px;
  border-radius: var(--radius-xs);
  background: var(--error-strong);
  font-size: 14px;
}
.lm__alt {
  margin-top: 16px;
  text-align: center;
  font-size: 14px;
  color: var(--text-sub);
}
.lm__alt a {
  color: var(--text);
  text-decoration: underline;
}
</style>
