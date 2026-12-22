<script setup lang="ts">
// Molecule: boş durum ekranı (boş sepet, sonuç yok, sipariş yok…).
import type { IconName } from '~/components/atoms/Icon.vue'

withDefaults(defineProps<{ icon?: IconName; title: string; text?: string; actionLabel?: string; actionTo?: string }>(), {
  icon: 'music', text: '', actionLabel: '', actionTo: '',
})
</script>

<template>
  <section class="empty">
    <span class="empty__icon"><AtomsIcon :name="icon" :size="40" /></span>
    <h2>{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
    <slot />
    <AtomsButton v-if="actionLabel && actionTo" :to="actionTo" variant="white" size="md">{{ actionLabel }}</AtomsButton>
  </section>
</template>

<style scoped>
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
  padding: 56px 16px;
}
.empty__icon {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--bg-elevated);
  color: var(--text-sub);
}
.empty h2 {
  font-size: 24px;
  letter-spacing: -0.02em;
}
.empty p {
  color: var(--text-sub);
  max-width: 420px;
}
</style>
