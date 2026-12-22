<script setup lang="ts">
// Organism: mobilde alt gezinme çubuğu (web player düzeni).
const cart = useCartStore()
const links = [
  { to: '/magaza', label: 'Ana sayfa', icon: 'home' as const },
  { to: '/ara', label: 'Ara', icon: 'search' as const },
  { to: '/hesabim/favoriler', label: 'Kitaplığın', icon: 'library' as const },
  { to: '/sepet', label: 'Sepet', icon: 'cart' as const },
]
</script>

<template>
  <nav class="mn" aria-label="Alt menü">
    <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="mn__link" exact-active-class="is-active">
      <span class="mn__icon">
        <AtomsIcon :name="l.icon" />
        <AtomsBadge v-if="l.to === '/sepet'" :count="cart.count" class="mn__badge" />
      </span>
      {{ l.label }}
    </NuxtLink>
  </nav>
</template>

<style scoped>
.mn {
  display: none;
}
@media (max-width: 767px) {
  .mn {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding: 8px 0 calc(8px + env(safe-area-inset-bottom));
    background: linear-gradient(transparent, var(--bg) 30%);
  }
  .mn__link {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    color: var(--text-sub);
  }
  .mn__link.is-active {
    color: var(--text);
  }
  .mn__icon {
    position: relative;
  }
  .mn__badge {
    position: absolute;
    top: -6px;
    right: -10px;
  }
}
</style>
