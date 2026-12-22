<script setup lang="ts">
// Molecule: ürün kartı (Spotify kart stili). Favori/sepet/önizleme istekleri emit edilir;
// store'a doğrudan erişmez (bu işi üstteki organism yapar).
import type { Product } from '~/types'

const props = withDefaults(defineProps<{ product: Product; favorite?: boolean; eager?: boolean }>(), { favorite: false, eager: false })
const emit = defineEmits<{ 'toggle-favorite': [product: Product]; 'add-to-cart': [product: Product]; 'quick-view': [product: Product] }>()
const soldOut = computed(() => props.product.stock <= 0)
const badge = computed(() => {
  const t = props.product.tags
  if (soldOut.value) return { tone: 'neutral' as const, text: 'Tükendi' }
  if (t.includes('on-siparis')) return { tone: 'blue' as const, text: 'Ön sipariş' }
  if (t.includes('indirim')) return { tone: 'green' as const, text: 'İndirim' }
  if (t.includes('yeni')) return { tone: 'yellow' as const, text: 'Yeni' }
  return null
})
</script>

<template>
  <article class="card" :class="{ 'card--soldout': soldOut }">
    <div class="card__media">
      <NuxtLink :to="`/magaza/urun/${product.id}`" class="card__link" :aria-label="product.title">
        <AtomsImage :src="product.images[0] ?? ''" :alt="product.title" :eager="eager" shadow rounded="sm" />
      </NuxtLink>
      <AtomsTag v-if="badge" :tone="badge.tone" class="card__badge">{{ badge.text }}</AtomsTag>
      <button
        type="button"
        class="card__fav"
        :class="{ 'is-active': favorite }"
        :aria-pressed="favorite"
        :aria-label="favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        @click="emit('toggle-favorite', product)"
      >
        <AtomsIcon :name="favorite ? 'heart-fill' : 'heart'" :size="20" />
      </button>
      <div class="card__actions">
        <button type="button" class="card__quick" aria-label="Hızlı önizleme" title="Hızlı önizleme" @click="emit('quick-view', product)">
          <AtomsIcon name="eye" :size="20" />
        </button>
        <button
          type="button"
          class="card__cart"
          :disabled="soldOut"
          :aria-label="soldOut ? 'Tükendi' : 'Sepete ekle'"
          :title="soldOut ? 'Tükendi' : 'Sepete ekle'"
          @click="emit('add-to-cart', product)"
        >
          <AtomsIcon name="cart" :size="22" />
        </button>
      </div>
    </div>
    <NuxtLink :to="`/magaza/urun/${product.id}`" class="card__title">{{ product.title }}</NuxtLink>
    <p class="card__sub">{{ product.brandName }}</p>
    <AtomsPrice :amount="product.price" :old="product.oldPrice" size="sm" class="card__price" />
  </article>
</template>

<style scoped>
.card {
  position: relative;
  padding: 12px;
  border-radius: var(--radius-sm);
  transition: background-color 0.2s ease;
  min-width: 0;
}
.card:hover,
.card:focus-within {
  background: var(--bg-elevated);
}
.card__media {
  position: relative;
  margin-bottom: 8px;
}
.card__link {
  display: block;
}
.card__badge {
  position: absolute;
  left: 8px;
  top: 8px;
}
.card__fav {
  position: absolute;
  right: 8px;
  top: 8px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  opacity: 0;
  transition: opacity 0.2s, transform 0.15s;
}
.card__fav.is-active {
  opacity: 1;
  color: var(--green);
}
.card__actions {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: flex;
  gap: 8px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.25s, transform 0.25s;
}
.card:hover .card__fav,
.card:focus-within .card__fav,
.card:hover .card__actions,
.card:focus-within .card__actions {
  opacity: 1;
  transform: none;
}
.card__quick,
.card__cart {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  box-shadow: 0 8px 8px rgba(0, 0, 0, 0.3);
  transition: transform 0.15s, background-color 0.15s;
}
.card__quick {
  width: 40px;
  height: 40px;
  align-self: center;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
}
.card__cart {
  background: var(--green);
  color: #000;
}
.card__cart:hover:not(:disabled),
.card__quick:hover,
.card__fav:hover {
  transform: scale(1.06);
}
.card__cart:disabled {
  background: var(--bg-highlight);
  color: var(--text-muted);
  cursor: not-allowed;
}
.card__title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-weight: 400;
  line-height: 1.4;
}
.card__title:hover {
  text-decoration: underline;
}
.card__sub {
  font-size: 14px;
  color: var(--text-sub);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.card__price {
  margin-top: 4px;
}
.card--soldout .card__link {
  opacity: 0.55;
}
/* Dokunmatik ekranlarda butonlar hep görünür */
@media (hover: none) {
  .card__fav,
  .card__actions {
    opacity: 1;
    transform: none;
  }
  .card__quick {
    display: none;
  }
  .card__cart {
    width: 40px;
    height: 40px;
  }
}
</style>
