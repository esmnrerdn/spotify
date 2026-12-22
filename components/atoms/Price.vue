<script setup lang="ts">
// Atom: fiyat. Eski fiyat verilirse üstü çizili gösterilir.
withDefaults(defineProps<{ amount: number; old?: number | null; size?: 'sm' | 'md' | 'lg' | 'xl' }>(), { old: null, size: 'md' })
</script>

<template>
  <span class="price" :class="`price--${size}`">
    <span class="price__now">{{ formatPrice(amount) }}</span>
    <s v-if="old && old > amount" class="price__old">{{ formatPrice(old) }}</s>
  </span>
</template>

<style scoped>
.price {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 2px 8px;
}
.price__now {
  font-weight: 700;
  color: var(--text);
}
.price__old {
  color: var(--text-sub);
  font-size: 0.82em;
}
.price--sm {
  font-size: 14px;
}
.price--md {
  font-size: 16px;
}
.price--lg {
  font-size: 22px;
}
.price--xl {
  font-size: 32px;
  letter-spacing: -0.02em;
}
</style>
