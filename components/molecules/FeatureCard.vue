<script setup lang="ts">
// Renkli tanıtım kartı: solda görsel (slot), sağda başlık. İçerik kart genişliğine göre oranlı küçülür (cqw).
defineProps({
  from: { type: String, required: true }, // ana renk
  to: { type: String, required: true },   // ikinci renk (alt-sağ)
  title: { type: String, required: true },
  premium: { type: Boolean, default: false },
})
</script>

<template>
  <article class="fcard" :style="{ '--c1': from, '--c2': to }">
    <div class="in">
      <div class="visual"><slot /></div>
      <div class="text">
        <span v-if="premium" class="tag"><span class="logo" aria-hidden="true"></span>Premium</span>
        <h3>{{ title }}</h3>
      </div>
    </div>
  </article>
</template>

<style scoped>
.fcard {
  position: sticky; top: clamp(16px, 6vw, 88px);
  width: min(1150px, calc(100% - 2 * clamp(14px, 10.9vw, 160px)));
  transform-origin: 50% 0; will-change: transform;
  container-type: inline-size;
}
.in {
  position: relative; aspect-ratio: 1150 / 523; overflow: hidden;
  border-radius: 2.1cqw;
  background: linear-gradient(135deg, var(--c1) 0%, var(--c1) 55%, var(--c2) 100%);
  display: grid; grid-template-columns: 54% 46%; align-items: center;
}
.visual { position: relative; height: 100%; }
.text { padding: 0 6cqw 0 8cqw; color: #fff; }
.tag { display: inline-flex; align-items: center; gap: .3em; font-size: max(8px, 1.65cqw); font-weight: 800; letter-spacing: -0.02em; }
.logo { width: 1.05em; aspect-ratio: 1; border-radius: 50%; background: #fff; display: inline-block; }
h3 { margin: .2cqw 0 0; font-size: max(10px, 2.75cqw); line-height: 1.2; font-weight: 800; letter-spacing: -0.035em; }
</style>
