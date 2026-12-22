<script setup lang="ts">
// Atom: ayırıcı çizgi.
withDefaults(defineProps<{ spacing?: number; vertical?: boolean }>(), { spacing: 24, vertical: false })
</script>

<template>
  <hr v-if="!vertical" class="divider" :style="{ margin: `${spacing}px 0` }" />
  <span v-else class="divider-v" aria-hidden="true" />
</template>

<style scoped>
.divider {
  border: 0;
  border-top: 1px solid var(--line);
}
.divider-v {
  display: inline-block;
  width: 1px;
  height: 28px;
  background: var(--text);
  opacity: 0.9;
}
</style>
