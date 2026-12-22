<script setup lang="ts">
// Organism: sepet düğmesi (adet rozeti + mini sepeti açar).
const cart = useCartStore()
const ui = useUiStore()
</script>

<template>
  <button type="button" class="cart-btn" :aria-label="`Sepet, ${cart.count} ürün`" @click="ui.openDrawer('miniCart')">
    <AtomsIcon name="cart" />
    <AtomsBadge :count="cart.count" class="cart-btn__badge" />
  </button>
</template>

<style scoped>
.cart-btn {
  position: relative;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: var(--text-sub);
  transition: color 0.15s, transform 0.15s;
}
.cart-btn:hover {
  color: var(--text);
  transform: scale(1.06);
}
.cart-btn__badge {
  position: absolute;
  top: 0;
  right: -2px;
}
</style>
