<script setup lang="ts">
// Atom: yükleniyor göstergesi.
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 32, label: 'Yükleniyor' })
</script>

<template>
  <span class="spinner" role="status" :style="{ width: `${size}px`, height: `${size}px` }">
    <span class="sr-only">{{ label }}</span>
  </span>
</template>

<style scoped>
.spinner {
  display: inline-block;
  border-radius: 50%;
  border: 3px solid var(--bg-highlight);
  border-top-color: var(--green);
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
