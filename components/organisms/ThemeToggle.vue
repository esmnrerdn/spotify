<script setup lang="ts">
// Organism: koyu / açık tema düğmesi (Mağaza ve Hesabım sayfalarında).
const { theme, toggleTheme } = useTheme()
const label = computed(() => (theme.value === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'))
</script>

<template>
  <button type="button" class="tt" :aria-label="label" :title="label" @click="toggleTheme">
    <svg v-if="theme === 'dark'" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 17.5a1 1 0 0 1 1 1V21a1 1 0 1 1-2 0v-.5a1 1 0 0 1 1-1zM3 11h1.5a1 1 0 1 1 0 2H3a1 1 0 1 1 0-2zm16.5 0H21a1 1 0 1 1 0 2h-1.5a1 1 0 1 1 0-2zM5.64 4.22l1.06 1.06a1 1 0 0 1-1.42 1.42L4.22 5.64a1 1 0 0 1 1.42-1.42zm12.08 12.08 1.06 1.06a1 1 0 0 1-1.42 1.42l-1.06-1.06a1 1 0 0 1 1.42-1.42zM4.22 18.36l1.06-1.06a1 1 0 1 1 1.42 1.42l-1.06 1.06a1 1 0 0 1-1.42-1.42zM16.3 5.28l1.06-1.06a1 1 0 0 1 1.42 1.42L17.72 6.7a1 1 0 0 1-1.42-1.42z"/></svg>
    <svg v-else viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M20.7 14.2A8.5 8.5 0 0 1 9.8 3.3a.75.75 0 0 0-1-.9A10 10 0 1 0 21.6 15.2a.75.75 0 0 0-.9-1z"/></svg>
  </button>
</template>

<style scoped>
.tt {
  width: 40px;
  height: 40px;
  flex: none;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--text-sub);
  background: var(--bg-elevated);
  transition: color 0.15s, transform 0.15s;
}
.tt:hover {
  color: var(--text);
  transform: scale(1.06);
}
</style>
