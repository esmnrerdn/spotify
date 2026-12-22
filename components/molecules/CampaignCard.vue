<script setup lang="ts">
// Molecule: kampanya kartı.
import type { Campaign } from '~/types'

defineProps<{ campaign: Campaign }>()
</script>

<template>
  <NuxtLink :to="`/magaza/kampanya/${campaign.slug}`" class="kc" :style="{ background: `linear-gradient(135deg, ${campaign.color}, #121212)` }">
    <AtomsTag tone="green">%{{ Math.round(campaign.discountRate * 100) }}</AtomsTag>
    <h3 class="kc__title">{{ campaign.title }}</h3>
    <p class="kc__sub">{{ campaign.subtitle }}</p>
    <p class="kc__end"><AtomsIcon name="clock" :size="14" /> {{ formatDate(campaign.endsAt) }} tarihine kadar</p>
  </NuxtLink>
</template>

<style scoped>
.kc {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  min-height: 200px;
  padding: 20px;
  border-radius: var(--radius);
  color: #fff;
  transition: transform 0.15s;
}
.kc:hover {
  transform: translateY(-2px);
}
.kc__title {
  font-size: 22px;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-top: 6px;
}
.kc__sub {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.85);
}
.kc__end {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}
</style>
