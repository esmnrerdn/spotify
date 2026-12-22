<script setup lang="ts">
// Kayıt (CSR) — ilk projedeki SignupView'in aynısı: e-posta → şifre → bilgiler → koşullar.
// Hesap Firebase Authentication ile açılır, profil Firestore'a yazılır (.env yoksa demo modu).
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Kaydol' })
useSeoMeta({ description: 'Ücretsiz Spotify hesabı oluştur.' })

const route = useRoute()
const auth = useAuthStore()
const { $dataMode } = useNuxtApp()
const target = computed(() => (typeof route.query.yonlendir === 'string' && route.query.yonlendir.startsWith('/') ? route.query.yonlendir : '/web-player'))

/* Adımlar: 0 = e-posta, 1 = şifre, 2 = bilgiler, 3 = koşullar, 4 = tamam */
const step = ref(0)
const error = ref('')
const busy = ref(false)

const form = reactive({ email: '', password: '', name: '', day: '', month: '' as number | '', year: '', gender: '', marketing: false, share: false })
const touched = reactive({ email: false, name: false, birth: false, gender: false })

/* ---------- 1. E-posta ---------- */
const emailOk = computed(() => isEmail(form.email))
function nextFromEmail() {
  touched.email = true
  error.value = ''
  if (!emailOk.value) return
  step.value = 1
}

/* ---------- 2. Şifre ---------- */
const showPw = ref(false)
const pwRules = computed(() => passwordChecks(form.password))
const pwOk = computed(() => pwRules.value.every((r) => r.ok))

/* ---------- 3. Bilgiler ---------- */
const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
const genders = ['Erkek', 'Kadın', 'Non-binary', 'Başka bir şey', 'Belirtmemeyi tercih ediyorum']
const nameOk = computed(() => form.name.trim().length > 0)
const birth = computed(() => {
  const d = Number(form.day)
  const m = Number(form.month)
  const y = Number(form.year)
  if (!d || !m || !y) return null
  const date = new Date(y, m - 1, d)
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null
  return date
})
const birthError = computed(() => {
  if (!touched.birth) return ''
  if (!birth.value) return 'Geçerli bir doğum tarihi gir.'
  const age = (Date.now() - birth.value.getTime()) / (365.25 * 24 * 3600 * 1000)
  if (age < 13) return 'Spotify hesabı oluşturmak için yaşın yeterli değil.'
  if (age > 120) return 'Doğum yılını kontrol et.'
  return ''
})
const infoOk = computed(() => nameOk.value && birth.value !== null && !birthError.value && form.gender !== '')
function nextFromInfo() {
  touched.name = true
  touched.birth = true
  touched.gender = true
  if (infoOk.value) step.value = 3
}

/* ---------- 4. Kaydol ---------- */
async function finish() {
  busy.value = true
  error.value = ''
  try {
    // saat dilimi kaymasın diye tarihi elle biçimlendir
    const birthDate = `${form.year}-${String(form.month).padStart(2, '0')}-${String(form.day).padStart(2, '0')}`
    await auth.register(form.name, form.email, form.password, !form.marketing, birthDate)
    step.value = 4
    setTimeout(() => navigateTo(target.value, { replace: true }), 1400)
  } catch (e) {
    error.value = authErrorMessage(e)
  } finally {
    busy.value = false
  }
}

function back() {
  error.value = ''
  step.value = Math.max(0, step.value - 1)
}

/* ---------- Google / Apple (bu projede simülasyon): e-posta alınır, şifre adımına geçilir ---------- */
const social = ref('')
const socialEmail = ref('')
const socialInput = ref<HTMLInputElement | null>(null)
async function openSocial(name: string) {
  social.value = name
  socialEmail.value = ''
  await nextTick()
  socialInput.value?.focus()
}
function continueSocial() {
  const e = socialEmail.value.trim()
  if (!isEmail(e)) return
  form.email = e
  social.value = ''
  step.value = 1
}

const titles: Record<number, string> = { 1: 'Bir şifre oluştur', 2: 'Kendinden bahset', 3: 'Hüküm ve Koşullar' }
const stepInfo = computed(() => ({ n: step.value, total: 3, title: titles[step.value] ?? '' }))
</script>

