<script setup lang="ts">
// Giriş (CSR) — ilk projedeki LoginView'in aynısı: önce e-posta, sonra şifre adımı.
// Oturum Firebase Auth ile açılır (.env yoksa demo modu). Zaten girişliyse guest middleware yönlendirir.
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Oturum aç' })
useSeoMeta({ description: 'Spotify hesabınla oturum aç.' })

const route = useRoute()
const auth = useAuthStore()
const { $dataMode } = useNuxtApp()
const target = computed(() => (typeof route.query.yonlendir === 'string' && route.query.yonlendir.startsWith('/') ? route.query.yonlendir : '/web-player'))

/* Adım 0: e-posta, adım 1: şifre */
const step = ref(0)
const email = ref('')
const password = ref('')
const showPw = ref(false)
const touched = ref(false)
const error = ref('')
const busy = ref(false)
const done = ref(false)
const pwInput = ref<HTMLInputElement | null>(null)

const emailOk = computed(() => isEmail(email.value))

async function next() {
  touched.value = true
  error.value = ''
  if (!emailOk.value) return
  step.value = 1
  await nextTick()
  pwInput.value?.focus()
}

async function signIn() {
  busy.value = true
  error.value = ''
  try {
    await auth.login(email.value, password.value)
    done.value = true
    setTimeout(() => navigateTo(target.value, { replace: true }), 1000)
  } catch (e) {
    error.value = authErrorMessage(e)
  } finally {
    busy.value = false
  }
}

/* Google / Facebook / Apple (bu projede simülasyon): kayıtlı e-posta alınır, şifre adımına geçilir */
const social = ref('')
const socialEmail = ref('')
const socialErr = ref('')
const socialInput = ref<HTMLInputElement | null>(null)
async function openSocial(name: string) {
  social.value = name
  socialEmail.value = ''
  socialErr.value = ''
  await nextTick()
  socialInput.value?.focus()
}
async function continueSocial() {
  const e = socialEmail.value.trim().toLowerCase()
  if (!isEmail(e)) {
    socialErr.value = 'Geçerli bir e-posta yaz.'
    return
  }
  social.value = ''
  email.value = e
  step.value = 1
  await nextTick()
  pwInput.value?.focus()
}
</script>

