<script setup lang="ts">
// Şifre sıfırlama (CSR) — Firebase sendPasswordResetEmail. Görünüm, giriş sayfasıyla (ilk projedeki LoginView) aynı.
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Şifreni sıfırla' })

const auth = useAuthStore()
const { $dataMode } = useNuxtApp()
const loading = ref(false)
const sent = ref(false)
const formError = ref('')
const { values, errors, validate, touch } = useFormValidation({ email: '' }, { email: [rules.required('E-posta adresini gir'), rules.email()] })

async function submit() {
  formError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await auth.resetPassword(values.email)
    sent.value = true
  } catch (err) {
    formError.value = authErrorMessage(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth">
    <div class="box">
      <NuxtLink to="/" class="logo" aria-label="Ana sayfa"><img src="/site/spotify-icon.png" alt="" /></NuxtLink>

      <template v-if="!sent">
        <h1>Parolanı sıfırla</h1>
        <p class="lead">Hesabına bağlı e-posta adresini gir, sana şifre sıfırlama bağlantısı gönderelim.</p>
        <form novalidate @submit.prevent="submit">
          <label for="reset-email">E-posta</label>
          <input id="reset-email" v-model="values.email" type="email" autocomplete="email" :class="{ bad: errors.email }" :aria-invalid="Boolean(errors.email)" @blur="touch('email')" />
          <p v-if="errors.email" class="err" role="alert"><span class="err-ico">!</span> {{ errors.email }}</p>
          <p v-if="formError" class="err" role="alert"><span class="err-ico">!</span> {{ formError }}</p>
          <button type="submit" class="btn-green" :disabled="loading">{{ loading ? 'Gönderiliyor…' : 'Bağlantı gönder' }}</button>
        </form>
      </template>
      <div v-else class="center" role="status">
        <div class="check-big">✓</div>
        <h2>E-postanı kontrol et</h2>
        <p v-if="$dataMode === 'firebase'" class="muted"><strong>{{ values.email }}</strong> adresine bir sıfırlama bağlantısı gönderdik. Bağlantı birkaç dakika içinde gelir.</p>
        <p v-else class="muted">Demo modunda e-posta gönderilmez. Firebase yapılandırıldığında <strong>{{ values.email }}</strong> adresine bağlantı gönderilecek.</p>
      </div>

      <p class="have">Şifreni hatırladın mı?</p>
      <NuxtLink to="/giris" class="link-strong">Oturum aç</NuxtLink>

      <p class="legal">{{ $dataMode === 'demo' ? 'Bu bir okul projesidir. Hesaplar yalnızca bu tarayıcıda saklanır.' : 'Bu bir okul projesidir.' }}</p>
    </div>
  </div>
</template>

<style scoped>
.auth { min-height: 100vh; background: #121212; color: #fff; font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif; display: flex; justify-content: center; padding: 40px 16px 40px; }
.box { width: 100%; max-width: 324px; display: flex; flex-direction: column; }
.logo { align-self: center; margin-bottom: 14px; }
.logo img { display: block; width: 40px; height: 40px; border-radius: 50%; }
h1 { text-align: center; font-size: clamp(40px, 4.6vw, 56px); font-weight: 800; letter-spacing: -0.04em; line-height: 1.12; margin: 0 0 20px; }
h2 { font-size: 26px; font-weight: 800; margin: 0 0 8px; }
.lead { text-align: center; color: #b3b3b3; font-size: 14px; line-height: 1.5; margin: 0 0 24px; }
form { display: flex; flex-direction: column; }
label { font-size: 14px; font-weight: 700; margin: 0 0 8px; }
input { height: 48px; padding: 0 14px; background: #121212; color: #fff; font: inherit; font-size: 16px; border: 1px solid #7c7c7c; border-radius: 4px; outline: 0; transition: border-color .15s, box-shadow .15s; }
input:hover { border-color: #fff; }
input:focus { border-color: #fff; box-shadow: inset 0 0 0 1px #fff; }
input.bad { border-color: #f3727f; }
.err { display: flex; gap: 8px; align-items: flex-start; color: #f3727f; font-size: 14px; line-height: 1.4; margin: 8px 0 0; }
.err-ico { flex-shrink: 0; width: 16px; height: 16px; border-radius: 50%; background: #f3727f; color: #121212; font-weight: 900; font-size: 11px; display: grid; place-items: center; margin-top: 2px; }
.btn-green { height: 48px; margin-top: 24px; border-radius: 999px; background: #1ED760; color: #000; font-weight: 800; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: transform .1s, background .15s; }
.btn-green:hover:not(:disabled) { transform: scale(1.04); background: #3be477; }
.btn-green:disabled { opacity: .5; cursor: not-allowed; }
.have { text-align: center; color: #b3b3b3; margin: 48px 0 4px; font-size: 16px; }
.link-strong { align-self: center; font-weight: 800; color: #fff; font-size: 16px; }
.link-strong:hover { color: #1ED760; text-decoration: underline; }
.center { text-align: center; display: flex; flex-direction: column; }
.muted { color: #b3b3b3; margin: 0 0 8px; line-height: 1.5; }
.check-big { width: 64px; height: 64px; margin: 10px auto 18px; border-radius: 50%; background: #1ED760; color: #000; font-size: 32px; font-weight: 900; display: grid; place-items: center; }
.legal { margin-top: auto; padding-top: 56px; text-align: center; color: #b3b3b3; font-size: 12px; }
</style>
