<script setup lang="ts">
// Organism: spotify.com üst bandı + menüsü — ilk projedeki SiteHeader'ın aynısı.
// variant: 'duo' (ortalanmış, dar) ya da 'individual' (tam genişlik + yeşil "Premium'u edin" butonu)
withDefaults(defineProps<{ variant?: 'duo' | 'individual' }>(), { variant: 'duo' })

const auth = useAuthStore()
const cart = useCartStore()
const route = useRoute()

const showBanner = useState('langBanner', () => true)
const menuOpen = ref(false) // mobil hamburger menü
const ddOpen = ref(false) // "Premium planları" açılır menüsü

const plans = [
  { title: 'Premium Bireysel', desc: '1 hesap - Bir kişi için.', to: '/premium/bireysel' },
  { title: 'Premium Duo', desc: '2 hesap - Aynı çatı altında yaşayan çiftler için.', to: '/' },
  { title: 'Premium Aile', desc: 'En fazla 6 hesap - Aynı çatı altında yaşayan aileler için.', to: '/premium/aile' },
  { title: 'Premium Öğrenci', desc: '1 hesap - Koşulları sağlayan öğrenciler için indirimli.', to: '/premium/ogrenci' },
]

const root = ref<HTMLElement | null>(null)

function closeAll() {
  ddOpen.value = false
}
// Masaüstünde hover zaten açar; tıklama kapatmasın. Mobilde aç/kapat.
function onTriggerClick() {
  ddOpen.value = window.innerWidth > 860 ? true : !ddOpen.value
}
function onDocClick(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) closeAll()
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') closeAll()
}
function onResize() {
  if (window.innerWidth > 860) menuOpen.value = false
}
function closeMenus() {
  ddOpen.value = false
  menuOpen.value = false
}
watch(() => route.fullPath, closeMenus)

onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <header ref="root" :class="['legacy', 'site-header', variant]">
    <div v-if="showBanner" class="banner">
      <div class="wrap banner-in">
        <a href="#" class="lang" @click.prevent>Turkey (English)</a>
        <button type="button" class="close" aria-label="Şeridi kapat" @click="showBanner = false">✕</button>
      </div>
    </div>

    <nav class="nav" aria-label="Ana menü">
      <div class="wrap nav-in">
        <NuxtLink to="/web-player" class="logo" style="font-size: 27px">
          <img class="dot" src="/site/spotify-icon.png" alt="" />
          <span class="word">Spotify</span>
        </NuxtLink>

        <!-- Dar ekranda görünen hamburger -->
        <button
          type="button"
          class="burger"
          :class="{ open: menuOpen }"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? 'Menüyü kapat' : 'Menüyü aç'"
          @click="menuOpen = !menuOpen"
        >
          <span></span><span></span><span></span>
        </button>

        <ul class="menu" :class="{ open: menuOpen }">
          <!-- Premium planları + açılır menü (üzerine gelince ya da tıklanınca açılır) -->
          <li class="has-dd" :class="{ open: ddOpen }" @mouseenter="ddOpen = true" @mouseleave="ddOpen = false">
            <a href="#" class="dd-trigger" aria-haspopup="true" :aria-expanded="ddOpen" @click.prevent="onTriggerClick">Premium planları</a>

            <ul v-show="ddOpen" class="dd">
              <li v-for="p in plans" :key="p.title">
                <NuxtLink :to="p.to" class="dd-item" exact-active-class="is-current" @click="closeMenus">
                  <strong>{{ p.title }}</strong>
                  <span>{{ p.desc }}</span>
                </NuxtLink>
              </li>
            </ul>
          </li>

          <!-- Mağaza: hocanın istediği yapay ürünler (gerçek sitede yok) -->
          <li><NuxtLink to="/magaza" @click="menuOpen = false">Mağaza</NuxtLink></li>
          <li><NuxtLink to="/destek" @click="menuOpen = false">Destek</NuxtLink></li>
          <li><NuxtLink to="/indir" @click="menuOpen = false">İndir</NuxtLink></li>
          <li class="sep" aria-hidden="true"></li>
          <li v-if="cart.count > 0" class="cart-li"><OrganismsCartButton /></li>
          <template v-if="auth.user">
            <li class="user-li"><OrganismsUserMenu /></li>
          </template>
          <template v-else>
            <li><NuxtLink to="/kayit" @click="menuOpen = false">Kaydol</NuxtLink></li>
            <li><NuxtLink to="/giris" @click="menuOpen = false">Oturum aç</NuxtLink></li>
          </template>

          <li v-if="variant === 'individual'" class="cta-li">
            <NuxtLink to="/giris" class="cta" @click="menuOpen = false">Premium'u edin</NuxtLink>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  --blue: #1D75DE;
  --dd-bg: #242424;
  --green: #1ED760;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  line-height: normal;
}
.site-header ul { margin: 0; padding: 0; }

