<script setup lang="ts">
// Organism: ekranın altında beliren bildirimler.
const ui = useUiStore()
</script>

<template>
  <Teleport to="body">
    <div class="tc" aria-live="polite">
      <TransitionGroup name="toast">
        <MoleculesToastItem v-for="t in ui.toasts" :key="t.id" :toast="t" @close="ui.dismissToast" />
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.tc {
  position: fixed;
  left: 50%;
  bottom: 96px;
  transform: translateX(-50%);
  z-index: 120;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}
.tc > * {
  pointer-events: auto;
}
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.25s, transform 0.25s;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
