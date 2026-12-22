<script setup lang="ts">
// Sipariş onayı (CSR).
definePageMeta({ layout: 'checkout', middleware: 'auth' })
useHead({ title: 'Siparişin alındı' })
useSeoMeta({ robots: 'noindex' })

const route = useRoute()
const id = String(route.params.id)
const { order, loading, error, loadOne } = useOrders()
onMounted(() => loadOne(id))
</script>

<template>
  <div class="ok">
    <div v-if="loading || (!order && !error)" class="ok__loading"><AtomsSpinner /></div>
    <MoleculesErrorState v-else-if="error" :message="error" @retry="loadOne(id)" />
    <MoleculesEmptyState v-else-if="!order" icon="box" title="Sipariş bulunamadı" action-label="Siparişlerim" action-to="/hesabim/siparisler" />
    <template v-else>
      <span class="ok__icon"><AtomsIcon name="check-circle" :size="64" /></span>
      <h1>Teşekkürler, siparişin alındı!</h1>
      <p class="ok__lead">
        Sipariş numaran <strong>{{ orderNumber(order.id) }}</strong>.
        <template v-if="order.shipping.id === 'dijital'">Dijital ürünlerin e-posta adresine gönderildi.</template>
        <template v-else>Siparişin {{ order.shipping.eta }} içinde {{ order.address.district }} / {{ order.address.city }} adresine teslim edilecek.</template>
      </p>
      <div class="ok__box">
        <MoleculesCartItem v-for="i in order.items" :key="i.lineId" :item="i" compact readonly />
        <MoleculesPriceRow label="Ara toplam" :amount="order.subtotal" />
        <MoleculesPriceRow :label="order.shipping.label" :amount="order.shippingFee" free-text="Ücretsiz" />
        <MoleculesPriceRow v-if="order.discount" :label="`Kupon (${order.couponCode})`" :amount="order.discount" negative />
        <MoleculesPriceRow label="Ödenen tutar" :amount="order.total" total />
        <p class="ok__pay">{{ order.payment.brand }} •••• {{ order.payment.last4 }} · {{ order.payment.installments === 1 ? 'Tek çekim' : `${order.payment.installments} taksit` }}</p>
      </div>
      <div class="ok__actions">
        <AtomsButton variant="white" :to="`/hesabim/siparisler/${order.id}`">Sipariş detayı</AtomsButton>
        <AtomsButton variant="outline" to="/magaza">Alışverişe devam et</AtomsButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.ok {
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
}
.ok__loading {
  min-height: 300px;
  display: grid;
  place-items: center;
}
.ok__icon {
  color: var(--green-dark);
}
.ok h1 {
  font-size: 32px;
  letter-spacing: -0.02em;
}
.ok__lead {
  color: var(--text-sub);
}
.ok__box {
  width: 100%;
  text-align: left;
  margin-top: 12px;
  padding: 8px 24px 20px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
}
.ok__pay {
  margin-top: 8px;
  font-size: 13px;
  color: var(--text-sub);
}
.ok__actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
  flex-wrap: wrap;
  justify-content: center;
}
</style>
