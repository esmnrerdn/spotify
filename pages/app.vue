<script setup lang="ts">
// Müzik uygulaması ana sayfası (CSR) — selamlama, çalma listeleri, popüler şarkılar.
definePageMeta({ layout: 'musicapp' })
usePageSeo({ title: 'Web Çalar', description: 'Çalma listeleri ve popüler şarkılar.' })
const { data } = await useMusic()

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return 'İyi geceler'
  if (h < 12) return 'Günaydın'
  if (h < 18) return 'İyi günler'
  return 'İyi akşamlar'
})
const playlists = computed(() => data.value?.playlists ?? [])
const popular = computed(() => (data.value?.songs ?? []).slice(0, 6))
</script>

<template>
  <div>
    <h1>{{ greeting }}</h1>

    <div class="quick">
      <NuxtLink v-for="p in playlists" :key="p.id" :to="`/playlist/${p.id}`" class="quick-item">
        <span class="q-cover" :style="{ background: gradient(p.colors) }"></span>
        {{ p.name }}
      </NuxtLink>
    </div>

    <h2>Sana özel çalma listeleri</h2>
    <div class="grid">
      <MoleculesMusicPlaylistCard v-for="p in playlists" :key="p.id" :playlist="p" />
    </div>

    <h2>Popüler şarkılar</h2>
    <OrganismsMusicSongRow v-for="(s, i) in popular" :key="s.id" :song="s" :index="i" :queue="popular" />
  </div>
</template>

<style scoped>
.quick { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; }
.quick-item { display: flex; align-items: center; gap: 12px; background: rgba(255, 255, 255, 0.08); border-radius: 6px; overflow: hidden; font-weight: 700; transition: background 0.2s; }
.quick-item:hover { background: rgba(255, 255, 255, 0.18); }
.q-cover { width: 64px; height: 64px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
</style>
