<script setup lang="ts">
// Atom: form etiketi.
withDefaults(defineProps<{ for?: string; required?: boolean }>(), { for: undefined, required: false })
</script>

<template>
  <label class="label" :for="$props.for">
    <slot />
    <span v-if="required" class="label__req" aria-hidden="true">*</span>
  </label>
</template>

<style scoped>
.label {
  display: inline-block;
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8px;
}
.label__req {
  color: var(--error);
  margin-left: 2px;
}
</style>
