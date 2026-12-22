<script setup lang="ts">
// Ödeme 2. adım: kargo seçimi. Sepette yalnızca dijital ürün varsa "Dijital teslimat" seçilir.
import type { ShippingMethodId } from '~/types'

const checkout = useCheckoutStore()
const choice = ref<string>(checkout.shippingId ?? checkout.shippingOptions[0]?.id ?? '')
watch(
  () => checkout.shippingOptions,
  (opts) => {
    if (!opts.some((o) => o.id === choice.value)) choice.value = opts[0]?.id ?? ''
  },
)
function next() {
  const option = checkout.shippingOptions.find((o) => o.id === choice.value)
  if (!option) return
  checkout.setShipping(option.id as ShippingMethodId)
  return navigateTo('/odeme/odeme')
}
</script>

<template>
  <section>
    <h1>Teslimat seçenekleri</h1>
    <p class="lead">
      <AtomsIcon name="pin" :size="16" /> {{ checkout.address?.title }} — {{ checkout.address?.district }} / {{ checkout.address?.city }}
      <NuxtLink to="/odeme/adres" class="lead__edit">Değiştir</NuxtLink>
    </p>
    <div class="ship" role="radiogroup" aria-label="Kargo seçenekleri">
      <div v-for="o in checkout.shippingOptions" :key="o.id" class="ship__opt" :class="{ 'is-on': choice === o.id }">
        <AtomsRadio v-model="choice" :value="o.id" name="shipping">
          <span class="ship__row">
            <span>
              <strong>{{ o.label }}</strong>
              <small>{{ o.description }}</small>
              <small class="ship__eta"><AtomsIcon name="clock" :size="14" /> {{ o.eta }}</small>
            </span>
            <span class="ship__price">{{ o.price === 0 ? 'Ücretsiz' : formatPrice(o.price) }}</span>
          </span>
        </AtomsRadio>
      </div>
    </div>
    <div class="step__actions">
      <AtomsButton variant="ghost" to="/odeme/adres"><AtomsIcon name="arrow-left" :size="16" /> Adrese dön</AtomsButton>
      <AtomsButton size="lg" :disabled="!choice" @click="next">Ödemeye geç</AtomsButton>
    </div>
  </section>
</template>

<style scoped>
.lead {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.lead__edit {
  font-weight: 700;
  text-decoration: underline;
  color: var(--text);
  margin-left: 6px;
}
.ship {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ship__opt {
  padding: 18px 20px;
  border-radius: var(--radius);
  border: 2px solid var(--line);
  transition: border-color 0.15s;
}
.ship__opt.is-on {
  border-color: var(--green);
}
.ship__row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}
.ship__row > span:first-child {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ship__row small {
  color: var(--text-sub);
  font-size: 13px;
}
.ship__eta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.ship__price {
  font-weight: 700;
  white-space: nowrap;
}
.step__actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 32px;
  flex-wrap: wrap;
}
</style>
