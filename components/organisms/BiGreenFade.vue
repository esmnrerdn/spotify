<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

/*
  İçindeki bölümlerin arka planı, kaydırdıkça siyahtan yeşile yumuşakça geçer.
  "Spotify'la istediğin yerde dinle" bölümü ekrana girerken tüm ekran yeşile döner.
*/
const from = [10, 10, 10]   // #0a0a0a
const to = [5, 119, 91]     // #05775B
const root = ref<HTMLElement | null>(null)
const bg = ref('rgb(10,10,10)')
let raf = 0
function update() {
  raf = 0
  const dev = root.value?.querySelector('.dev')
  if (!dev) return
  const vh = window.innerHeight
  const top = dev.getBoundingClientRect().top
  // bölümün başlığı ekranın ortasına gelince zemin yumuşak bir geçişle tamamen yeşile döner
  const green = top < vh * 0.55
  bg.value = `rgb(${(green ? to : from).join(',')})`
}
const schedule = () => { if (!raf) raf = requestAnimationFrame(update) }
onMounted(() => { update(); window.addEventListener('scroll', schedule, { passive: true }); window.addEventListener('resize', schedule) })
onBeforeUnmount(() => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); cancelAnimationFrame(raf) })
</script>

<template>
  <div ref="root" class="fade" :style="{ backgroundColor: bg }"><slot /></div>
</template>

<style scoped>
.fade { transition: background-color .7s ease; }
/* içteki bölümlerin kendi zemini şeffaf olsun ki geçiş görünsün */
.fade :deep(> section) { background: transparent !important; }
</style>
