<script setup lang="ts">
// Molecule: özet satırı (Ara toplam, Kargo, İndirim, Toplam).
withDefaults(defineProps<{ label: string; amount: number; total?: boolean; negative?: boolean; freeText?: string }>(), {
  total: false, negative: false, freeText: '',
})
</script>

<template>
  <div class="row" :class="{ 'row--total': total }">
    <span>{{ label }}</span>
    <span v-if="freeText && amount === 0" class="row__free">{{ freeText }}</span>
    <span v-else :class="{ 'row__neg': negative }">{{ negative ? '−' : '' }}{{ formatPrice(amount) }}</span>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  color: var(--text-sub);
  padding: 6px 0;
}
.row--total {
  color: var(--text);
  font-size: 18px;
  font-weight: 700;
  padding-top: 14px;
  margin-top: 8px;
  border-top: 1px solid var(--line);
}
.row__free {
  color: var(--green);
  font-weight: 700;
}
.row__neg {
  color: var(--green);
}
</style>
