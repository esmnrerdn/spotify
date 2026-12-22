<script setup lang="ts">
// Molecule: açılır-kapanır filtre grubu başlığı (içerik slot ile gelir).
const props = withDefaults(defineProps<{ title: string; count?: number; startOpen?: boolean }>(), { count: 0, startOpen: true })
const open = ref(props.startOpen)
const id = useId()
</script>

<template>
  <section class="fg">
    <button type="button" class="fg__head" :aria-expanded="open" :aria-controls="id" @click="open = !open">
      <span>{{ title }}<span v-if="count" class="fg__count">{{ count }}</span></span>
      <AtomsIcon name="chevron-down" :size="18" class="fg__chev" :class="{ 'is-open': open }" />
    </button>
    <div v-show="open" :id="id" class="fg__body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.fg {
  border-bottom: 1px solid var(--line);
  padding: 14px 0;
}
.fg__head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
  font-size: 15px;
}
.fg__count {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  margin-left: 8px;
  padding: 0 6px;
  border-radius: 10px;
  background: var(--green);
  color: #000;
  font-size: 11px;
}
.fg__chev {
  transition: transform 0.2s;
  color: var(--text-sub);
}
.fg__chev.is-open {
  transform: rotate(180deg);
}
.fg__body {
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
