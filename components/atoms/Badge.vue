<script setup lang="ts">
// Atom: sayı rozeti (ör. sepet adedi). 0 ise görünmez.
const props = withDefaults(defineProps<{ count: number; max?: number }>(), { max: 99 })
const text = computed(() => (props.count > props.max ? `${props.max}+` : String(props.count)))
</script>

<template>
  <span v-if="count > 0" class="badge" :aria-label="`${count} ürün`">{{ text }}</span>
</template>

<style scoped>
.badge {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--green);
  color: #000;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}
</style>
