<script setup lang="ts">
// Molecule: kenardan açılan çekmece paneli (mini sepet, mobil menü, filtre paneli).
const open = defineModel<boolean>('open', { required: true })
withDefaults(defineProps<{ title: string; side?: 'left' | 'right' }>(), { side: 'right' })
const titleId = useId()

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}
watch(open, (v) => {
  if (!import.meta.client) return
  document.body.style.overflow = v ? 'hidden' : ''
  if (v) document.addEventListener('keydown', onKey)
  else document.removeEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  if (!import.meta.client) return
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition :name="`drawer-${side}`">
      <div v-if="open" class="drawer" :class="`drawer--${side}`" @mousedown.self="open = false">
        <aside class="drawer__panel" role="dialog" aria-modal="true" :aria-labelledby="titleId">
          <header class="drawer__head">
            <h2 :id="titleId">{{ title }}</h2>
            <button type="button" class="drawer__close" aria-label="Kapat" @click="open = false">
              <AtomsIcon name="close" :size="20" />
            </button>
          </header>
          <div class="drawer__body"><slot /></div>
          <footer v-if="$slots.footer" class="drawer__foot"><slot name="footer" /></footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  background: rgba(0, 0, 0, 0.6);
}
.drawer--right {
  justify-content: flex-end;
}
.drawer__panel {
  width: min(420px, 100%);
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--bg-base);
  color: var(--text);
  box-shadow: var(--shadow-lg);
}
.drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 12px;
}
.drawer__head h2 {
  font-size: 20px;
}
.drawer__close {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: var(--text-sub);
}
.drawer__close:hover {
  color: var(--text);
  background: var(--bg-highlight);
}
.drawer__body {
  flex: 1;
  overflow: auto;
  padding: 0 20px;
}
.drawer__foot {
  padding: 16px 20px 20px;
  border-top: 1px solid var(--line);
}
.drawer-right-enter-active,
.drawer-right-leave-active,
.drawer-left-enter-active,
.drawer-left-leave-active {
  transition: opacity 0.25s;
}
.drawer-right-enter-active .drawer__panel,
.drawer-right-leave-active .drawer__panel,
.drawer-left-enter-active .drawer__panel,
.drawer-left-leave-active .drawer__panel {
  transition: transform 0.25s ease;
}
.drawer-right-enter-from,
.drawer-right-leave-to,
.drawer-left-enter-from,
.drawer-left-leave-to {
  opacity: 0;
}
.drawer-right-enter-from .drawer__panel,
.drawer-right-leave-to .drawer__panel {
  transform: translateX(100%);
}
.drawer-left-enter-from .drawer__panel,
.drawer-left-leave-to .drawer__panel {
  transform: translateX(-100%);
}
</style>
