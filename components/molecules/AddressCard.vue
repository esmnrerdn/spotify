<script setup lang="ts">
// Molecule: adres kartı. selectable modunda ödeme adımında seçim için kullanılır.
import type { Address } from '~/types'

withDefaults(defineProps<{ address: Address; selectable?: boolean; selected?: boolean }>(), { selectable: false, selected: false })
const emit = defineEmits<{ edit: [address: Address]; remove: [address: Address]; select: [address: Address]; 'make-default': [address: Address] }>()
</script>

<template>
  <article class="ac" :class="{ 'ac--selected': selected, 'ac--selectable': selectable }" @click="selectable && emit('select', address)">
    <header class="ac__head">
      <span v-if="selectable" class="ac__radio" :class="{ 'is-on': selected }" aria-hidden="true" />
      <AtomsIcon name="pin" :size="18" />
      <h3>{{ address.title }}</h3>
      <AtomsTag v-if="address.isDefault" tone="green">Varsayılan</AtomsTag>
    </header>
    <p class="ac__name">{{ address.fullName }} · {{ address.phone }}</p>
    <p class="ac__line">{{ address.line }}</p>
    <p class="ac__line">{{ address.district }} / {{ address.city }} {{ address.postalCode }}</p>
    <footer class="ac__actions" @click.stop>
      <button type="button" @click="emit('edit', address)"><AtomsIcon name="edit" :size="16" /> Düzenle</button>
      <button v-if="!address.isDefault && !selectable" type="button" @click="emit('make-default', address)">Varsayılan yap</button>
      <button v-if="!selectable" type="button" class="ac__del" @click="emit('remove', address)"><AtomsIcon name="trash" :size="16" /> Sil</button>
    </footer>
  </article>
</template>

<style scoped>
.ac {
  padding: 18px 20px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  border: 2px solid transparent;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ac--selectable {
  cursor: pointer;
}
.ac--selectable:hover {
  border-color: var(--line-strong);
}
.ac--selected,
.ac--selected:hover {
  border-color: var(--green);
}
.ac__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.ac__head h3 {
  font-size: 16px;
}
.ac__radio {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid var(--line-strong);
}
.ac__radio.is-on {
  border: 6px solid var(--green);
}
.ac__name {
  font-weight: 700;
  font-size: 14px;
}
.ac__line {
  font-size: 14px;
  color: var(--text-sub);
}
.ac__actions {
  display: flex;
  gap: 16px;
  margin-top: 10px;
  font-size: 13px;
  font-weight: 700;
}
.ac__actions button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--text-sub);
}
.ac__actions button:hover {
  color: var(--text);
}
.ac__actions .ac__del:hover {
  color: var(--error);
}
</style>
