<script setup lang="ts">
// Template (layout): hesap sayfaları — üst menü + yan menü + içerik + alt bilgi.
useSiteFonts()
</script>

<template>
  <div class="acc">
    <OrganismsSiteHeader />
    <div class="container acc__body">
      <OrganismsAccountMenu class="acc__menu" />
      <main id="main" class="acc__main">
        <slot />
      </main>
    </div>
    <OrganismsSiteFooter />
  </div>
</template>

<style scoped>
.acc {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(var(--bg-elevated), var(--bg-base) 360px) var(--bg-base);
}
.acc__body {
  flex: 1;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 40px;
  padding-top: 40px;
  padding-bottom: 80px;
}
.acc__menu {
  position: sticky;
  top: 104px;
  align-self: start;
}
@media (max-width: 1023px) {
  .acc__body {
    grid-template-columns: 1fr;
    gap: 16px;
    padding-top: 20px;
  }
  .acc__menu {
    position: static;
  }
}
</style>
