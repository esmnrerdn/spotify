<script setup lang="ts">
// Atom: kullanıcı/kişi baş harfleri.
const props = withDefaults(defineProps<{ name: string; size?: number; color?: string }>(), { size: 32, color: '#ff7a59' })
const letters = computed(() => initials(props.name || '?'))
</script>

<template>
  <span class="avatar" :style="{ width: `${size}px`, height: `${size}px`, fontSize: `${size * 0.42}px`, background: color }" aria-hidden="true">
    {{ letters }}
  </span>
</template>

<style scoped>
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  border-radius: 50%;
  color: #000;
  font-weight: 700;
  text-transform: uppercase;
}
</style>
