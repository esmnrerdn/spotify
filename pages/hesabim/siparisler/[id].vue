<script setup lang="ts">
// Sipariş detayı — ürünler, adres, kargo, ödeme özeti ve durum zaman çizelgesi.
import type { OrderStatus } from '~/types'

useHead({ title: 'Sipariş detayı' })
const route = useRoute()
const id = String(route.params.id)
const { order, loading, error, loadOne } = useOrders()
onMounted(() => loadOne(id))

const steps: Array<{ id: OrderStatus; label: string }> = [
  { id: 'alindi', label: 'Sipariş alındı' },
  { id: 'hazirlaniyor', label: 'Hazırlanıyor' },
  { id: 'kargoda', label: 'Kargoya verildi' },
  { id: 'teslim-edildi', label: 'Teslim edildi' },
]
const currentStep = computed(() => steps.findIndex((s) => s.id === order.value?.status))
</script>

<template>
  <section class="od">
    <NuxtLink to="/hesabim/siparisler" class="od__back"><AtomsIcon name="arrow-left" :size="16" /> Siparişlerim</NuxtLink>
    <div v-if="loading" class="od__loading"><AtomsSpinner /></div>
    <MoleculesErrorState v-else-if="error" :message="error" @retry="loadOne(id)" />
    <MoleculesEmptyState v-else-if="!order" icon="box" title="Sipariş bulunamadı" text="Bu sipariş sana ait değil ya da silinmiş olabilir." action-label="Siparişlerim" action-to="/hesabim/siparisler" />
    <template v-else>
      <header class="od__head">
        <h1>{{ orderNumber(order.id) }}</h1>
        <p>{{ formatDateTime(order.createdAt) }}</p>
      </header>

      <ol class="od__timeline" aria-label="Sipariş durumu">
        <li v-for="(s, i) in steps" :key="s.id" :class="{ done: i <= currentStep }">
          <span class="dot"><AtomsIcon v-if="i <= currentStep" name="check" :size="14" /></span>{{ s.label }}
        </li>
      </ol>

      <div class="od__grid">
        <div class="od__items">
          <h2>Ürünler</h2>
          <MoleculesCartItem v-for="i in order.items" :key="i.lineId" :item="i" readonly />
        </div>
        <aside class="od__side">
          <div class="box">
            <h3>Teslimat adresi</h3>
            <p><strong>{{ order.address.fullName }}</strong> · {{ order.address.phone }}</p>
            <p>{{ order.address.line }}</p>
            <p>{{ order.address.district }} / {{ order.address.city }} {{ order.address.postalCode }}</p>
          </div>
          <div class="box">
            <h3>Ödeme</h3>
            <p>{{ order.payment.brand }} •••• {{ order.payment.last4 }} · {{ order.payment.installments === 1 ? 'Tek çekim' : `${order.payment.installments} taksit` }}</p>
            <MoleculesPriceRow label="Ara toplam" :amount="order.subtotal" />
            <MoleculesPriceRow :label="order.shipping.label" :amount="order.shippingFee" free-text="Ücretsiz" />
            <MoleculesPriceRow v-if="order.discount" :label="`Kupon (${order.couponCode})`" :amount="order.discount" negative />
            <MoleculesPriceRow label="Toplam" :amount="order.total" total />
          </div>
          <NuxtLink to="/destek/iade-kosullari" class="od__help"><AtomsIcon name="return" :size="16" /> İade ve değişim nasıl yapılır?</NuxtLink>
        </aside>
      </div>
    </template>
  </section>
</template>

<style scoped>
.od__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: var(--text-sub);
  margin-bottom: 16px;
}
.od__back:hover {
  color: var(--text);
}
.od__loading {
  display: grid;
  place-items: center;
  min-height: 240px;
}
.od__head h1 {
  font-size: 32px;
  letter-spacing: -0.02em;
}
.od__head p {
  color: var(--text-sub);
}
.od__timeline {
  list-style: none;
  display: flex;
  gap: 8px;
  margin: 24px 0 32px;
  flex-wrap: wrap;
}
.od__timeline li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px 8px 8px;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  color: var(--text-sub);
  font-size: 14px;
  font-weight: 700;
}
.od__timeline li.done {
  color: var(--text);
}
.dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 2px solid var(--line-strong);
}
.done .dot {
  background: var(--green);
  border-color: var(--green);
  color: #000;
}
.od__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 32px;
  align-items: start;
}
.od__items h2 {
  font-size: 20px;
}
.od__side {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.box {
  padding: 18px 20px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  font-size: 14px;
  color: var(--text-sub);
}
.box h3 {
  color: var(--text);
  font-size: 16px;
  margin-bottom: 8px;
}
.od__help {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: underline;
}
@media (max-width: 1023px) {
  .od__grid {
    grid-template-columns: 1fr;
  }
}
</style>
