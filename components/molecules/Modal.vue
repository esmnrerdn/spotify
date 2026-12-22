<script setup lang="ts">
// Molecule: modal pencere kabuğu (arka plan, başlık, kapat, Esc ile kapanma, odak yönetimi).
const open = defineModel<boolean>('open', { required: true })
withDefaults(defineProps<{ title: string; size?: 'sm' | 'md' | 'lg' }>(), { size: 'md' })
const panel = ref<HTMLElement | null>(null)
const titleId = useId()
let lastFocused: HTMLElement | null = null

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}
watch(open, async (v) => {
  if (!import.meta.client) return
  if (v) {
    lastFocused = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    await nextTick()
    panel.value?.querySelector<HTMLElement>('input, select, textarea, button:not(.modal__close)')?.focus()
  } else {
    document.removeEventListener('keydown', onKey)
    document.body.style.overflow = ''
    lastFocused?.focus()
  }
})
onBeforeUnmount(() => {
  if (!import.meta.client) return
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal" @mousedown.self="open = false">
        <div ref="panel" class="modal__panel" :class="`modal__panel--${size}`" role="dialog" aria-modal="true" :aria-labelledby="titleId">
          <header class="modal__head">
            <h2 :id="titleId">{{ title }}</h2>
            <button type="button" class="modal__close" aria-label="Kapat" @click="open = false">
              <AtomsIcon name="close" :size="20" />
            </button>
          </header>
          <div class="modal__body"><slot /></div>
          <footer v-if="$slots.footer" class="modal__foot"><slot name="footer" /></footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.7);
}
.modal__panel {
  width: 100%;
  max-height: calc(100vh - 32px);
  overflow: auto;
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  color: var(--text);
  box-shadow: var(--shadow-lg);
}
.modal__panel--sm {
  max-width: 420px;
}
.modal__panel--md {
  max-width: 560px;
}
.modal__panel--lg {
  max-width: 860px;
}
.modal__head {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px 12px;
  background: var(--bg-elevated);
}
.modal__head h2 {
  font-size: 22px;
  letter-spacing: -0.02em;
}
.modal__close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--text-sub);
}
.modal__close:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.1);
}
.modal__body {
  padding: 8px 24px 24px;
}
.modal__foot {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 0 24px 24px;
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s;
}
.modal-enter-active .modal__panel,
.modal-leave-active .modal__panel {
  transition: transform 0.2s;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .modal__panel,
.modal-leave-to .modal__panel {
  transform: translateY(16px) scale(0.98);
}
@media (max-width: 767px) {
  .modal {
    place-items: end center;
    padding: 0;
  }
  .modal__panel {
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    max-height: 92vh;
  }
}
</style>
