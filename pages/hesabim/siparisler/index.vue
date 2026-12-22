<script setup lang="ts">
// Siparişlerim — liste.
useHead({ title: 'Siparişlerim' })
const { orders, loading, error, loadAll } = useOrders()
onMounted(loadAll)
</script>

<template>
  <section class="acc-page">
    <h1>Siparişlerim</h1>
    <div v-if="loading" class="list">
      <AtomsSkeleton v-for="i in 3" :key="i" height="88px" radius="8px" />
    </div>
    <MoleculesErrorState v-else-if="error" :message="error" @retry="loadAll" />
    <MoleculesEmptyState v-else-if="!orders.length" icon="box" title="Henüz siparişin yok" text="Verdiğin siparişler burada listelenecek." action-label="Alışverişe başla" action-to="/magaza" />
    <div v-else class="list">
      <MoleculesOrderCard v-for="o in orders" :key="o.id" :order="o" />
    </div>
  </section>
</template>

<style scoped>
.acc-page h1 {
  font-size: 32px;
  letter-spacing: -0.02em;
  margin-bottom: 20px;
}
.list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
