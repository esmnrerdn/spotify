<script setup lang="ts">
// Organizma: web çalar alt çubuğu (çal/duraklat, ileri/geri, ilerleme, ses).
const player = usePlayerStore()
</script>

<template>
  <footer class="player">
    <div class="now">
      <template v-if="player.current">
        <div class="thumb" :style="{ background: gradient(player.current.colors) }"></div>
        <div>
          <strong>{{ player.current.title }}</strong>
          <p>{{ player.current.artist }}</p>
        </div>
        <button type="button" :aria-label="player.isLiked(player.current.id) ? 'Beğenmekten vazgeç' : 'Beğen'" @click="player.toggleLike(player.current.id)">
          {{ player.isLiked(player.current.id) ? '💚' : '🤍' }}
        </button>
      </template>
      <p v-else class="empty">Bir şarkı seç ve çal 🎧</p>
    </div>

    <div class="center">
      <div class="buttons">
        <button type="button" aria-label="Önceki" @click="player.prev()">⏮</button>
        <button type="button" class="play" :aria-label="player.isPlaying ? 'Duraklat' : 'Çal'" @click="player.toggle()">{{ player.isPlaying ? '⏸' : '▶' }}</button>
        <button type="button" aria-label="Sonraki" @click="player.next()">⏭</button>
      </div>
      <div class="bar">
        <span>{{ formatClock(player.progress) }}</span>
        <input type="range" min="0" :max="player.current ? player.current.duration : 100" :value="player.progress" aria-label="İlerleme" @input="player.seek(Number(($event.target as HTMLInputElement).value))" />
        <span>{{ player.current ? formatClock(player.current.duration) : '0:00' }}</span>
      </div>
    </div>

    <div class="volume">
      🔈 <input v-model.number="player.volume" type="range" min="0" max="100" aria-label="Ses" />
    </div>
  </footer>
</template>

<style scoped>
.player { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 2fr 1fr; align-items: center; padding: 0 16px; background: #000; color: #fff; }
.now { display: flex; align-items: center; gap: 12px; }
.thumb { width: 56px; height: 56px; border-radius: 4px; }
.now p { color: #b3b3b3; font-size: 0.85rem; }
.empty { color: #b3b3b3; }
button { background: none; border: 0; cursor: pointer; font: inherit; color: inherit; }
.center { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.buttons { display: flex; align-items: center; gap: 18px; font-size: 1.2rem; }
.play { background: #fff; color: #000; width: 36px; height: 36px; border-radius: 50%; font-size: 1rem; }
.bar { display: flex; align-items: center; gap: 8px; width: 100%; max-width: 520px; color: #b3b3b3; font-size: 0.75rem; }
.bar input { flex: 1; accent-color: #1db954; }
.volume { display: flex; justify-content: flex-end; align-items: center; gap: 8px; }
.volume input { width: 100px; accent-color: #1db954; }
@media (max-width: 700px) { .player { grid-template-columns: 1fr; padding: 8px 12px; } .volume { display: none; } }
</style>
