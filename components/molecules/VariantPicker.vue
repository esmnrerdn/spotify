<script setup lang="ts">
// Molecule: varyant seçimi (beden, renk, bilet kategorisi…). Stoksuz seçenekler pasiftir.
import type { ProductVariant } from '~/types'

const model = defineModel<string>({ default: '' })
const props = withDefaults(defineProps<{ variant: ProductVariant; invalid?: boolean }>(), { invalid: false })
const selected = computed(() => props.variant.options.find((o) => o.id === model.value))
</script>

<template>
  <fieldset class="vp" :class="{ 'vp--invalid': invalid }">
    <legend class="vp__legend">
      {{ variant.name }}<span v-if="selected">: <strong>{{ selected.label }}</strong></span>
    </legend>
    <div class="vp__options">
      <button
        v-for="o in variant.options"
        :key="o.id"
        type="button"
        class="vp__opt"
        :class="{ 'is-selected': model === o.id }"
        :disabled="o.stock <= 0"
        :aria-pressed="model === o.id"
        @click="model = o.id"
      >
        {{ o.label }}
        <small v-if="o.priceDiff > 0">+{{ formatPrice(o.priceDiff) }}</small>
        <small v-if="o.stock <= 0">Tükendi</small>
      </button>
    </div>
    <p v-if="invalid" class="vp__error" role="alert">Lütfen {{ variant.name.toLocaleLowerCase('tr') }} seç</p>
  </fieldset>
</template>

<style scoped>
.vp {
  border: 0;
  padding: 0;
  margin: 0;
}
.vp__legend {
  font-size: 14px;
  color: var(--text-sub);
  margin-bottom: 10px;
}
.vp__legend strong {
  color: var(--text);
}
.vp__options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.vp__opt {
  min-width: 52px;
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line-strong);
  font-size: 14px;
  font-weight: 700;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.vp__opt small {
  font-size: 11px;
  font-weight: 400;
  color: var(--text-sub);
}
.vp__opt:hover:not(:disabled) {
  border-color: var(--text);
}
.vp__opt.is-selected {
  border-color: var(--green);
  box-shadow: inset 0 0 0 1px var(--green);
}
.vp__opt:disabled {
  opacity: 0.4;
  text-decoration: line-through;
  cursor: not-allowed;
}
.vp--invalid .vp__opt:not(:disabled) {
  border-color: var(--error);
}
.vp__error {
  margin-top: 8px;
  font-size: 13px;
  color: var(--error);
}
</style>
