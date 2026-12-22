<script setup lang="ts">
// Atom: radyo düğmesi (v-model seçili değeri tutar).
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ value: string; name: string; disabled?: boolean }>(), { disabled: false })
</script>

<template>
  <label class="radio" :class="{ 'radio--checked': model === value, 'radio--disabled': disabled }">
    <input v-model="model" type="radio" :name="name" :value="value" :disabled="disabled" />
    <span class="radio__dot" aria-hidden="true" />
    <span class="radio__label"><slot /></span>
  </label>
</template>

<style scoped>
.radio {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
}
.radio input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.radio__dot {
  flex: none;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  border-radius: 50%;
  border: 2px solid var(--line-strong);
  transition: border-color 0.15s, border-width 0.15s;
}
.radio--checked .radio__dot {
  border: 6px solid var(--green);
}
.radio input:focus-visible + .radio__dot {
  outline: 2px solid var(--text);
  outline-offset: 2px;
}
.radio__label {
  flex: 1;
  min-width: 0;
}
.radio--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