<template>
  <div class="auth">
    <div class="box">
      <NuxtLink to="/" class="logo" aria-label="Ana sayfa"><img src="/site/spotify-icon.png" alt="" /></NuxtLink>

      <!-- Giriş başarılı -->
      <div v-if="done" class="center" role="status">
        <div class="check-big">✓</div>
        <h2>Tekrar hoş geldin, {{ auth.user?.displayName }}!</h2>
        <p class="muted">Web çalara yönlendiriliyorsun…</p>
      </div>

      <!-- Adım 0: e-posta -->
      <template v-else-if="step === 0">
        <h1>Tekrar hoş geldin</h1>
        <form novalidate @submit.prevent="next">
          <label for="le">E-posta</label>
          <input id="le" v-model="email" type="email" autocomplete="email" :class="{ bad: touched && !emailOk }" :aria-invalid="touched && !emailOk" @blur="touched = true" />
          <p v-if="touched && !emailOk" class="err" role="alert"><span class="err-ico">!</span> Geçerli bir e-posta adresi gir.</p>
          <button type="submit" class="btn-green" :disabled="busy">Devam</button>
        </form>

        <div class="or">veya</div>

        <button type="button" class="btn-outline" @click="openSocial('Google')">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" /><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" /><path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2z" /><path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4.1 5.6-4.1z" /></svg>
          Google ile devam et
        </button>
        <button type="button" class="btn-outline" @click="openSocial('Facebook')">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2" /><path fill="#fff" d="M13.3 22v-7.3h2.4l.4-2.8h-2.8V10c0-.8.3-1.4 1.4-1.4h1.5V6.1c-.3 0-1.2-.1-2.2-.1-2.1 0-3.6 1.3-3.6 3.7v2.2H8v2.8h2.4V22z" /></svg>
          Facebook ile devam et
        </button>
        <button type="button" class="btn-outline" @click="openSocial('Apple')">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6 1.3-.1 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.5-1-2.5-4.1zM13.9 5c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z" /></svg>
          Apple ile devam et
        </button>

        <p class="have">Hesabın yok mu?</p>
        <NuxtLink :to="{ path: '/kayit', query: route.query }" class="link-strong">Kaydol</NuxtLink>
      </template>

      <!-- Adım 1: şifre -->
      <template v-else>
        <h1>Şifreni gir</h1>
        <form novalidate @submit.prevent="signIn">
          <p class="who">
            <span>{{ email }}</span>
            <button type="button" class="change" @click="step = 0; password = ''; error = ''">Değiştir</button>
          </p>
          <label for="lp">Şifre</label>
          <div class="pw">
            <input id="lp" ref="pwInput" v-model="password" :type="showPw ? 'text' : 'password'" autocomplete="current-password" :class="{ bad: error }" :aria-invalid="Boolean(error)" />
            <button type="button" class="eye" :aria-label="showPw ? 'Şifreyi gizle' : 'Şifreyi göster'" @click="showPw = !showPw">
              <svg v-if="!showPw" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
              <svg v-else viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7c1.8 0 3.3-.5 4.6-1.2" /></svg>
            </button>
          </div>
          <p v-if="error" class="err" role="alert"><span class="err-ico">!</span> {{ error }}</p>
          <button type="submit" class="btn-green" :disabled="busy || !password">{{ busy ? 'Oturum açılıyor…' : 'Oturum aç' }}</button>
        </form>
        <p class="have">Şifreni mi unuttun?</p>
        <NuxtLink to="/sifre-sifirla" class="link-strong">Parolanı sıfırla</NuxtLink>
      </template>

      <p class="legal">{{ $dataMode === 'demo' ? 'Bu bir okul projesidir. Hesaplar yalnızca bu tarayıcıda saklanır.' : 'Bu bir okul projesidir.' }}</p>
    </div>

    <!-- Google / Facebook / Apple penceresi (simülasyon) -->
    <div v-if="social" class="modal-bg" @click.self="social = ''">
      <form class="modal" role="dialog" aria-modal="true" :aria-label="`${social} ile devam et`" @submit.prevent="continueSocial">
        <h3>{{ social }} ile devam et</h3>
        <p>Bu okul projesinde {{ social }} girişi gerçek değil. Kayıtlı e-postanı yaz.</p>
        <input ref="socialInput" v-model="socialEmail" type="email" placeholder="ad@alan.com" aria-label="E-posta" />
        <p v-if="socialErr" class="err" role="alert"><span class="err-ico">!</span> {{ socialErr }}</p>
        <div class="modal-btns">
          <button type="button" class="btn-ghost" @click="social = ''">Vazgeç</button>
          <button type="submit" class="btn-green small">Devam</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.auth { min-height: 100vh; background: #121212; color: #fff; font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif; display: flex; justify-content: center; padding: 40px 16px 40px; }
.box { width: 100%; max-width: 324px; display: flex; flex-direction: column; }
.logo { align-self: center; margin-bottom: 14px; }
.logo img { display: block; width: 40px; height: 40px; border-radius: 50%;  }
h1 { text-align: center; font-size: clamp(40px, 4.6vw, 56px); font-weight: 800; letter-spacing: -0.04em; line-height: 1.12; margin: 0 0 32px; }
h2 { font-size: 26px; font-weight: 800; margin: 0 0 8px; }

form { display: flex; flex-direction: column; }
label { font-size: 14px; font-weight: 700; margin: 0 0 8px; }
input { height: 48px; padding: 0 14px; background: #121212; color: #fff; font: inherit; font-size: 16px; border: 1px solid #7c7c7c; border-radius: 4px; outline: 0; transition: border-color .15s, box-shadow .15s; }
input::placeholder { color: #8a8a8a; }
input:hover { border-color: #fff; }
input:focus { border-color: #fff; box-shadow: inset 0 0 0 1px #fff; }
input.bad { border-color: #f3727f; }
.err { display: flex; gap: 8px; align-items: flex-start; color: #f3727f; font-size: 14px; line-height: 1.4; margin: 8px 0 0; }
.err a { color: #fff; text-decoration: underline; }
.err-ico { flex-shrink: 0; width: 16px; height: 16px; border-radius: 50%; background: #f3727f; color: #121212; font-weight: 900; font-size: 11px; display: grid; place-items: center; margin-top: 2px; }

.btn-green { height: 48px; margin-top: 24px; border-radius: 999px; background: #1ED760; color: #000; font-weight: 800; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: transform .1s, background .15s; }
.btn-green:hover:not(:disabled) { transform: scale(1.04); background: #3be477; }
.btn-green:disabled { opacity: .5; cursor: not-allowed; }
.btn-green.small { margin: 0; height: 40px; padding: 0 22px; }
.or { text-align: center; margin: 24px 0 20px; font-size: 16px; }
.btn-outline { position: relative; height: 48px; margin-bottom: 8px; border: 1px solid #7c7c7c; border-radius: 999px; color: #fff; font-weight: 800; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: border-color .15s, transform .1s; }
.btn-outline:hover { border-color: #fff; transform: scale(1.02); }
.btn-outline svg { position: absolute; left: 22px; width: 22px; height: 22px; }
.have { text-align: center; color: #b3b3b3; margin: 48px 0 4px; font-size: 16px; }
.link-strong { align-self: center; font-weight: 800; color: #fff; font-size: 16px; }
.link-strong:hover { color: #1ED760; text-decoration: underline; }

.who { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: #1f1f1f; border-radius: 6px; padding: 12px 14px; margin: 0 0 20px; font-size: 14px; }
.who span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.change { color: #fff; font-weight: 700; text-decoration: underline; font-size: 14px; flex-shrink: 0; }
.pw { position: relative; }
.pw input { width: 100%; padding-right: 48px; }
.eye { position: absolute; right: 8px; top: 8px; width: 32px; height: 32px; display: grid; place-items: center; }
.eye svg { width: 20px; height: 20px; fill: none; stroke: #b3b3b3; stroke-width: 1.8; }

.center { text-align: center; display: flex; flex-direction: column; }
.center h1 { font-size: 36px; margin-bottom: 8px; }
.muted { color: #b3b3b3; margin: 0 0 8px; }
.check-big { width: 64px; height: 64px; margin: 10px auto 18px; border-radius: 50%; background: #1ED760; color: #000; font-size: 32px; font-weight: 900; display: grid; place-items: center; }
.legal { margin-top: auto; padding-top: 56px; text-align: center; color: #b3b3b3; font-size: 12px; }

.modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,.7); display: grid; place-items: center; padding: 16px; z-index: 50; }
.modal { width: min(380px, 100%); background: #242424; border-radius: 10px; padding: 24px; display: flex; flex-direction: column; gap: 14px; }
.modal h3 { font-size: 20px; font-weight: 800; margin: 0; }
.modal p { color: #b3b3b3; font-size: 14px; line-height: 1.5; margin: 0; }
.modal .err { color: #f3727f; }
.modal-btns { display: flex; justify-content: flex-end; gap: 10px; }
.btn-ghost { height: 40px; padding: 0 18px; border-radius: 999px; color: #fff; font-weight: 700; }
.btn-ghost:hover { background: #333; }
</style>
