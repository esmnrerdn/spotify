<script setup lang="ts">
// Atom: düğme. `to` verilirse NuxtLink, `href` verilirse <a>, aksi hâlde <button> olarak çizilir.
import type { ButtonSize, ButtonVariant } from '~/types'

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    to?: string
    href?: string
    type?: 'button' | 'submit'
    loading?: boolean
    disabled?: boolean
    block?: boolean
    round?: boolean
  }>(),
  { variant: 'primary', size: 'md', to: undefined, href: undefined, type: 'button', loading: false, disabled: false, block: false, round: false },
)

const NuxtLink = resolveComponent('NuxtLink')
const tag = computed(() => (props.to ? NuxtLink : props.href ? 'a' : 'button'))
const attrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href, target: '_blank', rel: 'noopener' }
  return { type: props.type, disabled: props.disabled || props.loading }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--block': block, 'btn--round': round, 'is-loading': loading }]"
    :aria-busy="loading || undefined"
  >
    <span class="btn__content"><slot /></span>
  </component>
</template>

<style scoped>
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: var(--radius-pill);
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid transparent;
  transition: transform 0.12s ease, background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
  user-select: none;
}
.btn:hover:not(:disabled) {
  transform: scale(1.04);
}
.btn:active:not(:disabled) {
  transform: scale(1);
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn__content {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.btn--sm {
  height: 32px;
  padding: 0 16px;
  font-size: 14px;
}
.btn--md {
  height: 48px;
  padding: 0 32px;
  font-size: 16px;
}
.btn--lg {
  height: 56px;
  padding: 0 40px;
  font-size: 17px;
}
.btn--round {
  padding: 0;
  aspect-ratio: 1;
}
.btn--block {
  width: 100%;
}
.btn--primary {
  background: var(--green);
  color: #000;
}
.btn--primary:hover:not(:disabled) {
  background: var(--green-hover);
}
.btn--white {
  background: var(--text);
  color: var(--bg);
}
.btn--outline {
  border-color: var(--line-strong);
  color: var(--text);
}
.btn--outline:hover:not(:disabled) {
  border-color: var(--text);
}
.btn--dark {
  background: var(--bg-elevated);
  color: var(--text);
}
.btn--dark:hover:not(:disabled) {
  background: var(--bg-highlight);
}
.btn--ghost {
  color: var(--text-sub);
}
.btn--ghost:hover:not(:disabled) {
  color: var(--text);
}
.btn--danger {
  background: var(--error-strong);
  color: #fff;
}
.is-loading .btn__content {
  visibility: hidden;
}
.is-loading::after {
  content: '';
  position: absolute;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-right-color: transparent;
  animation: btn-spin 0.7s linear infinite;
}
@keyframes btn-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
