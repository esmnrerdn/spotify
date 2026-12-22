<script setup lang="ts">
// Template (layout): web player düzeni — üst çubuk, sol kitaplık, kaydırılabilir ana panel, alt bant.
// Masaüstü: 2 sütun · Tablet: daraltılmış kitaplık · Mobil: kitaplık gizli + alt gezinme çubuğu
const main = ref<HTMLElement | null>(null)
const route = useRoute()
// Ana panel kendi içinde kaydırıldığı için sayfa değişince başa dön
watch(() => route.path, () => main.value?.scrollTo({ top: 0 }))
</script>

<template>
  <div class="player">
    <a href="#main" class="skip">İçeriğe geç</a>
    <OrganismsPlayerTopBar class="player__top" />
    <div class="player__body">
      <OrganismsLibrarySidebar class="player__lib panel" />
      <main id="main" ref="main" class="player__main panel">
        <slot />
      </main>
    </div>
    <OrganismsSignupBanner />
    <OrganismsMobileNav class="player__nav" />
  </div>
</template>

<style scoped>
.player {
  height: 100vh;
  height: 100dvh;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto auto;
  grid-template-columns: minmax(0, 1fr); /* içerik ekranı genişletmesin */
  background: var(--bg);
}
.player__body {
  display: grid;
  grid-template-columns: minmax(280px, 22%) minmax(0, 1fr);
  gap: 8px;
  padding: 0 8px 8px;
  min-height: 0;
}
.panel {
  background: var(--bg-base);
  border-radius: var(--radius);
  min-height: 0;
}
.player__main {
  overflow-y: auto;
  padding-bottom: 32px;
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
@media (max-width: 1199px) {
  .player__body {
    grid-template-columns: 72px minmax(0, 1fr);
  }
}
@media (max-width: 767px) {
  .player__body {
    grid-template-columns: minmax(0, 1fr);
    padding: 0;
  }
  .player__lib {
    display: none;
  }
  .panel {
    border-radius: 0;
  }
}
</style>
