<script setup lang="ts">
// Organizma: şarkı satırı — tıklayınca çalar, kalp ile beğenilir.
import type { Song } from '~/types'

defineProps<{ song: Song; index: number; queue: Song[] }>()
const player = usePlayerStore()
</script>

<template>
  <div class="row" :class="{ active: player.current?.id === song.id }" @click="player.playSong(song, queue)">
    <span class="num">{{ player.current?.id === song.id && player.isPlaying ? '🔊' : index + 1 }}</span>
    <div class="thumb" :style="{ background: gradient(song.colors) }"></div>
    <div class="info">
      <strong>{{ song.title }}</strong>
      <span>{{ song.artist }}</span>
    </div>
    <span class="album">{{ song.album }}</span>
    <button type="button" class="like" :aria-label="player.isLiked(song.id) ? 'Beğenmekten vazgeç' : 'Beğen'" @click.stop="player.toggleLike(song.id)">
      {{ player.isLiked(song.id) ? '💚' : '🤍' }}
    </button>
    <span class="time">{{ formatClock(song.duration) }}</span>
  </div>
</template>

<style scoped>
.row { display: grid; grid-template-columns: 32px 44px 1fr 1fr 40px 50px; align-items: center; gap: 12px; padding: 8px 12px; border-radius: 6px; cursor: pointer; }
.row:hover { background: #2a2a2a; }
.row.active strong { color: #1db954; }
.num { color: #b3b3b3; text-align: center; }
.thumb { width: 44px; height: 44px; border-radius: 4px; }
.info { display: flex; flex-direction: column; gap: 2px; }
.info span, .album, .time { color: #b3b3b3; font-size: 0.85rem; }
.like { background: none; border: 0; cursor: pointer; font: inherit; color: inherit; }
@media (max-width: 800px) { .album { display: none; } .row { grid-template-columns: 32px 44px 1fr 40px 50px; } }
</style>
