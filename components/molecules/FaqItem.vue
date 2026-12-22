<script setup lang="ts">
// Molecule: sıkça sorulan soru (akordeon).
defineProps<{ question: string }>()
const open = ref(false)
const id = useId()
</script>

<template>
  <div class="faq-item" :class="{ 'is-open': open }">
    <h3>
      <button type="button" class="faq-item__q" :aria-expanded="open" :aria-controls="id" @click="open = !open">
        {{ question }}
        <AtomsIcon name="chevron-down" :size="22" class="faq-item__chev" />
      </button>
    </h3>
    <div v-show="open" :id="id" class="faq-item__a"><slot /></div>
  </div>
</template>

<style scoped>
.faq-item {
  border-bottom: 1px solid var(--line);
}
.faq-item__q {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 0;
  font-size: 17px;
  font-weight: 700;
  text-align: left;
}
.faq-item__chev {
  transition: transform 0.2s;
}
.is-open .faq-item__chev {
  transform: rotate(180deg);
}
.faq-item__a {
  padding-bottom: 20px;
  color: var(--text-sub);
  line-height: 1.7;
}
</style>
