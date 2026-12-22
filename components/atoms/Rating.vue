<script setup lang="ts">
// Atom: yıldız puanı. readonly=false olduğunda tıklanarak puan verilir (v-model).
const model = defineModel<number>({ default: 0 })
const props = withDefaults(defineProps<{ readonly?: boolean; size?: number; invalid?: boolean }>(), { readonly: true, size: 16, invalid: false })
const hover = ref(0)
const shown = computed(() => (hover.value || model.value))
const fill = (i: number) => Math.max(0, Math.min(1, shown.value - (i - 1))) * 100
function set(i: number) {
  if (!props.readonly) model.value = i
}
</script>

<template>
  <span
    class="rating"
    :class="{ 'rating--input': !readonly, 'rating--invalid': invalid }"
    :role="readonly ? 'img' : 'radiogroup'"
    :aria-label="readonly ? `5 üzerinden ${model.toFixed(1)} puan` : 'Puan ver'"
    @mouseleave="hover = 0"
  >
    <component
      :is="readonly ? 'span' : 'button'"
      v-for="i in 5"
      :key="i"
      class="rating__star"
      :type="readonly ? undefined : 'button'"
      :role="readonly ? undefined : 'radio'"
      :aria-checked="readonly ? undefined : model === i"
      :aria-label="readonly ? undefined : `${i} yıldız`"
      :style="{ width: `${size}px`, height: `${size}px` }"
      @mouseenter="!readonly && (hover = i)"
      @click="set(i)"
    >
      <svg viewBox="0 0 24 24" :width="size" :height="size" aria-hidden="true">
        <path class="bg" d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.6l-6 3.3 1.3-6.7-5-4.7 6.8-.8z" />
      </svg>
      <span class="rating__fill" :style="{ width: `${fill(i)}%` }">
        <svg viewBox="0 0 24 24" :width="size" :height="size" aria-hidden="true">
          <path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.6l-6 3.3 1.3-6.7-5-4.7 6.8-.8z" />
        </svg>
      </span>
    </component>
  </span>
</template>

<style scoped>
.rating {
  display: inline-flex;
  gap: 2px;
  vertical-align: middle;
}
.rating__star {
  position: relative;
  display: inline-block;
}
.rating__star .bg {
  fill: var(--line-strong);
}
.rating__fill {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  fill: var(--green);
}
.rating--input .rating__star {
  cursor: pointer;
}
.rating--input .rating__star:hover {
  transform: scale(1.15);
}
.rating--invalid .bg {
  fill: var(--error);
}
</style>
