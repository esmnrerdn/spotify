<script setup lang="ts">
// Molecule: raf başlığı + "Tümünü göster" bağlantısı.
withDefaults(defineProps<{ title: string; to?: string; linkText?: string; subtitle?: string }>(), { to: '', linkText: 'Tümünü göster', subtitle: '' })
</script>

<template>
  <header class="sh">
    <div>
      <p v-if="subtitle" class="sh__sub">{{ subtitle }}</p>
      <h2 class="sh__title">
        <NuxtLink v-if="to" :to="to">{{ title }}</NuxtLink>
        <template v-else>{{ title }}</template>
      </h2>
    </div>
    <NuxtLink v-if="to" :to="to" class="sh__all">{{ linkText }}</NuxtLink>
  </header>
</template>

<style scoped>
.sh {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding: 0 12px 4px;
}
.sh__sub {
  font-size: 13px;
  color: var(--text-sub);
}
.sh__title {
  font-size: 24px;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.sh__title a:hover {
  text-decoration: underline;
}
.sh__all {
  flex: none;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-sub);
}
.sh__all:hover {
  color: var(--text);
  text-decoration: underline;
}
@media (max-width: 767px) {
  .sh__title {
    font-size: 20px;
  }
}
</style>
