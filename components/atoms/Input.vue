<script setup lang="ts">
// Atom: metin kutusu (v-model). Hata durumunu `invalid` ile gösterir.
const model = defineModel<string>({ default: '' })

withDefaults(
  defineProps<{
    id?: string
    type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'search'
    placeholder?: string
    invalid?: boolean
    autocomplete?: string
    inputmode?: 'text' | 'numeric' | 'tel' | 'email' | 'decimal' | 'search'
    maxlength?: number
    disabled?: boolean
    describedby?: string
  }>(),
  {
    id: undefined, type: 'text', placeholder: '', invalid: false, autocomplete: 'off', inputmode: undefined,
    maxlength: undefined, disabled: false, describedby: undefined,
  },
)
defineEmits<{ blur: [] }>()
</script>

<template>
  <input
    :id="id"
    v-model="model"
    class="input"
    :class="{ 'input--invalid': invalid }"
    :type="type"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :inputmode="inputmode"
    :maxlength="maxlength"
    :disabled="disabled"
    :aria-invalid="invalid || undefined"
    :aria-describedby="describedby"
    @blur="$emit('blur')"
  />
</template>

<style scoped>
.input {
  width: 100%;
  height: 48px;
  padding: 0 14px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--line-strong);
  background: var(--bg-base);
  color: var(--text);
  font-size: 16px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.input::placeholder {
  color: var(--text-muted);
}
.input:hover {
  border-color: var(--text-sub);
}
.input:focus {
  outline: none;
  border-color: var(--text);
  box-shadow: 0 0 0 1px var(--text);
}
.input--invalid,
.input--invalid:hover {
  border-color: var(--error);
}
.input:disabled {
  opacity: 0.6;
}
</style>
