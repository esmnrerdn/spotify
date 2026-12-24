<script setup lang="ts">
// Template (layout): giriş / kayıt / şifre sıfırlama — spotify.com'daki gibi üst menü ve alt bilgi olmadan,
// tam sayfa koyu zemin. Sayfalar kendi ortalanmış kutusunu çizer. Veri içermez.
useSiteFonts()
</script>

<template>
  <main id="main" class="legacy auth-layout">
    <slot />
  </main>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  background: #121212;
  color: #fff;
}
</style>
