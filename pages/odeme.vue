<script setup lang="ts">
// Ödeme akışının üst sayfası (CSR). Alt adımlar: /odeme/adres → /odeme/kargo → /odeme/odeme
// Middleware sırası: giriş zorunlu → sepet boş olamaz → adım sırası korunur
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty', 'checkout-step'] })
useHead({ title: 'Ödeme' })
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <div class="pay">
    <div class="pay__step">
      <NuxtPage />
    </div>
    <OrganismsCheckoutSummary class="pay__summary" />
  </div>
</template>

<style scoped>
.pay {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 48px;
  align-items: start;
}
.pay__summary {
  top: 24px;
}
.pay__step :deep(h1) {
  font-size: 28px;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}
.pay__step :deep(.lead) {
  color: var(--text-sub);
  margin-bottom: 24px;
}
@media (max-width: 1023px) {
  .pay {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .pay__summary {
    position: static;
  }
}
</style>
