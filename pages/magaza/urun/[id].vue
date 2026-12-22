<script setup lang="ts">
// Ürün detayı (SSR) — galeri, varyant seçimi, açıklama, kullanıcı yorumları ve benzer ürünler.
definePageMeta({ layout: 'player' })
const route = useRoute()
const id = String(route.params.id)
const catalog = useCatalogStore()
const site = useRuntimeConfig().public.siteUrl

const { data: product, error } = await useProduct(id)
if (error.value || !product.value) {
  const code = error.value?.statusCode ?? 404
  throw createError({ statusCode: code, statusMessage: code === 404 ? 'Ürün bulunamadı' : error.value?.statusMessage, fatal: true })
}
const { data: similar, pending: similarPending } = useSimilarProducts(id)

usePageSeo({
  title: () => product.value?.title ?? 'Ürün',
  description: () => product.value?.description ?? '',
  image: () => product.value?.images[0],
  type: 'product',
})
// Arama motorları için yapılandırılmış veri (schema.org/Product)
useHead(() => ({
  script: product.value
    ? [{
        type: 'application/ld+json',
        innerHTML: toSafeJson({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.value.title,
          image: product.value.images,
          description: product.value.description,
          brand: { '@type': 'Brand', name: product.value.brandName },
          aggregateRating: { '@type': 'AggregateRating', ratingValue: product.value.rating, reviewCount: product.value.reviewCount },
          offers: {
            '@type': 'Offer', priceCurrency: 'TRY', price: product.value.price, url: `${site}/magaza/urun/${product.value.id}`,
            availability: product.value.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          },
        }),
      }]
    : [],
}))

onMounted(() => catalog.addRecentlyViewed(id))
</script>

<template>
  <article v-if="product" class="pd">
    <MoleculesBreadcrumb
      class="pd__crumbs"
      :items="[
        { label: 'Mağaza', to: '/magaza' },
        { label: product.categoryName, to: `/magaza/kategori/${product.categorySlug}` },
        { label: product.title },
      ]"
    />
    <div class="pd__top">
      <OrganismsProductGallery :images="product.images" :title="product.title" />
      <OrganismsProductBuyBox :product="product" />
    </div>

    <section class="pd__desc">
      <h2>Ürün açıklaması</h2>
      <p>{{ product.description }}</p>
      <ul>
        <li v-for="f in product.features" :key="f"><AtomsIcon name="check" :size="18" />{{ f }}</li>
      </ul>
    </section>

    <OrganismsReviewSection class="pd__reviews" :product-id="product.id" :product-title="product.title" />

    <OrganismsProductShelf class="pd__similar" title="Bunları da beğenebilirsin" :products="similar ?? []" :loading="similarPending" />
  </article>
</template>

<style scoped>
.pd {
  padding: 20px 24px 0;
  background: linear-gradient(var(--bg-highlight), var(--bg-base) 420px);
}
.pd__crumbs {
  margin-bottom: 20px;
}
.pd__top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: start;
}
.pd__desc {
  margin-top: 56px;
  max-width: 820px;
}
.pd__desc h2,
.pd__reviews :deep(h2) {
  font-size: 24px;
  letter-spacing: -0.02em;
}
.pd__desc p {
  margin-top: 12px;
  color: var(--text-sub);
  line-height: 1.7;
}
.pd__desc ul {
  list-style: none;
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 10px;
}
.pd__desc li {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 14px;
}
.pd__reviews {
  margin-top: 56px;
}
.pd__similar {
  margin: 48px -12px 0;
}
@media (max-width: 1023px) {
  .pd__top {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
@media (max-width: 767px) {
  .pd {
    padding: 16px 16px 0;
  }
}
</style>
