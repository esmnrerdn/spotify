<script setup lang="ts">
// Molecule: yıldızlar + puan + değerlendirme sayısı.
defineProps<{ rating: number; count: number }>()
</script>

<template>
  <div class="rs">
    <AtomsRating :model-value="rating" :size="16" />
    <strong>{{ rating.toFixed(1) }}</strong>
    <span class="rs__count">({{ formatNumber(count) }} değerlendirme)</span>
  </div>
</template>

<style scoped>
.rs {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}
.rs__count {
  color: var(--text-sub);
}
</style>
