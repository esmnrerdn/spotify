<script setup lang="ts">
// Atom: açma/kapama anahtarı (switch).
const model = defineModel<boolean>({ default: false })
withDefaults(defineProps<{ id?: string; label?: string }>(), { id: undefined, label: '' })
</script>

<template>
  <label class="toggle">
    <span v-if="label" class="toggle__label">{{ label }}</span>
    <input :id="id" v-model="model" type="checkbox" role="switch" :aria-checked="model" />
    <span class="toggle__track" aria-hidden="true"><span class="toggle__thumb" /></span>
  </label>
</template>

<style scoped>
.toggle {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: 14px;
}
.toggle input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.toggle__track {
  width: 40px;
  height: 22px;
  border-radius: 11px;
  background: var(--line-strong);
  position: relative;
  transition: background-color 0.15s;
}
.toggle__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.15s;
}
.toggle input:checked + .toggle__track {
  background: var(--green);
}
.toggle input:checked + .toggle__track .toggle__thumb {
  transform: translateX(18px);
}
.toggle input:focus-visible + .toggle__track {
  outline: 2px solid var(--text);
  outline-offset: 2px;
}
</style>
