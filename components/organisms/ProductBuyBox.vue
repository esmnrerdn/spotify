<script setup lang="ts">
// Organism: ürün detayındaki satın alma kutusu (varyant, adet, sepete ekle, favori, teslimat bilgisi).
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()
const { addProduct } = useCart()
const { isFavorite, toggle } = useFavorites()
const selection = reactive<Record<string, string>>({})
const quantity = ref(1)
const showMissing = ref(false)

const extra = computed(() =>
  props.product.variants.reduce((sum, v) => sum + (v.options.find((o) => o.id === selection[v.id])?.priceDiff ?? 0), 0),
)
const unitPrice = computed(() => roundMoney(props.product.price + extra.value))
const oldPrice = computed(() => (props.product.oldPrice ? roundMoney(props.product.oldPrice + extra.value) : null))
const soldOut = computed(() => props.product.stock <= 0)
const fav = computed(() => isFavorite(props.product.id))
const lowStock = computed(() => !props.product.isDigital && props.product.stock > 0 && props.product.stock <= 5)

function add() {
  showMissing.value = true
  if (props.product.variants.some((v) => !selection[v.id])) return
  addProduct(props.product, { ...selection }, quantity.value)
}
</script>

<template>
  <div class="bb">
    <NuxtLink :to="`/magaza/sanatci/${product.brandSlug}`" class="bb__brand">
      <AtomsIcon name="verified" :size="18" class="bb__verified" />{{ product.brandName }}
    </NuxtLink>
    <h1 class="bb__title">{{ product.title }}</h1>
    <MoleculesRatingSummary :rating="product.rating" :count="product.reviewCount" />
    <div class="bb__tags">
      <AtomsTag v-if="product.tags.includes('on-siparis')" tone="blue">Ön sipariş</AtomsTag>
      <AtomsTag v-if="product.tags.includes('sinirli')" tone="yellow">Sınırlı üretim</AtomsTag>
      <AtomsTag v-if="product.tags.includes('imzali')" tone="outline">İmzalı</AtomsTag>
      <AtomsTag v-if="product.tags.includes('cok-satan')" tone="neutral">Çok satan</AtomsTag>
      <AtomsTag v-if="product.isDigital" tone="outline">Dijital teslimat</AtomsTag>
    </div>
    <MoleculesProductPrice :price="unitPrice" :old-price="oldPrice" size="xl" show-note />

    <MoleculesVariantPicker
      v-for="v in product.variants"
      :key="v.id"
      v-model="selection[v.id]"
      :variant="v"
      :invalid="showMissing && !selection[v.id]"
    />

    <p v-if="soldOut" class="bb__stock bb__stock--out"><AtomsIcon name="alert" :size="16" /> Bu ürün şu anda stokta yok.</p>
    <p v-else-if="lowStock" class="bb__stock"><AtomsIcon name="clock" :size="16" /> Acele et, son {{ product.stock }} ürün!</p>

    <div class="bb__buy">
      <MoleculesQuantitySelector v-model="quantity" :max="Math.min(10, Math.max(1, product.stock))" />
      <AtomsButton size="lg" :disabled="soldOut" class="bb__add" @click="add">
        <AtomsIcon name="cart" :size="20" />{{ soldOut ? 'Tükendi' : product.tags.includes('on-siparis') ? 'Ön sipariş ver' : 'Sepete ekle' }}
      </AtomsButton>
      <button type="button" class="bb__fav" :class="{ 'is-active': fav }" :aria-pressed="fav" :aria-label="fav ? 'Favorilerden çıkar' : 'Favorilere ekle'" @click="toggle(product)">
        <AtomsIcon :name="fav ? 'heart-fill' : 'heart'" :size="26" />
      </button>
    </div>

    <ul class="bb__info">
      <li v-if="product.isDigital"><AtomsIcon name="mail" :size="20" /> Ödemeden hemen sonra e-posta ile teslim edilir.</li>
      <template v-else>
        <li><AtomsIcon name="truck" :size="20" /> {{ formatPrice(FREE_SHIPPING_LIMIT) }} üzeri siparişlerde kargo ücretsiz · 2–4 iş gününde kapında</li>
        <li><AtomsIcon name="return" :size="20" /> 14 gün içinde kolay iade</li>
      </template>
      <li><AtomsIcon name="lock" :size="20" /> Güvenli ödeme (simülasyon)</li>
    </ul>
  </div>
</template>

<style scoped>
.bb {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.bb__brand {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 14px;
}
.bb__brand:hover {
  text-decoration: underline;
}
.bb__verified {
  color: #4cb3ff;
}
.bb__title {
  font-size: clamp(28px, 3.4vw, 44px);
  line-height: 1.08;
  letter-spacing: -0.03em;
}
.bb__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.bb__tags:empty {
  display: none;
}
.bb__stock {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--warning);
}
.bb__stock--out {
  color: var(--error);
}
.bb__buy {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.bb__add {
  flex: 1;
  min-width: 200px;
}
.bb__fav {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: var(--text-sub);
  border: 1px solid var(--line-strong);
  transition: color 0.15s, transform 0.15s;
}
.bb__fav:hover {
  color: var(--text);
  transform: scale(1.05);
}
.bb__fav.is-active {
  color: var(--green);
  border-color: var(--green);
}
.bb__info {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  font-size: 14px;
  color: var(--text-sub);
}
.bb__info li {
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>
