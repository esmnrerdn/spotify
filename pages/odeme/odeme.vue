<script setup lang="ts">
// Ödeme 3. adım: kart bilgileri (SİMÜLASYON — gerçek tahsilat yapılmaz, kart numarası saklanmaz).
const checkout = useCheckoutStore()
const toast = useToast()
const processing = ref(false)

const { values, errors, validate, touch } = useFormValidation(
  { cardHolder: '', cardNumber: '', expiry: '', cvv: '', installments: '1', agreement: false },
  {
    cardHolder: [rules.required('Kart üzerindeki ismi yaz'), rules.minLength(5, 'Ad ve soyadı eksiksiz yaz')],
    cardNumber: [rules.required('Kart numarasını yaz'), rules.cardNumber()],
    expiry: [rules.required('Son kullanma tarihini yaz'), rules.cardExpiry()],
    cvv: [rules.required('Güvenlik kodunu yaz'), rules.cvv()],
    agreement: [rules.required('Devam etmek için sözleşmeyi onaylamalısın')],
  },
)
// Yazarken biçimlendir: "4242424242424242" → "4242 4242 4242 4242", "1228" → "12/28"
watch(() => values.cardNumber, (v) => (values.cardNumber = formatCardNumber(v)))
watch(() => values.expiry, (v) => (values.expiry = formatExpiry(v)))
watch(() => values.cvv, (v) => (values.cvv = v.replace(/\D/g, '').slice(0, 3)))

const brand = computed(() => detectCardBrand(values.cardNumber))
const installmentOptions = computed(() => {
  const opts = [{ value: '1', label: `Tek çekim — ${formatPrice(checkout.total)}` }]
  if (checkout.total >= 500) {
    for (const n of [3, 6]) opts.push({ value: String(n), label: `${n} taksit — ${n} × ${formatPrice(roundMoney(checkout.total / n))}` })
  }
  return opts
})

async function pay() {
  if (!validate()) return
  processing.value = true
  try {
    await new Promise((r) => setTimeout(r, 1200)) // banka onayı simülasyonu
    const order = await checkout.placeOrder({
      method: 'kart',
      cardHolder: values.cardHolder.trim(),
      last4: values.cardNumber.replace(/\D/g, '').slice(-4),
      brand: brand.value,
      installments: Number(values.installments),
    })
    await navigateTo(`/siparis-onay/${order.id}`, { replace: true })
  } catch (err) {
    toast.error(err instanceof Error ? err.message : 'Ödeme tamamlanamadı.')
  } finally {
    processing.value = false
  }
}
</script>

<template>
  <section>
    <h1>Ödeme</h1>
    <p class="lead">Bu bir ders projesidir; ödeme simüle edilir. Test için <code>4242 4242 4242 4242</code> numarasını ve ileri bir tarih kullanabilirsin.</p>
    <form class="card-form" novalidate @submit.prevent="pay">
      <div class="card-form__brands" aria-hidden="true">
        <span :class="{ on: brand === 'Visa' }">VISA</span>
        <span :class="{ on: brand === 'Mastercard' }">Mastercard</span>
        <span :class="{ on: brand === 'Troy' }">TROY</span>
      </div>
      <MoleculesFormField id="cc-name" label="Kart üzerindeki isim" :error="errors.cardHolder" required>
        <template #default="{ invalid }"><AtomsInput id="cc-name" v-model="values.cardHolder" autocomplete="cc-name" :invalid="invalid" @blur="touch('cardHolder')" /></template>
      </MoleculesFormField>
      <MoleculesFormField id="cc-number" label="Kart numarası" :error="errors.cardNumber" required>
        <template #default="{ invalid }"><AtomsInput id="cc-number" v-model="values.cardNumber" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" :maxlength="19" :invalid="invalid" @blur="touch('cardNumber')" /></template>
      </MoleculesFormField>
      <div class="card-form__row">
        <MoleculesFormField id="cc-exp" label="Son kullanma (AA/YY)" :error="errors.expiry" required>
          <template #default="{ invalid }"><AtomsInput id="cc-exp" v-model="values.expiry" inputmode="numeric" autocomplete="cc-exp" placeholder="AA/YY" :maxlength="5" :invalid="invalid" @blur="touch('expiry')" /></template>
        </MoleculesFormField>
        <MoleculesFormField id="cc-cvv" label="Güvenlik kodu (CVV)" :error="errors.cvv" required>
          <template #default="{ invalid }"><AtomsInput id="cc-cvv" v-model="values.cvv" type="password" inputmode="numeric" autocomplete="cc-csc" placeholder="•••" :maxlength="3" :invalid="invalid" @blur="touch('cvv')" /></template>
        </MoleculesFormField>
      </div>
      <MoleculesFormField id="cc-inst" label="Taksit seçeneği">
        <AtomsSelect id="cc-inst" v-model="values.installments" :options="installmentOptions" />
      </MoleculesFormField>
      <div>
        <AtomsCheckbox v-model="values.agreement" :invalid="Boolean(errors.agreement)">
          <NuxtLink to="/kullanim-kosullari" target="_blank" class="u">Mesafeli satış sözleşmesini</NuxtLink> ve
          <NuxtLink to="/iade-kosullari" target="_blank" class="u">ön bilgilendirme formunu</NuxtLink> okudum, onaylıyorum.
        </AtomsCheckbox>
        <p v-if="errors.agreement" class="card-form__err" role="alert">{{ errors.agreement }}</p>
      </div>
      <div class="step__actions">
        <AtomsButton variant="ghost" to="/odeme/kargo"><AtomsIcon name="arrow-left" :size="16" /> Kargoya dön</AtomsButton>
        <AtomsButton type="submit" size="lg" :loading="processing">
          <AtomsIcon name="lock" :size="18" /> {{ formatPrice(checkout.total) }} öde
        </AtomsButton>
      </div>
    </form>
  </section>
</template>

<style scoped>
.lead code {
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--bg-elevated);
  font-size: 14px;
}
.card-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 560px;
}
.card-form__brands {
  display: flex;
  gap: 8px;
}
.card-form__brands span {
  padding: 6px 10px;
  border-radius: 4px;
  border: 1px solid var(--line);
  font-size: 12px;
  font-weight: 800;
  color: var(--text-muted);
}
.card-form__brands span.on {
  border-color: var(--text);
  color: var(--text);
}
.card-form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.card-form__err {
  margin-top: 6px;
  font-size: 13px;
  color: var(--error);
}
.u {
  text-decoration: underline;
}
.step__actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
  flex-wrap: wrap;
}
</style>
