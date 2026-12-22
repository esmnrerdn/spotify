<script setup lang="ts">
// Organism: mini sepet çekmecesi (sağdan açılır).
const ui = useUiStore()
const cart = useCartStore()
const open = computed({ get: () => ui.drawers.miniCart, set: (v: boolean) => (v ? ui.openDrawer('miniCart') : ui.closeDrawer('miniCart')) })
const progress = computed(() => Math.min(100, Math.round((cart.subtotal / FREE_SHIPPING_LIMIT) * 100)))
</script>

<template>
  <MoleculesDrawer v-model:open="open" :title="`Sepetin (${cart.count})`">
    <MoleculesEmptyState v-if="cart.isEmpty" icon="cart" title="Sepetin boş" text="Plaklar, merch ve sesli kitaplar seni bekliyor." action-label="Mağazaya göz at" action-to="/magaza" />
    <template v-else>
      <div v-if="!cart.onlyDigital" class="mc__ship">
        <p v-if="cart.remainingForFreeShipping > 0">
          Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ekle
        </p>
        <p v-else><AtomsIcon name="truck" :size="16" /> Kargon <strong>ücretsiz!</strong></p>
        <span class="mc__bar"><span :style="{ width: `${progress}%` }" /></span>
      </div>
      <MoleculesCartItem
        v-for="item in cart.items"
        :key="item.lineId"
        :item="item"
        compact
        @update:quantity="cart.setQuantity"
        @remove="cart.remove"
      />
    </template>
    <template v-if="!cart.isEmpty" #footer>
      <MoleculesPriceRow label="Ara toplam" :amount="cart.subtotal" total />
      <div class="mc__actions">
        <AtomsButton to="/sepet" variant="outline" block>Sepete git</AtomsButton>
        <AtomsButton to="/odeme/adres" block>Ödemeye geç</AtomsButton>
      </div>
    </template>
  </MoleculesDrawer>
</template>

<style scoped>
.mc__ship {
  padding: 12px 14px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  font-size: 13px;
  margin-bottom: 4px;
}
.mc__ship p {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.mc__bar {
  display: block;
  height: 4px;
  border-radius: 2px;
  background: var(--bg-highlight);
  margin-top: 8px;
  overflow: hidden;
}
.mc__bar span {
  display: block;
  height: 100%;
  background: var(--green);
  transition: width 0.3s;
}
.mc__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 12px;
}
.mc__actions :deep(.btn) {
  padding: 0 12px;
}
</style>
