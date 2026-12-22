<script setup lang="ts">
// Molecule: adet seçici (− adet +).
const model = defineModel<number>({ default: 1 })
const props = withDefaults(defineProps<{ min?: number; max?: number; small?: boolean; label?: string }>(), { min: 1, max: 10, small: false, label: 'Adet' })
function change(delta: number) {
  model.value = Math.min(props.max, Math.max(props.min, model.value + delta))
}
</script>

<template>
  <div class="qty" :class="{ 'qty--sm': small }" role="group" :aria-label="label">
    <button type="button" class="qty__btn" :disabled="model <= min" :aria-label="`${label} azalt`" @click="change(-1)">
      <AtomsIcon name="minus" :size="small ? 14 : 16" />
    </button>
    <output class="qty__value" aria-live="polite">{{ model }}</output>
    <button type="button" class="qty__btn" :disabled="model >= max" :aria-label="`${label} artır`" @click="change(1)">
      <AtomsIcon name="plus" :size="small ? 14 : 16" />
    </button>
  </div>
</template>

<style scoped>
.qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-pill);
  height: 44px;
}
.qty--sm {
  height: 32px;
}
.qty__btn {
  width: 40px;
  height: 100%;
  display: grid;
  place-items: center;
  color: var(--text);
  border-radius: var(--radius-pill);
}
.qty--sm .qty__btn {
  width: 30px;
}
.qty__btn:hover:not(:disabled) {
  background: var(--bg-highlight);
}
.qty__btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.qty__value {
  min-width: 28px;
  text-align: center;
  font-weight: 700;
  font-size: 15px;
}
</style>