/* Logo (ilk projedeki SiteLogo) */
.logo { display: inline-flex; align-items: center; gap: 0.3em; color: #fff; font-weight: 800; letter-spacing: -0.04em; }
.dot { width: 1.2em; height: 1.2em; border-radius: 50%; display: inline-block; }

/* Duo sayfası: ortalanmış, 1140 px */
.wrap { max-width: 1140px; margin: 0 auto; }

/* Bireysel sayfa: tam genişlik */
.individual .wrap { max-width: none; }

/* ---------- Üst şerit ---------- */
.banner { background: var(--blue); height: 56px; }
.banner-in { height: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0 8px 0 0; }
.individual .banner-in { padding: 0 15px; }
.lang { color: #fff; font-size: 14px; text-decoration: underline; }
.close { color: #fff; font-size: 22px; line-height: 1; padding: 8px 10px; }
.close:hover { opacity: .8; }

/* ---------- Navbar ---------- */
.nav { background: #000; height: 72px; position: relative; z-index: 20; }
.nav-in { height: 100%; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; }
.individual .nav-in { padding: 0 33px 0 34px; }

.menu { list-style: none; align-self: stretch; display: flex; align-items: center; gap: 40px; padding-right: 18px; }
.individual .menu { padding-right: 0; }
.menu a { color: #fff; font-weight: 700; font-size: 16px; transition: color .15s; }
.menu a:hover { color: var(--green); }
.sep { width: 1px; height: 22px; background: #fff; }
.cart-li { margin: 0 -24px; }

/* Yeşil hap buton */
.cta-li { margin-left: 0; }
.menu a.cta {
  display: inline-flex; align-items: center; justify-content: center;
  height: 38px; padding: 0 31px; border-radius: 999px;
  background: var(--green); color: #000; font-weight: 700; font-size: 16px;
  transition: transform .15s ease;
}
.menu a.cta:hover { color: #000; transform: scale(1.06); }

/* ---------- Açılır menü ---------- */
/* li navbar yüksekliğini kaplar; böylece link ile menü arasında boşluk kalmaz */
.has-dd { position: relative; align-self: stretch; display: flex; align-items: center; }
.has-dd.open > .dd-trigger { color: var(--green); }
.dd {
  list-style: none; position: absolute; left: 0; top: 100%;
  width: 350px; background: var(--dd-bg); z-index: 30;
  box-shadow: 0 12px 28px rgba(0, 0, 0, .35);
}
.dd-item { display: block; padding: 33px 24px 34px; color: #fff; }
.menu a.dd-item { color: #fff; }
.menu a.dd-item:hover { background: #2e2e2e; color: #fff; }
/* bulunduğun sayfanın planı koyu görünür */
.menu a.dd-item.is-current { background: #000; }
.dd-item strong { display: block; font-size: 19px; font-weight: 800; letter-spacing: -0.02em; line-height: 24px; }
.dd-item span { display: block; margin-top: 6px; font-size: 13.5px; font-weight: 500; line-height: 20px; color: #cfcfcf; }

/* ---------- Hamburger ---------- */
.burger { display: none; width: 44px; height: 44px; position: relative; border-radius: 8px; }
.burger span {
  position: absolute; left: 10px; right: 10px; height: 2px; background: #fff; border-radius: 2px;
  transition: transform .2s, opacity .2s, top .2s;
}
.burger span:nth-child(1) { top: 14px; }
.burger span:nth-child(2) { top: 21px; }
.burger span:nth-child(3) { top: 28px; }
.burger.open span:nth-child(1) { top: 21px; transform: rotate(45deg); }
.burger.open span:nth-child(2) { opacity: 0; }
.burger.open span:nth-child(3) { top: 21px; transform: rotate(-45deg); }

@media (max-width: 1180px) {
  .banner-in { padding-left: 20px; padding-right: 12px; }
  .individual .banner-in { padding: 0 15px; }
}

@media (max-width: 1000px) {
  .menu { gap: 24px; }
  .individual .nav-in { padding: 0 20px; }
}

@media (max-width: 860px) {
  .burger { display: block; }
  .menu {
    display: none; position: absolute; top: 100%; left: 0; right: 0; z-index: 20;
    flex-direction: column; align-items: flex-start; align-self: auto; gap: 0;
    background: #000; padding: 4px 20px 20px; border-top: 1px solid #222;
    max-height: calc(100vh - 128px); overflow-y: auto;
  }
  .menu.open { display: flex; }
  .menu > li { width: 100%; }
  .menu a { display: block; padding: 14px 0; font-size: 18px; }
  .sep { display: none; }
  .cart-li { margin: 6px 0; }
  .cta-li { margin-top: 8px; }
  .menu a.cta { display: inline-flex; padding: 0 31px; }

  /* Açılır menü mobilde liste içinde açılır */
  .has-dd { flex-direction: column; align-items: stretch; align-self: auto; }
  .dd { position: static; width: auto; box-shadow: none; background: #1a1a1a; border-radius: 8px; margin-bottom: 6px; }
  .dd-item { padding: 16px 18px; }
  .dd-item strong { font-size: 17px; }
}
</style>
