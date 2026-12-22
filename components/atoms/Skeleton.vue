<script setup lang="ts">
// Atom: içerik yüklenirken yer tutan parıltılı blok.
withDefaults(defineProps<{ width?: string; height?: string; radius?: string; circle?: boolean }>(), {
  width: '100%', height: '16px', radius: '4px', circle: false,
})
</script>

<template>
  <span
    class="skeleton"
    aria-hidden="true"
    :style="{ width, height: circle ? width : height, borderRadius: circle ? '50%' : radius, aspectRatio: circle ? '1' : undefined }"
  />
</template>

<style scoped>
.skeleton {
  display: block;
  background: linear-gradient(90deg, var(--bg-elevated) 0%, var(--bg-highlight) 50%, var(--bg-elevated) 100%);
  background-size: 200% 100%;
  animation: shimmer 1.4s ease-in-out infinite;
}
@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}
</style>
