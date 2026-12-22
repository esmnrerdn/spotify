<script setup lang="ts">
// Atom: onay kutusu (v-model: boolean). Etiket varsayılan slot ile verilir.
const model = defineModel<boolean>({ default: false })
withDefaults(defineProps<{ id?: string; invalid?: boolean; disabled?: boolean }>(), { id: undefined, invalid: false, disabled: false })
</script>

<template>
  <label class="checkbox" :class="{ 'checkbox--invalid': invalid, 'checkbox--disabled': disabled }">
    <input :id="id" v-model="model" type="checkbox" :disabled="disabled" :aria-invalid="invalid || undefined" />
    <span class="checkbox__box" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="14" height="14"><path d="M9.5 16.2 4.8 11.5l-1.4 1.4 6.1 6.1L20.6 7.9l-1.4-1.4z" fill="currentColor" /></svg>
    </span>
    <span class="checkbox__label"><slot /></span>
  </label>
</template>

<style scoped>
.checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  font-size: 14px;
  line-height: 1.45;
  color: var(--text);
}
.checkbox input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.checkbox__box {
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  border-radius: 3px;
  border: 1px solid var(--line-strong);
  display: grid;
  place-items: center;
  color: transparent;
  transition: background-color 0.15s, border-color 0.15s;
}
.checkbox:hover .checkbox__box {
  border-color: var(--text);
}
.checkbox input:checked + .checkbox__box {
  background: var(--green);
  border-color: var(--green);
  color: #000;
}
.checkbox input:focus-visible + .checkbox__box {
  outline: 2px solid var(--text);
  outline-offset: 2px;
}
.checkbox--invalid .checkbox__box {
  border-color: var(--error);
}
.checkbox--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
