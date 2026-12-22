<script setup lang="ts">
// Ana sayfa (SSR): Premium Duo tanıtımı — ilk projedeki ana sayfanın aynısı. Fiyat API'den gelir.
import type { Plan } from '~/types'

usePageSeo({
  title: 'Premium Duo',
  description: 'Aynı çatı altında yaşayan çiftler için iki Premium hesabı. Reklamsız müzik, çevrimdışı dinleme ve ortak çalma listesi.',
})
const api = useApi()
const { data } = await useAsyncData('home-plans', () => api<Plan[]>('/api/plans'))
const duoPrice = computed(() => {
  const duo = data.value?.find((p) => p.slug === 'duo')
  return duo ? formatPlanPrice(duo.price) : ''
})
</script>

<template>
  <OrganismsDuoLanding :price="duoPrice" />
</template>
