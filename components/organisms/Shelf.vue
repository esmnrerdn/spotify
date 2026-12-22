<script setup lang="ts">
// Organism: yatay kaydırılabilir raf (başlık + oklar + slot içeriği). Ürün, sanatçı ve kampanya rafları kullanır.
withDefaults(defineProps<{ title: string; to?: string; subtitle?: string; wide?: boolean }>(), { to: '', subtitle: '', wide: false })
const row = ref<HTMLElement | null>(null)
function scroll(dir: 1 | -1) {
  row.value?.scrollBy({ left: dir * row.value.clientWidth * 0.8, behavior: 'smooth' })
}
</script>

<template>
  <section class="shelf">
    <MoleculesShelfHeader :title="title" :to="to" :subtitle="subtitle" />
    <div class="shelf__wrap">
      <button type="button" class="shelf__arrow shelf__arrow--l" aria-label="Geri kaydır" @click="scroll(-1)">
        <AtomsIcon name="chevron-left" :size="18" />
      </button>
      <div ref="row" class="shelf__row" :class="{ 'shelf__row--wide': wide }">
        <slot />
      </div>
      <button type="button" class="shelf__arrow shelf__arrow--r" aria-label="İleri kaydır" @click="scroll(1)">
        <AtomsIcon name="chevron-right" :size="18" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.shelf {
  margin-bottom: 32px;
}
.shelf__wrap {
  position: relative;
}
.shelf__row {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: max(168px, calc(100% / 5.3));
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}
.shelf__row > :deep(*) {
  scroll-snap-align: start;
}
.shelf__row--wide {
  grid-auto-columns: max(260px, calc(100% / 3.2));
  gap: 16px;
  padding: 8px 12px;
}
.shelf__row::-webkit-scrollbar {
  display: none;
}
.shelf__arrow {
  position: absolute;
  top: 36%;
  z-index: 2;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--bg-elevated);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  opacity: 0;
  transition: opacity 0.2s, background-color 0.15s;
}
.shelf__arrow--l {
  left: 4px;
}
.shelf__arrow--r {
  right: 4px;
}
.shelf__wrap:hover .shelf__arrow,
.shelf__arrow:focus-visible {
  opacity: 1;
}
.shelf__arrow:hover {
  background: var(--bg-highlight);
}
@media (max-width: 767px) {
  .shelf__row {
    grid-auto-columns: 44%;
  }
  .shelf__row--wide {
    grid-auto-columns: 80%;
  }
  .shelf__arrow {
    display: none;
  }
}
</style>
