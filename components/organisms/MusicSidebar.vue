<script setup lang="ts">
// Organizma: web çalar sol menüsü — gezinme ve çalma listeleri.
const { data } = await useMusic()
</script>

<template>
  <aside class="sidebar">
    <div class="box nav">
      <NuxtLink to="/" class="logo">Spotify</NuxtLink>
      <NuxtLink to="/web-player" class="link">🏠 Ana Sayfa</NuxtLink>
      <NuxtLink to="/search" class="link">🔍 Ara</NuxtLink>
      <NuxtLink to="/library" class="link">📚 Kitaplığın</NuxtLink>
      <NuxtLink to="/giris" class="link">👤 Giriş Yap</NuxtLink>
    </div>

    <div class="box lists">
      <p class="title">Çalma Listeleri</p>
      <NuxtLink v-for="p in data?.playlists ?? []" :key="p.id" :to="`/playlist/${p.id}`" class="list-item">
        <span class="mini" :style="{ background: gradient(p.colors) }"></span>
        {{ p.name }}
      </NuxtLink>
    </div>
  </aside>
</template>

<style scoped>
.sidebar { display: flex; flex-direction: column; gap: 8px; min-height: 0; }
.box { background: #121212; border-radius: 8px; padding: 16px; }
.nav { display: flex; flex-direction: column; gap: 6px; }
.logo { font-size: 1.4rem; font-weight: 800; color: #1db954; margin-bottom: 10px; }
.link { color: #b3b3b3; font-weight: 600; padding: 8px 4px; border-radius: 6px; }
.link:hover, .link.router-link-exact-active { color: #fff; }
.lists { flex: 1; overflow-y: auto; }
.title { color: #b3b3b3; font-weight: 700; margin-bottom: 12px; }
.list-item { display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 6px; color: #b3b3b3; }
.list-item:hover, .list-item.router-link-active { background: #2a2a2a; color: #fff; }
.mini { width: 36px; height: 36px; border-radius: 4px; flex-shrink: 0; }
@media (max-width: 700px) { .lists { display: none; } }
</style>
