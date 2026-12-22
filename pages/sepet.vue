<script setup lang="ts">
// Sepet (CSR) — kullanıcıya özel, SEO gerekmez.
import type { Product } from '~/types'

definePageMeta({ layout: 'player' })
useHead({ title: 'Sepetin' })
useSeoMeta({ robots: 'noindex' })

const auth = useAuthStore()
const cart = useCartStore()
const api = useApi()
onMounted(() => auth.init())

const excludeIds = computed(() => cart.items.map((i) => i.productId).join(','))
const { data: suggestions, pending } = useAsyncData('cart-suggestions', () => api<Product[]>('/api/recommendations', { exclude: excludeIds.value, limit: 10 }), {
  server: false,
  lazy: true,
})
const progress = computed(() => Math.min(100, Math.round((cart.subtotal / FREE_SHIPPING_LIMIT) * 100)))
</script>

<template>
  <div class="cart">
    <h1>Sepetin</h1>
    <div v-if="!auth.ready" class="cart__loading"><AtomsSpinner /></div>
    <MoleculesEmptyState
      v-else-if="cart.isEmpty"
      icon="cart"
      title="Sepetin şu anda boş"
      text="Sevdiğin sanatçıların plaklarına, merch ürünlerine ve sesli kitaplara göz at."
      action-label="Alışverişe başla"
      action-to="/magaza"
    />
    <div v-else class="cart__grid">
      <section aria-label="Sepetteki ürünler">
        <div v-if="!cart.onlyDigital" class="cart__ship">
          <AtomsIcon name="truck" :size="20" />
          <p v-if="cart.remainingForFreeShipping > 0">
            <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ekle, kargo ücretsiz olsun.
          </p>
          <p v-else>Tebrikler, kargon <strong>ücretsiz</strong>!</p>
          <span class="cart__bar"><span :style="{ width: `${progress}%` }" /></span>
        </div>
        <MoleculesCartItem v-for="item in cart.items" :key="item.lineId" :item="item" @update:quantity="cart.setQuantity" @remove="cart.remove" />
        <div class="cart__links">
          <AtomsButton variant="outline" size="sm" to="/magaza"><AtomsIcon name="arrow-left" :size="16" /> Alışverişe devam et</AtomsButton>
          <AtomsButton variant="ghost" size="sm" @click="cart.clear()">Sepeti boşalt</AtomsButton>
        </div>
      </section>
      <OrganismsCheckoutSummary :show-items="false">
        <AtomsButton block size="lg" to="/odeme/adres">Ödemeye geç</AtomsButton>
        <p v-if="!auth.user" class="cart__note">Ödeme adımında giriş yapman istenecek. Sepetin hesabına aktarılır.</p>
      </OrganismsCheckoutSummary>
    </div>

    <OrganismsProductShelf class="cart__suggest" title="Bunlar da ilgini çekebilir" :products="suggestions ?? []" :loading="pending" />
  </div>
</template>

<style scoped>
.cart {
  padding: 24px 24px 0;
}
.cart h1 {
  font-size: 32px;
  letter-spacing: -0.02em;
  margin-bottom: 16px;
}
.cart__loading {
  display: grid;
  place-items: center;
  min-height: 240px;
}
.cart__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 40px;
  align-items: start;
}
.cart__grid :deep(.cs) {
  top: 0;
}
.cart__ship {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 10px;
  align-items: center;
  padding: 14px 16px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  font-size: 14px;
}
.cart__bar {
  grid-column: 1 / -1;
  height: 4px;
  border-radius: 2px;
  background: var(--bg-highlight);
  overflow: hidden;
  margin-top: 6px;
}
.cart__bar span {
  display: block;
  height: 100%;
  background: var(--green);
}
.cart__links {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 0;
}
.cart__note {
  font-size: 12px;
  color: var(--text-sub);
  text-align: center;
}
.cart__suggest {
  margin: 40px -12px 0;
}
@media (max-width: 1023px) {
  .cart__grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 767px) {
  .cart {
    padding: 16px 16px 0;
  }
}
</style>
