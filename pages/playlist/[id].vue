<script setup lang="ts">
// Çalma listesi (CSR, dinamik rota): şarkılar Express /api/music/playlists/:id'den gelir.
import type { MusicPlaylist, Song } from '~/types'

definePageMeta({ layout: 'musicapp' })
const route = useRoute()
const api = useApi()
const id = String(route.params.id)
const { data } = await useAsyncData(`playlist:${id}`, () => api<{ playlist: MusicPlaylist; songs: Song[] }>(`/api/music/playlists/${encodeURIComponent(id)}`).catch(() => null))
usePageSeo({ title: () => data.value?.playlist.name ?? 'Çalma listesi', description: () => data.value?.playlist.description ?? 'Çalma listesi' })
const player = usePlayerStore()

const list = computed(() => data.value?.songs ?? [])
const totalMin = computed(() => Math.round(list.value.reduce((t, s) => t + s.duration, 0) / 60))
function playAll() {
  const first = list.value[0]
  if (first) player.playSong(first, list.value)
}
</script>

<template>
  <div v-if="data">
    <div class="head">
      <div class="cover big" :style="{ background: gradient(data.playlist.colors) }">🎵</div>
      <div>
        <small>ÇALMA LİSTESİ</small>
        <h1>{{ data.playlist.name }}</h1>
        <p>{{ data.playlist.description }}</p>
        <p class="meta">{{ list.length }} şarkı • yaklaşık {{ totalMin }} dk</p>
      </div>
    </div>

    <button type="button" class="play-all" @click="playAll">▶ Çal</button>

    <OrganismsMusicSongRow v-for="(s, i) in list" :key="s.id" :song="s" :index="i" :queue="list" />
  </div>

  <div v-else>
    <h1>Çalma listesi bulunamadı</h1>
    <NuxtLink to="/">Ana sayfaya dön</NuxtLink>
  </div>
</template>

<style scoped>
.head { display: flex; align-items: flex-end; gap: 24px; margin-bottom: 24px; }
.cover { border-radius: 6px; aspect-ratio: 1 / 1; display: grid; place-items: center; }
.big { width: 200px; font-size: 4rem; flex-shrink: 0; }
small { font-weight: 700; }
.head h1 { font-size: 3rem; margin: 6px 0; }
.meta { color: #b3b3b3; margin-top: 8px; }
.play-all { background: #1db954; color: #000; font-weight: 800; padding: 12px 28px; border-radius: 30px; margin-bottom: 20px; border: 0; cursor: pointer; font: inherit; font-weight: 800; }
.play-all:hover { transform: scale(1.04); }
@media (max-width: 700px) { .head { flex-direction: column; align-items: flex-start; } .big { width: 140px; } .head h1 { font-size: 2rem; } }
</style>
