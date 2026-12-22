<script setup lang="ts">
// Atom: açılır seçim kutusu.
import type { SelectOption } from '~/types'

const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ id?: string; options: SelectOption[]; placeholder?: string; invalid?: boolean; compact?: boolean }>(), {
  id: undefined, placeholder: '', invalid: false, compact: false,
})
</script>

<template>
  <span class="select" :class="{ 'select--compact': compact }">
    <select :id="id" v-model="model" :class="{ invalid }" :aria-invalid="invalid || undefined">
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
    <svg class="select__arrow" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M4.6 8.6 12 16l7.4-7.4 1.4 1.4-8.8 8.8L3.2 10z" fill="currentColor" />
    </svg>
  </span>
</template>

<style scoped>
.select {
  position: relative;
  display: inline-flex;
  width: 100%;
}
select {
  appearance: none;
  width: 100%;
  height: 48px;
  padding: 0 40px 0 14px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--line-strong);
  background: var(--bg-base);
  color: var(--text);
  font-size: 16px;
  cursor: pointer;
}
.select--compact select {
  height: 36px;
  font-size: 14px;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  border-color: transparent;
}
select:focus {
  outline: none;
  border-color: var(--text);
}
select.invalid {
  border-color: var(--error);
}
.select__arrow {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: var(--text-sub);
}
</style>
