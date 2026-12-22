<script setup lang="ts">
// Ödeme 1. adım: teslimat/fatura adresi seçimi.
const checkout = useCheckoutStore()
const ui = useUiStore()
const { list, loading, error, load } = useAddresses()
const lastSaved = useState<string | null>('last-saved-address', () => null)
const selectedId = ref<string | null>(checkout.address?.id ?? null)

onMounted(async () => {
  await load()
  if (!selectedId.value) selectedId.value = list.value.find((a) => a.isDefault)?.id ?? list.value[0]?.id ?? null
})
// Modalda yeni adres kaydedilince onu seç
watch(lastSaved, (id) => {
  if (id) selectedId.value = id
})

const selected = computed(() => list.value.find((a) => a.id === selectedId.value) ?? null)
function next() {
  if (!selected.value) return
  checkout.setAddress(selected.value)
  return navigateTo('/odeme/kargo')
}
</script>

<template>
  <section>
    <h1>Teslimat adresi</h1>
    <p class="lead">Siparişin bu adrese gönderilecek ve faturan bu adrese kesilecek.</p>

    <div v-if="loading && !list.length" class="step__loading"><AtomsSpinner /></div>
    <MoleculesErrorState v-else-if="error" :message="error" @retry="load" />
    <template v-else>
      <div v-if="list.length" class="step__list" role="radiogroup" aria-label="Kayıtlı adresler">
        <MoleculesAddressCard
          v-for="a in list"
          :key="a.id"
          :address="a"
          selectable
          :selected="a.id === selectedId"
          role="radio"
          :aria-checked="a.id === selectedId"
          tabindex="0"
          @select="selectedId = a.id"
          @edit="ui.openAddressModal(a)"
          @keydown.enter.space.prevent="selectedId = a.id"
        />
      </div>
      <MoleculesEmptyState v-else icon="pin" title="Kayıtlı adresin yok" text="Devam etmek için bir teslimat adresi ekle." />
      <button type="button" class="step__add" @click="ui.openAddressModal()">
        <AtomsIcon name="plus" :size="20" /> Yeni adres ekle
      </button>
    </template>

    <div class="step__actions">
      <AtomsButton variant="ghost" to="/sepet"><AtomsIcon name="arrow-left" :size="16" /> Sepete dön</AtomsButton>
      <AtomsButton size="lg" :disabled="!selected" @click="next">Kargo seçimine geç</AtomsButton>
    </div>
  </section>
</template>

<style scoped>
.step__loading {
  display: grid;
  place-items: center;
  min-height: 200px;
}
.step__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}
.step__add {
  margin-top: 16px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 18px;
  border: 2px dashed var(--line-strong);
  border-radius: var(--radius);
  font-weight: 700;
}
.step__add:hover {
  border-color: var(--text);
}
.step__actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 32px;
  flex-wrap: wrap;
}
</style>
