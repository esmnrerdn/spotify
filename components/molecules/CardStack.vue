<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

/*
  Kartlar sırayla ekranın üstüne yapışır ve bir süre orada kalır.
  Her karta iki değer verilir:
   --sp : kart yapışıkken kaydırma ilerlemesi (0 → 1). Kart içi animasyonlar bunu kullanır.
   üstüne bir sonraki kart gelirken önceki kart biraz küçülür ve kararır.
*/
const root = ref<HTMLElement | null>(null)
let raf = 0
function update() {
  raf = 0
  const cards = root.value ? [...root.value.querySelectorAll<HTMLElement>(':scope > .fcard')] : []
  const vh = window.innerHeight
  cards.forEach((c, i) => {
    const next = cards[i + 1]
    const a = c.getBoundingClientRect()
    let cover = 0
    let sp = 0
    const hold = parseFloat(getComputedStyle(c).marginBottom) || 1
    if (next) {
      const b = next.getBoundingClientRect()
      cover = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height))
      // yapışık kaldığı sürece ilerleme: sonraki kart "hold" mesafesini katederken 0 → 1
      sp = Math.min(1, Math.max(0, (a.bottom + hold - b.top) / hold))
    } else {
      // son kart: ekranın ortasına yaklaştıkça 0 → 1
      sp = Math.min(1, Math.max(0, (vh - a.top) / vh))
    }
    c.style.setProperty('--sp', sp.toFixed(4))
    c.style.transform = cover ? `scale(${(1 - 0.06 * cover).toFixed(4)})` : ''
    c.style.filter = cover ? `brightness(${(1 - 0.35 * cover).toFixed(3)})` : ''
  })
}
const schedule = () => { if (!raf) raf = requestAnimationFrame(update) }
onMounted(() => {
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div ref="root" class="stack"><slot /></div>
</template>

<style scoped>
.stack { display: flex; flex-direction: column; align-items: center; }
/* kartlar arasındaki kaydırma payı: kart bu mesafe boyunca ekranda sabit kalır */
.stack > :deep(.fcard) { margin-bottom: clamp(16px, 40vh, 420px); }
.stack > :deep(.fcard:last-child) { margin-bottom: 0; }
</style>