<template>
  <div class="signup">
    <div class="box">
      <NuxtLink to="/" class="logo" aria-label="Ana sayfa"><img src="/site/spotify-icon.png" alt="" /></NuxtLink>

      <!-- ===== Adım 0: e-posta ===== -->
      <template v-if="step === 0">
        <h1>Dinlemeye başlamak için kaydol</h1>

        <form novalidate @submit.prevent="nextFromEmail">
          <label for="email">E-posta adresi</label>
          <input
            id="email" v-model="form.email" type="email" autocomplete="email" placeholder="ad@alan.com"
            :class="{ bad: touched.email && !emailOk }" :aria-invalid="touched.email && !emailOk" @blur="touched.email = true"
          />
          <p v-if="touched.email && !emailOk" class="err" role="alert">
            <span class="err-ico">!</span> Bu e-posta geçersiz. Şu şekilde yazıldığından emin ol: ornek@email.com
          </p>
          <button type="submit" class="btn-green">İleri</button>
        </form>

        <div class="or"><span>veya</span></div>

        <button type="button" class="btn-outline" @click="openSocial('Google')">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.2 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z" /></svg>
          Google ile kaydol
        </button>
        <button type="button" class="btn-outline" @click="openSocial('Apple')">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6 1.3-.1 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.5-1-2.5-4.1zM13.9 5c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z" /></svg>
          Apple ile kaydol
        </button>

        <p class="have">Hesabın var mı?</p>
        <NuxtLink :to="{ path: '/giris', query: route.query }" class="login-link">Oturum aç</NuxtLink>
      </template>

      <!-- ===== Adım 1–3: ilerleme çubuğu ve başlık ===== -->
      <template v-else-if="step < 4">
        <div class="progress"><span :style="{ width: (stepInfo.n / stepInfo.total) * 100 + '%' }"></span></div>
        <div class="step-head">
          <button type="button" class="back" aria-label="Geri" @click="back">
            <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div>
            <small>Adım {{ stepInfo.n }}/{{ stepInfo.total }}</small>
            <b>{{ stepInfo.title }}</b>
          </div>
        </div>

        <!-- Adım 1: şifre -->
        <form v-if="step === 1" novalidate class="step" @submit.prevent="pwOk && (step = 2)">
          <label for="pw">Şifre</label>
          <div class="pw">
            <input id="pw" v-model="form.password" :type="showPw ? 'text' : 'password'" autocomplete="new-password" />
            <button type="button" class="eye" :aria-label="showPw ? 'Şifreyi gizle' : 'Şifreyi göster'" @click="showPw = !showPw">
              <svg v-if="!showPw" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
              <svg v-else viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7c1.8 0 3.3-.5 4.6-1.2" /></svg>
            </button>
          </div>
          <p class="rules-title">Şifren en az şunları içermeli:</p>
          <ul class="rules">
            <li v-for="r in pwRules" :key="r.t" :class="{ ok: r.ok }">
              <span class="dot"></span>{{ r.t }}
            </li>
          </ul>
          <button type="submit" class="btn-green" :disabled="!pwOk">İleri</button>
        </form>

        <!-- Adım 2: bilgiler -->
        <form v-else-if="step === 2" novalidate class="step" @submit.prevent="nextFromInfo">
          <label for="name">Ad</label>
          <small class="hint">Bu ad, profilinde görünecek</small>
          <input id="name" v-model="form.name" autocomplete="name" :class="{ bad: touched.name && !nameOk }" :aria-invalid="touched.name && !nameOk" @blur="touched.name = true" />
          <p v-if="touched.name && !nameOk" class="err" role="alert"><span class="err-ico">!</span> Profilin için bir ad gir.</p>

          <label>Doğum tarihi</label>
          <small class="hint">Neden doğum tarihini istiyoruz? Yaşa uygun içerik sunabilmek için.</small>
          <div class="dob">
            <input v-model="form.day" inputmode="numeric" maxlength="2" placeholder="gg" aria-label="Gün" @blur="touched.birth = true" />
            <select v-model="form.month" aria-label="Ay" @blur="touched.birth = true">
              <option value="" disabled>Ay</option>
              <option v-for="(m, i) in months" :key="m" :value="i + 1">{{ m }}</option>
            </select>
            <input v-model="form.year" inputmode="numeric" maxlength="4" placeholder="yyyy" aria-label="Yıl" @blur="touched.birth = true" />
          </div>
          <p v-if="birthError" class="err" role="alert"><span class="err-ico">!</span> {{ birthError }}</p>

          <label>Cinsiyet</label>
          <small class="hint">Cinsiyetin, sana daha uygun öneriler ve reklamlar sunmamıza yardımcı olur.</small>
          <div class="genders">
            <label v-for="g in genders" :key="g" class="radio">
              <input v-model="form.gender" type="radio" name="gender" :value="g" />
              <span></span>{{ g }}
            </label>
          </div>
          <p v-if="touched.gender && !form.gender" class="err" role="alert"><span class="err-ico">!</span> Cinsiyetini seç.</p>

          <button type="submit" class="btn-green">İleri</button>
        </form>

        <!-- Adım 3: koşullar -->
        <form v-else class="step" @submit.prevent="finish">
          <label class="check">
            <input v-model="form.marketing" type="checkbox" />
            <span></span>Spotify'dan pazarlama mesajları almak istemiyorum
          </label>
          <label class="check">
            <input v-model="form.share" type="checkbox" />
            <span></span>Kayıt verilerimi pazarlama amacıyla Spotify'ın içerik sağlayıcılarıyla paylaş.
          </label>
          <p class="terms">"Kaydol" düğmesine tıklayarak Spotify Kullanım Koşulları'nı kabul etmiş olursun. {{ $dataMode === 'demo' ? 'Bu bir okul projesidir; bilgilerin yalnızca bu tarayıcıda saklanır.' : 'Bu bir okul projesidir.' }}</p>
          <p v-if="error" class="err" role="alert"><span class="err-ico">!</span> {{ error }}</p>
          <button type="submit" class="btn-green" :disabled="busy">{{ busy ? 'Hesap oluşturuluyor…' : 'Kaydol' }}</button>
        </form>
      </template>

      <!-- ===== Başarılı ===== -->
      <div v-else class="done" role="status">
        <div class="check-big">✓</div>
        <h2>Hoş geldin, {{ form.name }}!</h2>
        <p>Hesabın oluşturuldu. Web çalara yönlendiriliyorsun…</p>
      </div>
    </div>

    <!-- Google / Apple penceresi (simülasyon) -->
    <div v-if="social" class="modal-bg" @click.self="social = ''">
      <form class="modal" role="dialog" aria-modal="true" :aria-label="`${social} ile devam et`" @submit.prevent="continueSocial">
        <h3>{{ social }} ile devam et</h3>
        <p>Bu okul projesinde {{ social }} girişi gerçek değil. Devam etmek için kullanmak istediğin e-postayı yaz.</p>
        <input ref="socialInput" v-model="socialEmail" type="email" placeholder="ad@alan.com" aria-label="E-posta" />
        <div class="modal-btns">
          <button type="button" class="btn-ghost" @click="social = ''">Vazgeç</button>
          <button type="submit" class="btn-green small">Devam</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.signup { min-height: 100vh; background: #121212; color: #fff; font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif; display: flex; justify-content: center; padding: 40px 16px 60px; }
.box { width: 100%; max-width: 324px; display: flex; flex-direction: column; }
.logo { align-self: center; margin-bottom: 14px; }
.logo img { display: block; width: 40px; height: 40px; border-radius: 50%;  }
h1 { text-align: center; font-size: clamp(36px, 4vw, 48px); font-weight: 800; letter-spacing: -0.04em; line-height: 1.1; margin: 0 0 40px; }

form { display: flex; flex-direction: column; }
label { font-size: 14px; font-weight: 700; margin: 0 0 8px; }
.hint { color: #b3b3b3; font-size: 14px; margin: -4px 0 8px; line-height: 1.4; }
input, select {
  height: 48px; padding: 0 14px; background: #121212; color: #fff; font: inherit; font-size: 16px;
  border: 1px solid #7c7c7c; border-radius: 4px; outline: 0; transition: border-color .15s, box-shadow .15s;
}
input::placeholder { color: #8a8a8a; }
input:hover, select:hover { border-color: #fff; }
input:focus, select:focus { border-color: #fff; box-shadow: inset 0 0 0 1px #fff; }
input.bad { border-color: #f3727f; }
.err { display: flex; gap: 8px; align-items: flex-start; color: #f3727f; font-size: 14px; line-height: 1.4; margin: 8px 0 0; }
.err a { color: #fff; text-decoration: underline; }
.err-ico { flex-shrink: 0; width: 16px; height: 16px; border-radius: 50%; background: #f3727f; color: #121212; font-weight: 900; font-size: 11px; display: grid; place-items: center; margin-top: 2px; }

.btn-green { height: 48px; margin-top: 24px; border-radius: 999px; background: #1ED760; color: #000; font-weight: 800; font-size: 16px; transition: transform .1s, background .15s; }
.btn-green:hover:not(:disabled) { transform: scale(1.04); background: #3be477; }
.btn-green:disabled { opacity: .5; cursor: not-allowed; }
.btn-green.small { margin: 0; height: 40px; padding: 0 22px; }
.or { text-align: center; margin: 24px 0 20px; font-size: 16px; }
.btn-outline { position: relative; height: 48px; margin-bottom: 8px; border: 1px solid #7c7c7c; border-radius: 999px; color: #fff; font-weight: 800; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: border-color .15s, transform .1s; }
.btn-outline:hover { border-color: #fff; transform: scale(1.02); }
.btn-outline svg { position: absolute; left: 22px; width: 22px; height: 22px; }
.have { text-align: center; color: #b3b3b3; margin: 48px 0 4px; font-size: 16px; }
.login-link { align-self: center; font-weight: 800; color: #fff; font-size: 16px; }
.login-link:hover { color: #1ED760; text-decoration: underline; }

/* Adımlar */
.progress { height: 2px; background: #535353; margin: 0 -16px 24px; }
.progress span { display: block; height: 100%; background: #1ED760; transition: width .3s; }
.step-head { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; }
.back { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; flex-shrink: 0; }
.back:hover { background: #2a2a2a; }
.back svg { width: 22px; height: 22px; fill: none; stroke: #b3b3b3; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.step-head small { display: block; color: #b3b3b3; font-size: 14px; }
.step-head b { font-size: 16px; }
.step label:not(:first-child):not(.radio):not(.check) { margin-top: 20px; }

.pw { position: relative; }
.pw input { width: 100%; padding-right: 48px; }
.eye { position: absolute; right: 8px; top: 8px; width: 32px; height: 32px; display: grid; place-items: center; }
.eye svg { width: 20px; height: 20px; fill: none; stroke: #b3b3b3; stroke-width: 1.8; }
.rules-title { font-size: 14px; font-weight: 700; margin: 16px 0 8px; }
.rules { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; font-size: 14px; }
.rules li { display: flex; align-items: center; gap: 8px; color: #fff; }
.dot { width: 12px; height: 12px; border-radius: 50%; border: 1px solid #b3b3b3; flex-shrink: 0; transition: background .15s, border-color .15s; }
.rules li.ok .dot { background: #1ED760; border-color: #1ED760; }

.dob { display: grid; grid-template-columns: 1fr 2fr 1.3fr; gap: 8px; }
.dob input, .dob select { width: 100%; min-width: 0; }
select { appearance: none; background-image: linear-gradient(45deg, transparent 50%, #b3b3b3 50%), linear-gradient(135deg, #b3b3b3 50%, transparent 50%); background-position: calc(100% - 18px) 50%, calc(100% - 13px) 50%; background-size: 5px 5px; background-repeat: no-repeat; }

.genders { display: flex; flex-wrap: wrap; gap: 10px 18px; }
.radio, .check { display: flex; align-items: center; gap: 10px; font-weight: 500; font-size: 14px; cursor: pointer; margin: 0; }
.radio input, .check input { position: absolute; opacity: 0; width: 0; height: 0; }
.radio span { width: 16px; height: 16px; border-radius: 50%; border: 1px solid #b3b3b3; flex-shrink: 0; }
.radio input:checked + span { border: 5px solid #1ED760; }
.radio input:focus-visible + span, .check input:focus-visible + span { outline: 2px solid #fff; outline-offset: 2px; }
.check { align-items: flex-start; background: #1f1f1f; padding: 14px; border-radius: 6px; margin-bottom: 10px; line-height: 1.4; }
.check span { width: 16px; height: 16px; border-radius: 3px; border: 1px solid #b3b3b3; flex-shrink: 0; margin-top: 2px; }
.check input:checked + span { background: #1ED760; border-color: #1ED760; box-shadow: inset 0 0 0 3px #1f1f1f; }
.terms { color: #b3b3b3; font-size: 13px; line-height: 1.5; margin: 12px 0 0; }

.done { text-align: center; margin-top: 30px; }
.check-big { width: 64px; height: 64px; margin: 0 auto 18px; border-radius: 50%; background: #1ED760; color: #000; font-size: 32px; font-weight: 900; display: grid; place-items: center; }
.done h2 { font-size: 28px; font-weight: 800; margin: 0 0 8px; }
.done p { color: #b3b3b3; }

.modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,.7); display: grid; place-items: center; padding: 16px; z-index: 50; }
.modal { width: min(380px, 100%); background: #242424; border-radius: 10px; padding: 24px; display: flex; flex-direction: column; gap: 14px; }
.modal h3 { font-size: 20px; font-weight: 800; margin: 0; }
.modal p { color: #b3b3b3; font-size: 14px; line-height: 1.5; margin: 0; }
.modal input { background: #121212; }
.modal-btns { display: flex; justify-content: flex-end; gap: 10px; }
.btn-ghost { height: 40px; padding: 0 18px; border-radius: 999px; color: #fff; font-weight: 700; }
.btn-ghost:hover { background: #333; }
</style>
