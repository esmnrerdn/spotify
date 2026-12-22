<script setup lang="ts">
// Atom: Spotify simgesi. Görsel, ilk projeden (spotify-vue) alındı; hoca 21 Aralık'ta site görsellerinin kullanılabileceğini yazdı.
withDefaults(defineProps<{ size?: number; withText?: boolean; tone?: 'light' | 'dark' }>(), { size: 32, withText: false, tone: 'light' })
</script>

<template>
  <span class="logo" :class="`logo--${tone}`" :style="{ height: `${size}px` }">
    <img src="/site/spotify-icon.png" :width="size" :height="size" alt="" class="logo__img" />
    <span v-if="withText" class="logo__text" :style="{ fontSize: `${size * 0.72}px` }">Spotify</span>
    <span v-else class="sr-only">Spotify</span>
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.logo__img {
  display: block;
  border-radius: 50%;
}
.logo__text {
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
}
.logo--light .logo__text {
  color: #fff;
}
.logo--dark .logo__text {
  color: #000;
}
</style>
