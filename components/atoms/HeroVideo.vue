<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
const { playing } = useMotion()

// Yerel arka plan videosu. Sağ alttaki duraklat (||) butonu play()/pause() ile kontrol eder.
defineProps({
  src: { type: String, required: true },
})

const video = ref<HTMLVideoElement | null>(null)
function sync() {
  const v = video.value
  if (!v) return
  if (playing.value) v.play().catch(() => {})
  else v.pause()
}
watch(playing, sync)
onMounted(sync)
</script>

<template>
  <div class="hv" aria-hidden="true">
    <video ref="video" :src="src" autoplay loop muted playsinline preload="auto"></video>
    <div class="shade"></div>
  </div>
</template>

<style scoped>
.hv { position: absolute; inset: 0; background: #0a0a0a; overflow: hidden; }
video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.05) 40%, rgba(0,0,0,.45)); }
</style>
