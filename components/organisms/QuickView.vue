<script setup lang="ts">
// Organism: hızlı ürün önizleme modalı (kartlardaki göz simgesi / varyantlı ürünü sepete ekleme).
import type { Product } from '~/types'

const ui = useUiStore()
const api = useApi()
const { addProduct } = useCart()
const product = ref<Product | null>(null)
const loading = ref(false)
const failed = ref(false)
const selection = reactive<Record<string, string>>({})
const quantity = ref(1)
const missing = ref<string[]>([])
const open = computed({ get: () => ui.quickView.open, set: (v: boolean) => (v ? undefined : ui.closeQuickView()) })

async function load(id: string) {
  loading.value = true
  failed.value = false
  product.value = null
  quantity.value = 1
  missing.value = []
  for (const k of Object.keys(selection)) delete selection[k]
  try {
    product.value = await api<Product>(`/api/products/${id}`)
    // Tek seçenekli varyantları otomatik seç
    for (const v of product.value.variants) {
      const available = v.options.filter((o) => o.stock > 0)
      if (available.length === 1 && available[0]) selection[v.id] = available[0].id
    }
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}
watch(() => [ui.quickView.open, ui.quickView.productId] as const, ([isOpen, id]) => {
  if (isOpen && id) void load(id)
})

function add() {
  if (!product.value) return
  missing.value = product.value.variants.filter((v) => !selection[v.id]).map((v) => v.id)
  if (missing.value.length) return
  if (addProduct(product.value, { ...selection }, quantity.value, false)) ui.closeQuickView()
}
</script>

<template>
  <MoleculesModal v-model:open="open" :title="product?.title ?? 'Ürün'" size="lg">
    <div v-if="loading" class="qv__loading"><AtomsSpinner /></div>
    <MoleculesErrorState v-else-if="failed" message="Ürün bilgisi yüklenemedi." @retry="ui.quickView.productId && load(ui.quickView.productId)" />
    <div v-else-if="product" class="qv">
      <AtomsImage :src="product.images[0] ?? ''" :alt="product.title" rounded="md" eager />
      <div class="qv__info">
        <NuxtLink :to="`/magaza/sanatci/${product.brandSlug}`" class="qv__brand">{{ product.brandName }}</NuxtLink>
        <MoleculesRatingSummary :rating="product.rating" :count="product.reviewCount" />
        <MoleculesProductPrice :price="product.price" :old-price="product.oldPrice" size="lg" />
        <MoleculesVariantPicker
          v-for="v in product.variants"
          :key="v.id"
          v-model="selection[v.id]"
          :variant="v"
          :invalid="missing.includes(v.id) && !selection[v.id]"
        />
        <div class="qv__buy">
          <MoleculesQuantitySelector v-model="quantity" :max="10" />
          <AtomsButton :disabled="product.stock <= 0" @click="add">{{ product.stock <= 0 ? 'Tükendi' : 'Sepete ekle' }}</AtomsButton>
        </div>
        <NuxtLink :to="`/magaza/urun/${product.id}`" class="qv__more">Ürün detayına git <AtomsIcon name="chevron-right" :size="16" /></NuxtLink>
      </div>
    </div>
  </MoleculesModal>
</template>

<style scoped>
.qv {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}
.qv__info {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.qv__brand {
  font-weight: 700;
  color: var(--text-sub);
}
.qv__brand:hover {
  color: var(--text);
  text-decoration: underline;
}
.qv__buy {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}
.qv__more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
  font-size: 14px;
}
.qv__more:hover {
  text-decoration: underline;
}
.qv__loading {
  display: grid;
  place-items: center;
  min-height: 240px;
}
@media (max-width: 767px) {
  .qv {
    grid-template-columns: 1fr;
  }
}
</style>
