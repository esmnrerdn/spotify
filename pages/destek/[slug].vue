<script setup lang="ts">
// Yardım makalesi (SSR, dinamik rota).
import type { HelpArticleDetail } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const { data, error } = await useAsyncData(`help:${slug}`, () => api<HelpArticleDetail>(`/api/help/${encodeURIComponent(slug)}`))
if (error.value || !data.value) {
  const code = error.value?.statusCode ?? 404
  throw createError({ statusCode: code, statusMessage: code === 404 ? 'Makale bulunamadı' : error.value?.statusMessage, fatal: true })
}
usePageSeo({ title: () => data.value?.article.title ?? 'Destek', description: () => data.value?.article.summary ?? '', type: 'article' })
const helpful = ref<boolean | null>(null)
</script>

<template>
  <div v-if="data" class="art">
    <div class="art__col">
    <nav class="art__crumbs" aria-label="Sayfa yolu">
      <NuxtLink to="/destek">Ana sayfa</NuxtLink>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      <NuxtLink to="/destek">{{ data.category.name }}</NuxtLink>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
    </nav>
    <div class="art__grid">
      <article class="prose">
        <h1>{{ data.article.title }}</h1>
        <p class="art__summary">{{ data.article.summary }}</p>
        <template v-for="(b, i) in data.article.blocks" :key="i">
          <h2 v-if="b.type === 'h2'">{{ b.text }}</h2>
          <p v-else-if="b.type === 'p'">{{ b.text }}</p>
          <ul v-else-if="b.type === 'ul'"><li v-for="it in b.items" :key="it">{{ it }}</li></ul>
          <ol v-else-if="b.type === 'ol'"><li v-for="it in b.items" :key="it">{{ it }}</li></ol>
          <p v-else-if="b.type === 'tip'" class="art__tip"><AtomsIcon name="info" :size="20" /> {{ b.text }}</p>
        </template>
        <div class="art__feedback">
          <template v-if="helpful === null">
            <span>Bu makale yardımcı oldu mu?</span>
            <AtomsButton size="sm" variant="outline" @click="helpful = true">Evet</AtomsButton>
            <AtomsButton size="sm" variant="outline" @click="helpful = false">Hayır</AtomsButton>
          </template>
          <span v-else-if="helpful">Geri bildirimin için teşekkürler!</span>
          <span v-else>Üzgünüz. <NuxtLink to="/iletisim" class="u">Bize yaz</NuxtLink>, yardımcı olalım.</span>
        </div>
      </article>
      <aside v-if="data.related.length" class="art__related">
        <h2>İlgili makaleler</h2>
        <NuxtLink v-for="r in data.related" :key="r.slug" :to="`/destek/${r.slug}`">
          <span>{{ r.title }}</span>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </NuxtLink>
      </aside>
    </div>
    </div>
  </div>
</template>

<style scoped>
.art {
  background: #121212;
  padding: clamp(24px, 3vw, 40px) 16px 96px;
}
.art__col {
  width: min(760px, 100%);
  margin: 0 auto;
}
.art__crumbs {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #b3b3b3;
  margin-bottom: 24px;
}
.art__crumbs a:hover {
  color: #fff;
  text-decoration: underline;
}
.art__crumbs svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: #b3b3b3;
  stroke-width: 2;
}
.art__grid {
  display: grid;
  gap: 32px;
}
.art__grid > article {
  background: #1f1f1f;
  border-radius: 8px;
  padding: clamp(20px, 3vw, 40px);
}
.art h1 {
  font-size: clamp(28px, 3.4vw, 44px);
  letter-spacing: -0.03em;
  line-height: 1.1;
  font-weight: 800;
}
.art__summary {
  font-size: 17px;
  margin: 12px 0 8px;
  color: #e0e0e0;
}
.art__tip {
  display: flex;
  gap: 10px;
  padding: 14px 16px;
  margin: 16px 0;
  border-radius: 8px;
  background: rgba(30, 215, 96, 0.1);
  color: var(--text) !important;
}
.art__feedback {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid #3a3a3a;
  color: var(--text-sub);
}
.u {
  text-decoration: underline;
  color: var(--text);
}
.art__related h2 {
  font-size: clamp(20px, 1.8vw, 26px);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}
.art__related a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #3a3a3a;
  color: #fff;
}
.art__related a:hover span {
  text-decoration: underline;
}
</style>
