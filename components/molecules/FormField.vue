<script setup lang="ts">
// Molecule: etiket + form kontrolü (slot) + hata/ipucu metni.
withDefaults(defineProps<{ label: string; id: string; error?: string | null; hint?: string; required?: boolean }>(), {
  error: null, hint: '', required: false,
})
</script>

<template>
  <div class="field" :class="{ 'field--error': error }">
    <AtomsLabel :for="id" :required="required">{{ label }}</AtomsLabel>
    <slot :invalid="Boolean(error)" :describedby="error ? `${id}-error` : hint ? `${id}-hint` : undefined" />
    <p v-if="error" :id="`${id}-error`" class="field__error" role="alert">
      <AtomsIcon name="alert" :size="16" />
      {{ error }}
    </p>
    <p v-else-if="hint" :id="`${id}-hint`" class="field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
}
.field__error {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  font-size: 13px;
  color: var(--error);
}
.field__hint {
  margin-top: 6px;
  font-size: 13px;
  color: var(--text-sub);
}
</style>
