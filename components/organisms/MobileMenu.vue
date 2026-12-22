<script setup lang="ts">
// Organism: mobil menü çekmecesi.
const ui = useUiStore()
const auth = useAuthStore()
const catalog = useCatalogStore()
const { logout } = useAuth()
const open = computed({ get: () => ui.drawers.mobileMenu, set: (v: boolean) => (v ? ui.openDrawer('mobileMenu') : ui.closeDrawer('mobileMenu')) })
watch(open, (v) => {
  if (v) catalog.ensureCategories().catch(() => undefined)
})
</script>

<template>
  <MoleculesDrawer v-model:open="open" title="Menü" side="left">
    <nav class="mm" aria-label="Mobil menü">
      <NuxtLink to="/magaza" class="mm__big">Mağaza</NuxtLink>
      <NuxtLink to="/" class="mm__big">Premium</NuxtLink>
      <NuxtLink to="/destek" class="mm__big">Destek</NuxtLink>
      <NuxtLink to="/indir" class="mm__big">İndir</NuxtLink>
      <NuxtLink to="/sepet" class="mm__big">Sepet</NuxtLink>
      <AtomsDivider :spacing="16" />
      <template v-if="auth.user">
        <NuxtLink to="/hesabim">Hesabım</NuxtLink>
        <NuxtLink to="/hesabim/siparisler">Siparişlerim</NuxtLink>
        <NuxtLink to="/hesabim/favoriler">Favorilerim</NuxtLink>
        <button type="button" @click="logout">Oturumu kapat</button>
      </template>
      <template v-else>
        <NuxtLink to="/giris">Oturum aç</NuxtLink>
        <NuxtLink to="/kayit">Kaydol</NuxtLink>
      </template>
      <template v-if="catalog.categories.length">
        <AtomsDivider :spacing="16" />
        <p class="mm__title">Kategoriler</p>
        <NuxtLink v-for="c in catalog.categories" :key="c.id" :to="`/magaza/kategori/${c.slug}`" class="mm__cat">
          <span class="mm__dot" :style="{ background: c.color }" />{{ c.name }}
        </NuxtLink>
      </template>
    </nav>
  </MoleculesDrawer>
</template>

<style scoped>
.mm {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 24px;
}
.mm a,
.mm button {
  padding: 8px 0;
  text-align: left;
  font-weight: 700;
  color: var(--text-sub);
}
.mm a:hover,
.mm button:hover,
.mm a.router-link-exact-active {
  color: var(--text);
}
.mm__big {
  font-size: 24px;
  color: var(--text) !important;
}
.mm__title {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}
.mm__cat {
  display: flex;
  align-items: center;
  gap: 10px;
}
.mm__dot {
  width: 10px;
  height: 10px;
  border-radius: 2px;
}
</style>
