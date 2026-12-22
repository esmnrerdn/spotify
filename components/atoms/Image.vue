<script setup lang="ts">
// Atom: görsel. Sabit en-boy oranı korur; yüklenemezse nötr bir zemin gösterir.
withDefaults(
  defineProps<{ src: string; alt: string; ratio?: string; rounded?: 'none' | 'sm' | 'md' | 'full'; fit?: 'cover' | 'contain'; eager?: boolean; shadow?: boolean }>(),
  { ratio: '1 / 1', rounded: 'sm', fit: 'cover', eager: false, shadow: false },
)
const failed = ref(false)
</script>

<template>
  <span class="image" :class="[`image--${rounded}`, { 'image--shadow': shadow }]" :style="{ aspectRatio: ratio }">
    <img
      v-if="!failed && src"
      :src="src"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      :style="{ objectFit: fit }"
      @error="failed = true"
    />
    <span v-else class="image__fallback" role="img" :aria-label="alt" />
  </span>
</template>

<style scoped>
.image {
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  background: var(--bg-highlight);
}
.image img,
.image__fallback {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.image__fallback {
  background: linear-gradient(135deg, var(--bg-highlight), var(--bg-elevated));
}
.image--none {
  border-radius: 0;
}
.image--sm {
  border-radius: var(--radius-xs);
}
.image--md {
  border-radius: var(--radius);
}
.image--full {
  border-radius: 50%;
}
.image--shadow {
  box-shadow: var(--shadow);
}
</style>
