<script setup lang="ts">
const { playing, toggle } = useMotion()
</script>

<template>
  <button
    class="pause"
    :aria-label="playing ? 'Animasyonu duraklat' : 'Animasyonu oynat'"
    :aria-pressed="!playing"
    @click="toggle"
  >
    <svg v-if="playing" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" fill="#fff" />
      <rect x="14" y="5" width="4" height="14" rx="1" fill="#fff" />
    </svg>
    <svg v-else viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M7 5l12 7-12 7z" fill="#fff" />
    </svg>
  </button>
</template>

<style scoped>
.pause {
  width: 48px; height: 48px; border-radius: 50%;
  background: rgba(42, 42, 42, .92);
  display: grid; place-items: center;
  transition: transform .15s ease, background .15s;
}
.pause:hover { background: #3a3a3a; transform: scale(1.08); }
</style>
