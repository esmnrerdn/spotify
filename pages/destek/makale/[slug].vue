<script setup lang="ts">
// Destek makalesi (SSR, dinamik rota): ilk projedeki yardım makaleleri, Express /api/support'tan gelir.
import type { SupportArticle, SupportIndex } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const { data, error } = await useAsyncData(`support:${slug}`, () => api<SupportArticle>(`/api/support/${encodeURIComponent(slug)}`))
const { data: tree } = await useAsyncData('support-index', () => api<SupportIndex>('/api/support'))
if (error.value || !data.value) {
  const code = error.value?.statusCode ?? 404
  throw createError({ statusCode: code, statusMessage: code === 404 ? 'Makale bulunamadı' : error.value?.statusMessage, fatal: true })
}
usePageSeo({ title: () => data.value?.title ?? 'Destek', description: () => `${data.value?.title ?? 'Destek'} — yardım makalesi`, type: 'article' })

const feedback = ref<'yes' | 'no' | ''>('')
</script>

<template>
  <div v-if="data" class="support">
    <div class="page">
      <main class="maincol">
        <nav class="crumbs" aria-label="Sayfa yolu">
          <NuxtLink to="/destek">Ana sayfa</NuxtLink>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          <NuxtLink to="/destek">{{ data.category.title }}</NuxtLink>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </nav>

        <MoleculesSupportAskBox :entries="tree?.index ?? []" placeholder="Nasıl yardımcı olabilirim?" />

        <div class="banner">
          <p>2026 Özeti geldi! En çok dinlediğin şarkıları, sanatçıları ve daha fazlasını keşfet.</p>
          <NuxtLink to="/web-player" class="banner-btn">Hadi başlayalım</NuxtLink>
        </div>

        <NuxtLink to="/hesabim" class="card acc">
          <span class="acc-ico" aria-hidden="true">
            <svg viewBox="0 0 40 40"><path d="M4 8h14l3 3h15v25H4z" fill="#1ED760" /><path d="M2 12h34l-2 24H4z" fill="#169c47" /><circle cx="19" cy="21" r="4" fill="none" stroke="#000" stroke-width="2" /><path d="M12 31c1-4 4-6 7-6s6 2 7 6" fill="none" stroke="#000" stroke-width="2" /></svg>
          </span>
          <span class="acc-text"><b>Hesabını yönet</b><small>Profilin, ödeme bilgileri ve diğer ayrıntılar.</small></span>
          <svg class="acc-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </NuxtLink>

        <article class="card article">
          <h1>{{ data.title }}</h1>
          <MoleculesSupportArticleBody v-if="data.blocks" :blocks="data.blocks" />
          <p v-else class="intro">Bu makalenin içeriği yakında eklenecek. Bu sırada sağdaki kategorilerden diğer konulara göz atabilir ya da yukarıdaki kutuya sorunu yazabilirsin.</p>
        </article>

        <section v-if="data.related.length" class="card related">
          <h3>İlgili makaleler</h3>
          <NuxtLink v-for="r in data.related" :key="r.slug" :to="`/destek/makale/${r.slug}`">{{ r.title }}</NuxtLink>
        </section>

        <section class="card feedback">
          <template v-if="!feedback">
            <b>Bu makale yararlı oldu mu?</b>
            <div class="fb-btns">
              <button type="button" @click="feedback = 'yes'">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v11H3V10zM7 10l4-8c1.7 0 3 1.3 3 3v4h5.5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.1 21H7" /></svg>
                Evet
              </button>
              <button type="button" @click="feedback = 'no'">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 14V3h4v11zM17 14l-4 8c-1.7 0-3-1.3-3-3v-4H4.5a2 2 0 0 1-2-2.3l1.4-8A2 2 0 0 1 5.9 3H17" /></svg>
                Hayır
              </button>
            </div>
          </template>
          <b v-else role="status">Geri bildirimin için teşekkürler!</b>
        </section>
      </main>

      <aside v-if="tree" class="side">
        <OrganismsSupportHelpTree :key="slug" :categories="tree.categories" sidebar :open-id="data.category.id" :open-group-title="data.group" :current="data.title" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.support { overflow-x: clip; background: #121212; color: #fff; font-family: 'Figtree', 'Helvetica Neue', Arial, sans-serif; }
.page { width: min(960px, calc(100% - 32px)); margin: 0 auto; padding: 30px 0 32px;
  display: grid; grid-template-columns: minmax(0, 575fr) minmax(0, 305fr); column-gap: clamp(24px, 5.4vw, 80px); align-items: start; }
.side { position: sticky; top: 92px; margin-top: 247px; }
.crumbs { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; font-weight: 700; font-size: 16px; }
.crumbs a { color: #b3b3b3; }
.crumbs a:hover { color: #fff; text-decoration: underline; }
.crumbs svg { width: 18px; height: 18px; fill: none; stroke: #b3b3b3; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.banner { margin-top: 32px; background: #0F70E5; border-radius: 4px; padding: 12px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.banner p { font-size: 14px; line-height: 1.4; }
.banner-btn { flex-shrink: 0; height: 32px; padding: 0 16px; display: inline-flex; align-items: center; border-radius: 999px; background: #fff; color: #000; font-weight: 800; font-size: 14px; transition: transform .15s; }
.banner-btn:hover { transform: scale(1.05); }
.card { display: block; background: #1f1f1f; border-radius: 8px; margin-top: 32px; }
.acc { display: flex; align-items: center; gap: 14px; padding: 10px 20px; color: #fff; }
.acc-ico svg { width: 44px; height: 44px; display: block; }
.acc-text { flex: 1; display: flex; flex-direction: column; gap: 2px; }
.acc-text b { font-size: 14px; }
.acc-text small { font-size: 14px; color: #b3b3b3; }
.acc:hover b { text-decoration: underline; }
.acc-chev { width: 20px; height: 20px; fill: none; stroke: #b3b3b3; stroke-width: 1.8; }
.article { padding: 28px 24px 40px; }
.article h1 { font-size: clamp(30px, 3.3vw, 48px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; margin: 0 0 40px; }
.intro { font-size: 17px; line-height: 1.3; }
.related { padding: 24px 24px 30px; }
.related h3 { font-size: 16px; font-weight: 700; margin: 0 0 16px; }
.related a { display: block; color: #1ED760; text-decoration: underline; font-size: 16px; margin-top: 14px; }
.related a:hover { color: #3be477; }
.feedback { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px; }
.feedback b { font-size: 16px; }
.fb-btns { display: flex; gap: 16px; }
.fb-btns button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-width: 124px; height: 32px; border: 1px solid #8a8a8a; border-radius: 999px; color: #fff; font-weight: 700; font-size: 15px; transition: border-color .15s, transform .15s; }
.fb-btns button:hover { border-color: #fff; transform: scale(1.04); }
.fb-btns svg { width: 18px; height: 18px; fill: none; stroke: #fff; stroke-width: 1.6; stroke-linejoin: round; }
@media (max-width: 860px) {
  .page { grid-template-columns: 1fr; }
  .side { position: static; margin-top: 32px; }
}
@media (max-width: 600px) {
  .banner, .feedback { flex-direction: column; align-items: flex-start; }
  .fb-btns button { min-width: 100px; }
}
</style>
