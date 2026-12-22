<script setup lang="ts">
// Molecule: tek bir ürün yorumu.
import type { Review } from '~/types'

withDefaults(defineProps<{ review: Review; deletable?: boolean; showProduct?: boolean }>(), { deletable: false, showProduct: false })
const emit = defineEmits<{ remove: [review: Review] }>()
</script>

<template>
  <article class="rv">
    <header class="rv__head">
      <AtomsAvatar :name="review.userName" :size="36" />
      <div class="rv__who">
        <strong>{{ review.userName }}</strong>
        <time :datetime="review.createdAt">{{ formatDate(review.createdAt) }}</time>
      </div>
      <AtomsRating :model-value="review.rating" :size="14" />
    </header>
    <NuxtLink v-if="showProduct" :to="`/magaza/urun/${review.productId}`" class="rv__product">{{ review.productTitle }}</NuxtLink>
    <h4 class="rv__title">{{ review.title }}</h4>
    <p class="rv__body">{{ review.body }}</p>
    <button v-if="deletable" type="button" class="rv__del" @click="emit('remove', review)">
      <AtomsIcon name="trash" :size="16" /> Yorumu sil
    </button>
  </article>
</template>

<style scoped>
.rv {
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
}
.rv__head {
  display: flex;
  align-items: center;
  gap: 12px;
}
.rv__who {
  flex: 1;
  display: flex;
  flex-direction: column;
  font-size: 14px;
}
.rv__who time {
  color: var(--text-sub);
  font-size: 12px;
}
.rv__product {
  display: inline-block;
  margin-top: 10px;
  font-size: 13px;
  color: var(--text-sub);
  text-decoration: underline;
}
.rv__title {
  margin-top: 10px;
  font-size: 15px;
}
.rv__body {
  margin-top: 4px;
  color: var(--text-sub);
  font-size: 14px;
  line-height: 1.6;
}
.rv__del {
  margin-top: 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-sub);
}
.rv__del:hover {
  color: var(--error);
}
</style>
