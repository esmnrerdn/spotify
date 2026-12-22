<script setup lang="ts">
// Molecule: sipariş özeti kartı (Siparişlerim listesinde).
import type { Order, OrderStatus } from '~/types'

const props = defineProps<{ order: Order }>()
const STATUS: Record<OrderStatus, { label: string; tone: 'green' | 'yellow' | 'blue' | 'neutral' }> = {
  alindi: { label: 'Sipariş alındı', tone: 'neutral' },
  hazirlaniyor: { label: 'Hazırlanıyor', tone: 'yellow' },
  kargoda: { label: 'Kargoda', tone: 'blue' },
  'teslim-edildi': { label: 'Teslim edildi', tone: 'green' },
}
const status = computed(() => STATUS[props.order.status])
const itemCount = computed(() => props.order.items.reduce((n, i) => n + i.quantity, 0))
</script>

<template>
  <NuxtLink :to="`/hesabim/siparisler/${order.id}`" class="oc">
    <div class="oc__imgs">
      <AtomsImage v-for="i in order.items.slice(0, 3)" :key="i.lineId" :src="i.image" :alt="i.title" class="oc__img" />
    </div>
    <div class="oc__body">
      <p class="oc__no">{{ orderNumber(order.id) }}</p>
      <p class="oc__date">{{ formatDateTime(order.createdAt) }} · {{ itemCount }} ürün</p>
      <AtomsTag :tone="status.tone">{{ status.label }}</AtomsTag>
    </div>
    <div class="oc__total">
      <AtomsPrice :amount="order.total" />
      <AtomsIcon name="chevron-right" :size="20" />
    </div>
  </NuxtLink>
</template>

<style scoped>
.oc {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 20px;
  padding: 16px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  transition: background-color 0.15s;
}
.oc:hover {
  background: var(--bg-highlight);
}
.oc__imgs {
  display: flex;
}
.oc__img {
  width: 56px;
  border: 2px solid var(--bg-elevated);
  border-radius: var(--radius-xs);
}
.oc__img + .oc__img {
  margin-left: -20px;
}
.oc__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  min-width: 0;
}
.oc__no {
  font-weight: 700;
}
.oc__date {
  font-size: 13px;
  color: var(--text-sub);
}
.oc__total {
  display: flex;
  align-items: center;
  gap: 8px;
}
@media (max-width: 767px) {
  .oc {
    grid-template-columns: 1fr auto;
  }
  .oc__imgs {
    display: none;
  }
}
</style>
