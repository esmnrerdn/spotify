<script setup lang="ts">
// Adreslerim — ekle / düzenle / sil / varsayılan yap.
import type { Address } from '~/types'

useHead({ title: 'Adreslerim' })
const ui = useUiStore()
const toast = useToast()
const { list, loading, error, load, remove, makeDefault } = useAddresses()
const toDelete = ref<Address | null>(null)
const confirmOpen = computed({ get: () => toDelete.value !== null, set: (v: boolean) => (v ? undefined : (toDelete.value = null)) })
onMounted(load)

async function confirmDelete() {
  if (!toDelete.value) return
  try {
    await remove(toDelete.value.id)
    toast.info('Adres silindi.')
  } catch {
    toast.error('Adres silinemedi.')
  } finally {
    toDelete.value = null
  }
}
async function setDefault(a: Address) {
  try {
    await makeDefault(a)
    toast.success(`“${a.title}” varsayılan adresin oldu.`)
  } catch {
    toast.error('Güncellenemedi.')
  }
}
</script>

<template>
  <section class="acc-page">
    <header class="head">
      <h1>Adreslerim</h1>
      <AtomsButton variant="white" size="sm" @click="ui.openAddressModal()"><AtomsIcon name="plus" :size="16" /> Yeni adres</AtomsButton>
    </header>
    <div v-if="loading && !list.length" class="grid">
      <AtomsSkeleton v-for="i in 2" :key="i" height="160px" radius="8px" />
    </div>
    <MoleculesErrorState v-else-if="error" :message="error" @retry="load" />
    <MoleculesEmptyState v-else-if="!list.length" icon="pin" title="Kayıtlı adresin yok" text="Siparişlerini daha hızlı tamamlamak için bir adres ekle.">
      <AtomsButton variant="white" @click="ui.openAddressModal()">Adres ekle</AtomsButton>
    </MoleculesEmptyState>
    <div v-else class="grid">
      <MoleculesAddressCard v-for="a in list" :key="a.id" :address="a" @edit="ui.openAddressModal($event)" @remove="toDelete = $event" @make-default="setDefault" />
    </div>

    <MoleculesModal v-model:open="confirmOpen" title="Adres silinsin mi?" size="sm">
      <p class="confirm">“{{ toDelete?.title }}” adresi kalıcı olarak silinecek.</p>
      <template #footer>
        <AtomsButton variant="ghost" @click="toDelete = null">Vazgeç</AtomsButton>
        <AtomsButton variant="danger" @click="confirmDelete">Sil</AtomsButton>
      </template>
    </MoleculesModal>
  </section>
</template>

<style scoped>
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}
.head h1 {
  font-size: 32px;
  letter-spacing: -0.02em;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}
.confirm {
  color: var(--text-sub);
}
</style>
