<script setup lang="ts">
// Molecule: veri çekilemediğinde gösterilen hata kutusu + tekrar dene.
withDefaults(defineProps<{ title?: string; message?: string }>(), {
  title: 'Bir şeyler ters gitti',
  message: 'İçerik yüklenemedi. Katalog API’sinin çalıştığından emin ol (npm run api) ve tekrar dene.',
})
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <section class="err" role="alert">
    <AtomsIcon name="alert" :size="36" class="err__icon" />
    <h2>{{ title }}</h2>
    <p>{{ message }}</p>
    <AtomsButton variant="outline" size="sm" @click="emit('retry')">Tekrar dene</AtomsButton>
  </section>
</template>

<style scoped>
.err {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  padding: 48px 16px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
}
.err__icon {
  color: var(--warning);
}
.err h2 {
  font-size: 20px;
}
.err p {
  color: var(--text-sub);
  max-width: 460px;
  font-size: 14px;
}
</style>
