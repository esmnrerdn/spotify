<script setup lang="ts">
// Template (layout): müzik uygulaması düzeni — sol menü, içerik, alt çalma çubuğu. Veri içermez.
const player = usePlayerStore()
onMounted(() => player.loadLiked())
</script>

<template>
  <div class="legacy layout">
    <OrganismsMusicSidebar />
    <main class="content">
      <slot />
    </main>
    <OrganismsMusicPlayerBar />
  </div>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: 240px 1fr; grid-template-rows: minmax(0, 1fr) 90px; gap: 8px; height: 100vh; height: 100dvh; padding: 8px; background: #000; color: #fff; }
.content { background: linear-gradient(#222 0, #121212 260px); border-radius: 8px; overflow-y: auto; padding: 24px; }
@media (max-width: 700px) { .layout { grid-template-columns: 1fr; grid-template-rows: auto minmax(0, 1fr) auto; } }
</style>
