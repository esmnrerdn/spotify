<script setup lang="ts">
// Molecule: ödeme adımları göstergesi (Adres → Kargo → Ödeme).
import type { StepItem } from '~/types'

defineProps<{ steps: StepItem[]; current: number }>()
</script>

<template>
  <ol class="steps" aria-label="Ödeme adımları">
    <li
      v-for="(s, i) in steps"
      :key="s.id"
      class="steps__item"
      :class="{ 'is-done': i < current, 'is-current': i === current }"
      :aria-current="i === current ? 'step' : undefined"
    >
      <NuxtLink v-if="i < current" :to="s.to" class="steps__link">
        <span class="steps__num"><AtomsIcon name="check" :size="14" /></span>{{ s.label }}
      </NuxtLink>
      <span v-else class="steps__link">
        <span class="steps__num">{{ i + 1 }}</span>{{ s.label }}
      </span>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 8px;
  counter-reset: s;
}
.steps__item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-sub);
  font-size: 14px;
  font-weight: 700;
}
.steps__item:not(:last-child)::after {
  content: '';
  width: 40px;
  height: 2px;
  background: var(--line);
  margin-left: 8px;
}
.steps__item.is-done:not(:last-child)::after {
  background: var(--green);
}
.steps__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.steps__num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 2px solid var(--line-strong);
  font-size: 13px;
}
.is-current {
  color: var(--text);
}
.is-current .steps__num {
  border-color: var(--text);
  background: var(--text);
  color: var(--bg);
}
.is-done {
  color: var(--text);
}
.is-done .steps__num {
  border-color: var(--green);
  background: var(--green);
  color: #000;
}
@media (max-width: 767px) {
  .steps__item:not(:last-child)::after {
    width: 14px;
  }
  .steps__item {
    font-size: 13px;
  }
}
</style>
