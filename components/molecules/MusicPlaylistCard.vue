<script setup lang="ts">
// Molekül: web çalar çalma listesi kartı.
import type { MusicPlaylist } from '~/types'

defineProps<{ playlist: MusicPlaylist }>()
</script>

<template>
  <NuxtLink :to="`/playlist/${playlist.id}`" class="card">
    <div class="cover" :style="{ background: gradient(playlist.colors) }">🎵</div>
    <h3>{{ playlist.name }}</h3>
    <p>{{ playlist.description }}</p>
  </NuxtLink>
</template>

<style scoped>
.card { background: #181818; padding: 14px; border-radius: 8px; transition: background 0.2s; display: block; color: #fff; }
.card:hover { background: #2a2a2a; }
.cover { border-radius: 6px; aspect-ratio: 1 / 1; display: grid; place-items: center; font-size: 2rem; }
h3 { margin: 12px 0 4px; font-size: 1rem; }
p { color: #b3b3b3; font-size: 0.85rem; }
</style>
