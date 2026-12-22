<script setup lang="ts">
// Kitaplık (CSR): çalma listeleri ve beğenilen şarkılar.
definePageMeta({ layout: 'musicapp' })
usePageSeo({ title: 'Kitaplığın', description: 'Çalma listeleri ve beğenilen şarkılar.' })
const { data } = await useMusic()
const player = usePlayerStore()
const tab = ref<'playlists' | 'liked'>('playlists')
const likedSongs = computed(() => (data.value?.songs ?? []).filter((s) => player.liked.includes(s.id)))
</script>

<template>
  <div>
    <h1>Kitaplığın</h1>

    <div class="tabs">
      <button type="button" :class="{ on: tab === 'playlists' }" @click="tab = 'playlists'">Çalma listeleri</button>
      <button type="button" :class="{ on: tab === 'liked' }" @click="tab = 'liked'">Beğenilenler ({{ player.liked.length }})</button>
    </div>

    <div v-if="tab === 'playlists'" class="grid">
      <MoleculesMusicPlaylistCard v-for="p in data?.playlists ?? []" :key="p.id" :playlist="p" />
    </div>

    <div v-else>
      <p v-if="!likedSongs.length" class="none">Henüz beğendiğin şarkı yok. Bir şarkının yanındaki 🤍 simgesine tıkla.</p>
      <OrganismsMusicSongRow v-for="(s, i) in likedSongs" :key="s.id" :song="s" :index="i" :queue="likedSongs" />
    </div>
  </div>
</template>

<style scoped>
.tabs { display: flex; gap: 8px; margin-bottom: 20px; }
.tabs button { padding: 8px 16px; border-radius: 20px; background: rgba(255, 255, 255, 0.1); font-weight: 600; border: 0; color: #fff; cursor: pointer; font: inherit; }
.tabs button.on { background: #fff; color: #000; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
.none { color: #b3b3b3; }
</style>
