<script setup lang="ts">
// Molecule: fiyat + indirim yüzdesi etiketi + (isteğe bağlı) KDV notu.
const props = withDefaults(defineProps<{ price: number; oldPrice?: number | null; size?: 'sm' | 'md' | 'lg' | 'xl'; showNote?: boolean }>(), {
  oldPrice: null, size: 'md', showNote: false,
})
const percent = computed(() => discountPercent(props.price, props.oldPrice))
</script>

<template>
  <div class="pp">
    <div class="pp__row">
      <AtomsPrice :amount="price" :old="oldPrice" :size="size" />
      <AtomsTag v-if="percent > 0" tone="green">%{{ percent }} indirim</AtomsTag>
    </div>
    <p v-if="showNote" class="pp__note">KDV dahil</p>
  </div>
</template>

<style scoped>
.pp__row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.pp__note {
  margin-top: 4px;
  font-size: 12px;
  color: var(--text-sub);
}
</style>
