<script setup lang="ts">
// Molecule: bildirim (toast) kutusu.
import type { Toast } from '~/types'

const props = defineProps<{ toast: Toast }>()
const emit = defineEmits<{ close: [id: number] }>()
const icon = computed(() => (props.toast.type === 'success' ? 'check-circle' : props.toast.type === 'error' ? 'alert' : 'info'))
</script>

<template>
  <div class="toast" :class="`toast--${toast.type}`" role="status">
    <AtomsIcon :name="icon" :size="20" class="toast__icon" />
    <p class="toast__msg">{{ toast.message }}</p>
    <NuxtLink v-if="toast.action" :to="toast.action.to" class="toast__action" @click="emit('close', toast.id)">{{ toast.action.label }}</NuxtLink>
    <button type="button" class="toast__close" aria-label="Bildirimi kapat" @click="emit('close', toast.id)">
      <AtomsIcon name="close" :size="16" />
    </button>
  </div>
</template>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 280px;
  max-width: 480px;
  padding: 12px 14px 12px 16px;
  border-radius: var(--radius);
  background: #3d91f4;
  color: #fff;
  box-shadow: var(--shadow);
  font-size: 14px;
}
.toast--success {
  background: #fff;
  color: #000;
}
.toast--success .toast__icon {
  color: var(--green-dark);
}
.toast--error {
  background: #e91429;
}
.toast__msg {
  flex: 1;
  font-weight: 600;
}
.toast__action {
  font-weight: 700;
  text-decoration: underline;
  white-space: nowrap;
}
.toast__close {
  opacity: 0.7;
  display: grid;
}
.toast__close:hover {
  opacity: 1;
}
</style>
