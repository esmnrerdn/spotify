<script setup lang="ts">
// Molecule: sepet satırı. Adet değişimi ve silme işlemleri emit ile üst bileşene bildirilir.
import type { CartItem } from '~/types'

const props = withDefaults(defineProps<{ item: CartItem; compact?: boolean; readonly?: boolean }>(), { compact: false, readonly: false })
const emit = defineEmits<{ 'update:quantity': [lineId: string, quantity: number]; remove: [lineId: string] }>()
const qty = computed({
  get: () => props.item.quantity,
  set: (v: number) => emit('update:quantity', props.item.lineId, v),
})
</script>

<template>
  <article class="ci" :class="{ 'ci--compact': compact }">
    <NuxtLink :to="`/magaza/urun/${item.productId}`" class="ci__img">
      <AtomsImage :src="item.image" :alt="item.title" />
    </NuxtLink>
    <div class="ci__body">
      <NuxtLink :to="`/magaza/urun/${item.productId}`" class="ci__title">{{ item.title }}</NuxtLink>
      <p class="ci__meta">
        {{ item.brandName }}<template v-if="item.variantLabel"> · {{ item.variantLabel }}</template>
        <AtomsTag v-if="item.isDigital" tone="outline" class="ci__digital">Dijital</AtomsTag>
      </p>
      <div class="ci__row">
        <MoleculesQuantitySelector v-if="!readonly" v-model="qty" :max="item.maxQuantity" small />
        <span v-else class="ci__qty">{{ item.quantity }} adet</span>
        <AtomsPrice :amount="item.unitPrice * item.quantity" :size="compact ? 'sm' : 'md'" />
      </div>
    </div>
    <button v-if="!readonly" type="button" class="ci__remove" :aria-label="`${item.title} ürününü sepetten çıkar`" @click="emit('remove', item.lineId)">
      <AtomsIcon name="trash" :size="18" />
    </button>
  </article>
</template>

<style scoped>
.ci {
  position: relative;
  display: grid;
  grid-template-columns: 96px 1fr auto;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
}
.ci--compact {
  grid-template-columns: 64px 1fr auto;
  gap: 12px;
  padding: 12px 0;
}
.ci__img {
  display: block;
}
.ci__body {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ci__title {
  font-weight: 700;
  line-height: 1.3;
}
.ci__title:hover {
  text-decoration: underline;
}
.ci__meta {
  font-size: 13px;
  color: var(--text-sub);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.ci__row {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.ci__qty {
  font-size: 14px;
  color: var(--text-sub);
}
.ci__remove {
  color: var(--text-sub);
  align-self: start;
  padding: 4px;
  border-radius: 50%;
}
.ci__remove:hover {
  color: var(--text);
  background: var(--bg-highlight);
}
</style>
