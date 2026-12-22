<script setup lang="ts">
// Kampanya / indirim sayfası (SSR).
import type { Campaign } from '~/types'

definePageMeta({ layout: 'player' })
const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const ui = useUiStore()

const { data: campaign, error: campaignError } = await useAsyncData(`campaign:${slug}`, () => api<Campaign>(`/api/campaigns/${encodeURIComponent(slug)}`))
if (campaignError.value) {
  const notFound = campaignError.value.statusCode === 404
  throw createError({ statusCode: notFound ? 404 : campaignError.value.statusCode, statusMessage: notFound ? 'Kampanya bulunamadı' : campaignError.value.statusMessage, fatal: true })
}
const { filters, update, reset, activeCount } = useListingFilters()
const params = computed(() => listingToApi(filters.value, { campaign: slug }))
const { data: list, pending, error, refresh } = await useProductList(`campaign-products:${slug}`, params)

usePageSeo({
  title: () => campaign.value?.title ?? 'Kampanya',
  description: () => `${campaign.value?.subtitle ?? ''}. ${campaign.value?.description ?? ''}`,
  image: () => campaign.value?.banner,
})

// Geri sayım yalnızca tarayıcıda hesaplanır (sunucu/istemci saati farklı olabilir → hidrasyon uyumu)
const now = ref<number | null>(null)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  now.value = Date.now()
  timer = setInterval(() => (now.value = Date.now()), 60_000)
})
onBeforeUnmount(() => clearInterval(timer))
const remaining = computed(() => {
  if (now.value === null || !campaign.value) return ''
  const ms = new Date(campaign.value.endsAt).getTime() - now.value
  if (ms <= 0) return 'Kampanya sona erdi'
  const days = Math.floor(ms / 864e5)
  const hours = Math.floor((ms % 864e5) / 36e5)
  return `${days} gün ${hours} saat kaldı`
})

function goPage(page: number) {
  update({ page })
  document.getElementById('main')?.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div v-if="campaign" class="kp">
    <header class="kp__hero" :style="{ backgroundImage: `url(${campaign.banner})`, backgroundColor: campaign.color }">
      <MoleculesBreadcrumb :items="[{ label: 'Mağaza', to: '/magaza' }, { label: 'Kampanyalar' }, { label: campaign.title }]" />
      <AtomsTag tone="green" class="kp__rate">%{{ Math.round(campaign.discountRate * 100) }} indirim</AtomsTag>
      <h1>{{ campaign.title }}</h1>
      <p class="kp__sub">{{ campaign.subtitle }}</p>
      <p class="kp__desc">{{ campaign.description }}</p>
      <p class="kp__time">
        <AtomsIcon name="clock" :size="18" />
        <span>{{ formatDate(campaign.endsAt) }} tarihine kadar</span>
        <strong v-if="remaining">· {{ remaining }}</strong>
      </p>
    </header>

    <div class="kp__toolbar">
      <p class="kp__count">{{ list ? `${list.total} indirimli ürün` : '' }}</p>
      <div class="kp__tools">
        <AtomsButton variant="dark" size="sm" @click="ui.openDrawer('filterPanel')">
          <AtomsIcon name="filter" :size="16" /> Filtrele<span v-if="activeCount"> ({{ activeCount }})</span>
        </AtomsButton>
        <MoleculesSortSelect :model-value="filters.sort" @update:model-value="update({ sort: $event })" />
      </div>
    </div>

    <div class="kp__results">
      <MoleculesErrorState v-if="error" @retry="refresh()" />
      <template v-else>
        <OrganismsProductGrid :products="list?.items ?? []" :loading="pending && !list" />
        <MoleculesEmptyState v-if="list && !list.items.length && !pending" icon="gift" title="Ürün bulunamadı" text="Seçtiğin filtrelerle eşleşen indirimli ürün yok.">
          <AtomsButton variant="white" @click="reset">Filtreleri temizle</AtomsButton>
        </MoleculesEmptyState>
        <MoleculesPagination v-if="list" :page="list.page" :total-pages="list.totalPages" @change="goPage" />
      </template>
    </div>
    <OrganismsFilterPanel :facets="list?.facets ?? null" :filters="filters" :total="list?.total ?? 0" @update="update" @reset="reset" />
  </div>
</template>

<style scoped>
.kp__hero {
  padding: 28px 24px 32px;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}
.kp__rate {
  margin-top: 16px;
}
.kp__hero h1 {
  font-size: clamp(40px, 6vw, 80px);
  letter-spacing: -0.04em;
  line-height: 1;
}
.kp__sub {
  font-size: 20px;
  font-weight: 700;
}
.kp__desc {
  max-width: 560px;
  color: rgba(255, 255, 255, 0.85);
}
.kp__time {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  flex-wrap: wrap;
}
.kp__toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 20px 24px 8px;
}
.kp__count {
  color: var(--text-sub);
  font-size: 14px;
}
.kp__tools {
  display: flex;
  gap: 12px;
  align-items: center;
}
.kp__results {
  padding: 0 12px;
}
</style>
