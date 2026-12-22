<script setup lang="ts">
// Yorumlarım / değerlendirmelerim.
useHead({ title: 'Yorumlarım' })
const toast = useToast()
const { reviews, loading, error, loadMine, remove } = useReviews()
onMounted(loadMine)

async function onRemove(id: string) {
  try {
    await remove(id)
    toast.info('Yorumun silindi.')
  } catch {
    toast.error('Yorum silinemedi.')
  }
}
</script>

<template>
  <section class="acc-page">
    <h1>Yorumlarım</h1>
    <div v-if="loading" class="sk">
      <AtomsSkeleton v-for="i in 3" :key="i" height="96px" radius="8px" />
    </div>
    <MoleculesErrorState v-else-if="error" :message="error" @retry="loadMine" />
    <MoleculesEmptyState v-else-if="!reviews.length" icon="star" title="Henüz yorum yapmadın" text="Satın aldığın ürünleri değerlendirerek diğer kullanıcılara yardımcı olabilirsin." action-label="Mağazaya git" action-to="/magaza" />
    <div v-else>
      <MoleculesReviewItem v-for="r in reviews" :key="r.id" :review="r" deletable show-product @remove="onRemove(r.id)" />
    </div>
  </section>
</template>

<style scoped>
.acc-page h1 {
  font-size: 32px;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}
.sk {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
