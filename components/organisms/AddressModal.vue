<script setup lang="ts">
// Organism: adres ekle/düzenle penceresi (form doğrulamalı). Kaydedince adres listesi yenilenir.
const ui = useUiStore()
const toast = useToast()
const { save } = useAddresses()
const lastSaved = useState<string | null>('last-saved-address', () => null)
const saving = ref(false)
const open = computed({ get: () => ui.addressModal.open, set: (v: boolean) => (v ? ui.openAddressModal(ui.addressModal.editing) : ui.closeAddressModal()) })
const cities = TR_CITIES.map((c) => ({ value: c, label: c }))

const { values, errors, validate, touch, reset } = useFormValidation(
  { title: '', fullName: '', phone: '', city: '', district: '', line: '', postalCode: '', isDefault: false },
  {
    title: [rules.required('Adrese bir başlık ver (ör. Ev, İş)'), rules.maxLength(30)],
    fullName: [rules.required('Ad soyad zorunludur'), rules.minLength(3)],
    phone: [rules.required('Telefon zorunludur'), rules.phoneTR()],
    city: [rules.required('İl seç')],
    district: [rules.required('İlçe zorunludur')],
    line: [rules.required('Açık adres zorunludur'), rules.minLength(10, 'Adresi biraz daha ayrıntılı yaz')],
    postalCode: [rules.postalCode()],
  },
)

watch(
  () => ui.addressModal.open,
  (isOpen) => {
    if (!isOpen) return
    const a = ui.addressModal.editing
    reset(a ? { title: a.title, fullName: a.fullName, phone: a.phone, city: a.city, district: a.district, line: a.line, postalCode: a.postalCode, isDefault: a.isDefault } : {})
  },
)

async function submit() {
  if (!validate()) return
  saving.value = true
  try {
    const saved = await save({ ...values, id: ui.addressModal.editing?.id })
    lastSaved.value = saved.id
    toast.success(ui.addressModal.editing ? 'Adresin güncellendi.' : 'Adresin kaydedildi.')
    ui.closeAddressModal()
  } catch {
    toast.error('Adres kaydedilemedi. Lütfen tekrar dene.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <MoleculesModal v-model:open="open" :title="ui.addressModal.editing ? 'Adresi düzenle' : 'Yeni adres ekle'">
    <form class="af" novalidate @submit.prevent="submit">
      <MoleculesFormField id="adr-title" label="Adres başlığı" :error="errors.title" required>
        <template #default="{ invalid }"><AtomsInput id="adr-title" v-model="values.title" placeholder="Ev, İş…" :invalid="invalid" @blur="touch('title')" /></template>
      </MoleculesFormField>
      <MoleculesFormField id="adr-name" label="Ad soyad" :error="errors.fullName" required>
        <template #default="{ invalid }"><AtomsInput id="adr-name" v-model="values.fullName" autocomplete="name" :invalid="invalid" @blur="touch('fullName')" /></template>
      </MoleculesFormField>
      <MoleculesFormField id="adr-phone" label="Cep telefonu" :error="errors.phone" required>
        <template #default="{ invalid }"><AtomsInput id="adr-phone" v-model="values.phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="05XX XXX XX XX" :invalid="invalid" @blur="touch('phone')" /></template>
      </MoleculesFormField>
      <div class="af__row">
        <MoleculesFormField id="adr-city" label="İl" :error="errors.city" required>
          <template #default="{ invalid }"><AtomsSelect id="adr-city" v-model="values.city" :options="cities" placeholder="İl seç" :invalid="invalid" /></template>
        </MoleculesFormField>
        <MoleculesFormField id="adr-district" label="İlçe" :error="errors.district" required>
          <template #default="{ invalid }"><AtomsInput id="adr-district" v-model="values.district" :invalid="invalid" @blur="touch('district')" /></template>
        </MoleculesFormField>
      </div>
      <MoleculesFormField id="adr-line" label="Açık adres" :error="errors.line" required>
        <template #default="{ invalid }"><AtomsTextarea id="adr-line" v-model="values.line" :rows="3" placeholder="Mahalle, sokak, bina ve daire no" :invalid="invalid" @blur="touch('line')" /></template>
      </MoleculesFormField>
      <MoleculesFormField id="adr-zip" label="Posta kodu" :error="errors.postalCode" hint="İsteğe bağlı">
        <template #default="{ invalid }"><AtomsInput id="adr-zip" v-model="values.postalCode" inputmode="numeric" :maxlength="5" :invalid="invalid" @blur="touch('postalCode')" /></template>
      </MoleculesFormField>
      <AtomsCheckbox v-model="values.isDefault">Varsayılan adresim olsun</AtomsCheckbox>
      <div class="af__actions">
        <AtomsButton variant="ghost" @click="open = false">Vazgeç</AtomsButton>
        <AtomsButton type="submit" :loading="saving">Kaydet</AtomsButton>
      </div>
    </form>
  </MoleculesModal>
</template>

<style scoped>
.af {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.af__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.af__actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}
@media (max-width: 479px) {
  .af__row {
    grid-template-columns: 1fr;
  }
}
</style>
