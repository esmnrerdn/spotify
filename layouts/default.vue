<script setup lang="ts">
// Template (layout): spotify.com tarzı sayfalar — üst menü + içerik + alt bilgi. Veri içermez.
useSiteFonts()
const route = useRoute()
const footerVariant = computed(() => (route.path.startsWith('/destek') ? 'support' : 'landing'))
// spotify.com'daki gibi: Bireysel sayfasında tam genişlik başlık + "Premium'u edin" butonu;
// Güvenlik merkezi kendi sade başlığını kullanır (sayfa meta: siteHeader: false).
const headerVariant = computed(() => (route.path === '/premium/bireysel' ? 'individual' : 'duo'))
const showSiteHeader = computed(() => route.meta.siteHeader !== false)
</script>

<template>
  <div class="layout-default" :class="{ 'is-support legacy': footerVariant === 'support' }">
    <a href="#main" class="skip">İçeriğe geç</a>
    <OrganismsSupportNav v-if="footerVariant === 'support'" />
    <OrganismsSiteHeader v-else-if="showSiteHeader" :variant="headerVariant" />
    <main id="main" class="layout-default__main">
      <slot />
    </main>
    <OrganismsSiteFooter :variant="footerVariant" />
  </div>
</template>

<style scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.layout-default__main {
  flex: 1;
}
/* spotify.com destek sayfaları gibi: Figtree yazı tipi, koyu zemin */
.layout-default.is-support {
  background: #121212;
  font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif;
}
.skip {
  position: absolute;
  left: -9999px;
}
.skip:focus {
  left: 16px;
  top: 16px;
  z-index: 200;
  padding: 8px 16px;
  background: #fff;
  color: #000;
  border-radius: 4px;
}
</style>
