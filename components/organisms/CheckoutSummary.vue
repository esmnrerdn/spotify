<script setup lang="ts">
// Organism: sipariş özeti (sepet ve ödeme adımlarında). Kupon kodu burada uygulanır.
withDefaults(defineProps<{ showItems?: boolean; showCoupon?: boolean }>(), { showItems: true, showCoupon: true })
const cart = useCartStore()
const checkout = useCheckoutStore()
const code = ref('')
const couponMessage = ref<{ ok: boolean; text: string } | null>(null)

function apply() {
  if (!code.value.trim()) return
  const c = checkout.applyCoupon(code.value)
  couponMessage.value = c ? { ok: true, text: `${c.code} uygulandı: ${c.description}` } : { ok: false, text: 'Bu kupon kodu geçerli değil.' }
  if (c) code.value = ''
}
function removeCoupon() {
  checkout.removeCoupon()
  couponMessage.value = null
}
</script>

<template>
  <aside class="cs" aria-label="Sipariş özeti">
    <h2 class="cs__title">Sipariş özeti</h2>
    <div v-if="showItems" class="cs__items">
      <MoleculesCartItem v-for="i in cart.items" :key="i.lineId" :item="i" compact readonly />
    </div>
    <MoleculesPriceRow :label="`Ara toplam (${cart.count} ürün)`" :amount="cart.subtotal" />
    <MoleculesPriceRow :label="checkout.shipping ? checkout.shipping.label : 'Kargo'" :amount="checkout.shippingFee" free-text="Ücretsiz" />
    <MoleculesPriceRow v-if="checkout.discount > 0" :label="`Kupon (${checkout.coupon?.code})`" :amount="checkout.discount" negative />
    <MoleculesPriceRow label="Toplam" :amount="checkout.total" total />
    <p class="cs__vat">Fiyatlara KDV dahildir.</p>

    <div v-if="showCoupon" class="cs__coupon">
      <div v-if="checkout.coupon" class="cs__applied">
        <AtomsTag tone="green">{{ checkout.coupon.code }}</AtomsTag>
        <button type="button" @click="removeCoupon">Kaldır</button>
      </div>
      <form v-else class="cs__form" @submit.prevent="apply">
        <label class="sr-only" for="coupon">Kupon kodu</label>
        <AtomsInput id="coupon" v-model="code" placeholder="Kupon kodu (ör. MUZIK10)" />
        <AtomsButton type="submit" variant="outline" size="sm">Uygula</AtomsButton>
      </form>
      <p v-if="couponMessage" class="cs__msg" :class="{ ok: couponMessage.ok }" role="status">{{ couponMessage.text }}</p>
    </div>
    <div v-if="$slots.default" class="cs__cta"><slot /></div>
  </aside>
</template>

<style scoped>
.cs {
  padding: 24px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  position: sticky;
  top: 96px;
}
.cs__title {
  font-size: 20px;
  margin-bottom: 8px;
}
.cs__items {
  max-height: 280px;
  overflow: auto;
  margin-bottom: 12px;
}
.cs__vat {
  margin-top: 6px;
  font-size: 12px;
  color: var(--text-sub);
}
.cs__coupon {
  margin-top: 18px;
}
.cs__form {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  align-items: center;
}
.cs__form :deep(.input) {
  height: 40px;
  font-size: 14px;
}
.cs__applied {
  display: flex;
  align-items: center;
  gap: 12px;
}
.cs__applied button {
  font-size: 13px;
  text-decoration: underline;
  color: var(--text-sub);
}
.cs__msg {
  margin-top: 8px;
  font-size: 13px;
  color: var(--error);
}
.cs__msg.ok {
  color: var(--green);
}
.cs__cta {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
