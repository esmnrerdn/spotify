<script setup lang="ts">
// Atom: çok satırlı metin alanı.
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ id?: string; rows?: number; placeholder?: string; invalid?: boolean; maxlength?: number }>(), {
  id: undefined, rows: 4, placeholder: '', invalid: false, maxlength: undefined,
})
defineEmits<{ blur: [] }>()
</script>

<template>
  <textarea
    :id="id"
    v-model="model"
    class="textarea"
    :class="{ 'textarea--invalid': invalid }"
    :rows="rows"
    :placeholder="placeholder"
    :maxlength="maxlength"
    :aria-invalid="invalid || undefined"
    @blur="$emit('blur')"
  />
</template>

<style scoped>
.textarea {
  width: 100%;
  padding: 12px 14px;
  border-radius: var(--radius-xs);
  border: 1px solid var(--line-strong);
  background: var(--bg-base);
  color: var(--text);
  font-size: 16px;
  resize: vertical;
  line-height: 1.5;
}
.textarea:focus {
  outline: none;
  border-color: var(--text);
  box-shadow: 0 0 0 1px var(--text);
}
.textarea--invalid {
  border-color: var(--error);
}
</style>
