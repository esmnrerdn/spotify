<script setup lang="ts">
// Molecule: sayfalama. Seçilen sayfa emit edilir (URL'yi sayfa günceller).
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()

// 1 … 4 5 [6] 7 8 … 12
const pages = computed<Array<number | '…'>>(() => {
  const { page, totalPages } = props
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
  const out: Array<number | '…'> = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)
  if (start > 2) out.push('…')
  for (let i = start; i <= end; i++) out.push(i)
  if (end < totalPages - 1) out.push('…')
  out.push(totalPages)
  return out
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pager" aria-label="Sayfalama">
    <button type="button" class="pager__btn" :disabled="page <= 1" aria-label="Önceki sayfa" @click="emit('change', page - 1)">
      <AtomsIcon name="chevron-left" :size="18" />
    </button>
    <template v-for="(p, i) in pages" :key="`${p}-${i}`">
      <span v-if="p === '…'" class="pager__gap">…</span>
      <button
        v-else
        type="button"
        class="pager__btn"
        :class="{ 'is-current': p === page }"
        :aria-current="p === page ? 'page' : undefined"
        @click="emit('change', p)"
      >
        {{ p }}
      </button>
    </template>
    <button type="button" class="pager__btn" :disabled="page >= totalPages" aria-label="Sonraki sayfa" @click="emit('change', page + 1)">
      <AtomsIcon name="chevron-right" :size="18" />
    </button>
  </nav>
</template>

<style scoped>
.pager {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  margin: 32px 0 8px;
  flex-wrap: wrap;
}
.pager__btn {
  min-width: 40px;
  height: 40px;
  padding: 0 10px;
  border-radius: var(--radius-pill);
  display: grid;
  place-items: center;
  font-weight: 700;
  color: var(--text-sub);
}
.pager__btn:hover:not(:disabled) {
  color: var(--text);
  background: var(--bg-elevated);
}
.pager__btn.is-current {
  background: var(--text);
  color: var(--bg);
}
.pager__btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
.pager__gap {
  color: var(--text-muted);
  padding: 0 4px;
}
</style>
