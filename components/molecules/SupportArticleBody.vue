<script setup lang="ts">
// Destek makalesinin gövdesi: paragraf, başlık, liste, tablo, sıkça sorulanlar vb. blokları çizer.
import type { SupportBlock } from '~/types'

defineProps<{ blocks: SupportBlock[] }>()
const open = ref<Record<string, boolean>>({})
const toggle = (k: string) => {
  open.value[k] = !open.value[k]
}
const fmt = formatSupportText

// Makale içindeki site içi bağlantılar sayfayı yeniden yüklemeden açılsın
function onClick(e: MouseEvent) {
  const a = (e.target as HTMLElement).closest('a')
  if (!a) return
  const href = a.getAttribute('href')
  if (href === '#') {
    e.preventDefault()
    return
  }
  if (href?.startsWith('/')) {
    e.preventDefault()
    void navigateTo(href)
  }
}
</script>

<template>
  <div class="body" @click="onClick">
    <template v-for="(bl, bi) in blocks" :key="bi">
      <p v-if="bl.p" v-html="fmt(bl.p)"></p>
      <h2 v-else-if="bl.h2">{{ bl.h2 }}</h2>
      <h3 v-else-if="bl.h3">{{ bl.h3 }}</h3>
      <h4 v-else-if="bl.h4">{{ bl.h4 }}</h4>
      <div v-else-if="bl.table" class="tbl" :class="{ k: bl.compact }">
        <div class="tr th"><span>{{ bl.table.head[0] }}</span><span>{{ bl.table.head[1] }}</span></div>
        <div v-for="(row, ri) in bl.table.rows" :key="ri" class="tr">
          <span class="tl" v-html="fmt(row.l)"></span>
          <span class="tr-r">
            <b v-if="row.t">{{ row.t }}</b>
            <template v-for="(x, xi) in row.r" :key="xi">
              <component :is="supportCellList(x)?.kind" v-if="supportCellList(x)" class="tl-l">
                <li v-for="(y, yi) in supportCellList(x)?.items" :key="yi" v-html="fmt(y)"></li>
              </component>
              <span v-else class="tp" v-html="fmt(String(x))"></span>
            </template>
          </span>
        </div>
      </div>
      <div v-else-if="bl.table3" class="tbl3" :class="{ wide: bl.wide }">
        <div class="r3 h3r"><span v-for="(c, ci) in bl.table3.head" :key="ci" v-html="fmt(c)"></span></div>
        <div v-for="(row, ri) in bl.table3.rows" :key="ri" class="r3"><span v-for="(c, ci) in row" :key="ci" v-html="fmt(c)"></span></div>
      </div>
      <div v-else-if="bl.grid" class="grid4" :class="'c' + bl.grid.head.length">
        <div class="g4r g4h"><span v-for="(c, ci) in bl.grid.head" :key="ci" v-html="fmt(c)"></span></div>
        <div v-for="(row, ri) in bl.grid.rows" :key="ri" class="g4r">
          <span v-for="(c, ci) in row" :key="ci">
            <ul v-if="Array.isArray(c)"><li v-for="(x, xi) in c" :key="xi" v-html="fmt(x)"></li></ul>
            <span v-else class="g4t" v-html="fmt(c)"></span>
          </span>
        </div>
      </div>
      <div v-else-if="bl.callout" class="callout"><div v-for="(ln, li) in bl.callout" :key="li" v-html="fmt(ln)"></div></div>
      <ul v-else-if="bl.ul" :class="{ spaced: bl.spaced }">
        <li v-for="(it, k) in bl.ul" :key="k">
          <span v-html="fmt(supportListRow(it).text)"></span>
          <ul v-if="supportListRow(it).sub.length" class="sub"><li v-for="(sl, m) in supportListRow(it).sub" :key="m" v-html="fmt(sl)"></li></ul>
        </li>
      </ul>
      <ol v-else-if="bl.ol">
        <li v-for="(it, k) in bl.ol" :key="k">
          <span v-html="fmt(supportListRow(it).text)"></span>
          <component :is="supportListRow(it).subKind" v-if="supportListRow(it).sub.length" class="sub" :class="supportListRow(it).subKind">
            <li v-for="(sl, m) in supportListRow(it).sub" :key="m" v-html="fmt(sl)"></li>
          </component>
        </li>
      </ol>
      <NuxtLink v-else-if="bl.button" :to="bl.to ?? '#'" class="cta">
        {{ bl.button }}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
      </NuxtLink>
      <div v-else-if="bl.faqs" class="faqs">
        <div v-for="(f, i) in bl.faqs" :key="f.q" class="faq">
          <button type="button" class="q" :aria-expanded="!!open[bi + '-' + i]" @click="toggle(bi + '-' + i)">
            <span>{{ f.q }}</span>
            <svg :class="{ up: open[bi + '-' + i] }" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
          </button>
          <template v-if="open[bi + '-' + i]">
            <div v-if="typeof f.a !== 'string'" class="a rich">
              <template v-for="(ab, ai) in f.a" :key="ai">
                <p v-if="ab.p" v-html="fmt(ab.p)"></p>
                <h4 v-else-if="ab.h" class="ah">{{ ab.h }}</h4>
                <div v-else-if="ab.mock" class="mock" aria-hidden="true">
                  <div class="mk-win"><div class="mk-side"></div><div class="mk-main"><i v-for="n in 9" :key="n"></i></div></div>
                  <div class="mk-zoom"><span>1 MORE RELEASE ›</span></div>
                </div>
                <NuxtLink v-else-if="ab.button" :to="ab.to ?? '#'" class="cta">{{ ab.button }}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg></NuxtLink>
                <ol v-else-if="ab.ol">
                  <li v-for="(it, k) in ab.ol" :key="k">
                    <span v-html="fmt(supportListRow(it).text)"></span>
                    <component :is="supportListRow(it).subKind" v-if="supportListRow(it).sub.length" class="sub" :class="supportListRow(it).subKind">
                      <li v-for="(sl, m) in supportListRow(it).sub" :key="m" v-html="fmt(sl)"></li>
                    </component>
                  </li>
                </ol>
                <ul v-else-if="ab.ul" :class="{ circle: ab.circle, square: ab.square }"><li v-for="(li, k) in ab.ul" :key="k" v-html="fmt(li)"></li></ul>
              </template>
            </div>
            <p v-else class="a" v-html="fmt(f.a)"></p>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.body { font-size: 17px; line-height: 1.35; }
.body > p { margin: 0 0 18px; white-space: pre-line; }
.body h2 { font-size: clamp(26px, 2.4vw, 36px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.15; margin: 40px 0 18px; }
.body ul.spaced li { margin-bottom: 14px; }
.body ul.sub { list-style: circle; margin: 4px 0 0; padding-left: 1.6em; }
.body ul.sub.square { list-style: square; }
.body .grid4 { margin: 20px 0 24px; font-size: 13px; }
.body .g4r { display: grid; grid-template-columns: 1.1fr .8fr 1.4fr 1.6fr; gap: 12px; padding: 16px 8px; border-bottom: 1px solid #3e3e3e; align-items: center; }
.body .c3 .g4r { grid-template-columns: .8fr 1.5fr 1.5fr; }
.body .tl-l { margin: 6px 0 8px; padding-left: 1.3em; }
.body .tl-l li { margin: 0 0 2px; }
.body .g4h { font-weight: 700; border-bottom-color: #555; }
.body .grid4 ul { margin: 0; padding-left: 1.1em; }
.body .grid4 li { margin: 0 0 2px; }
.body .g4t { white-space: pre-line; display: block; }
.body ol.sub { list-style: decimal; margin: 4px 0 0; padding-left: 1.6em; }
.body :deep(svg.ic) { display: inline; width: 1.25em; height: 1.25em; fill: currentColor; vertical-align: -0.28em; margin: 0 2px; }
.body :deep(.ic-g) { display: inline-grid; place-items: center; width: 1.45em; height: 1.45em; border-radius: 50%; background: #1ed760; color: #000; vertical-align: -0.38em; margin: 0 2px; }
.body :deep(.ic-g svg) { width: .9em; height: .9em; fill: #000; }
.body :deep(kbd) { display: inline-block; font: inherit; font-weight: 700; font-size: .92em; padding: 1px 6px; margin: 0 1px; border: 1px solid #bdbdbd; border-radius: 3px; line-height: 1.35; }
.tbl.k .tr { grid-template-columns: 52% minmax(0, 1fr); padding: 14px 8px; }
.tbl .tl :deep(b) { font-weight: 800; }
.tbl3 { margin: 8px 0 18px; font-size: 13px; line-height: 1.4; }
.tbl3 .r3 { display: grid; grid-template-columns: 22% 1fr 26%; gap: 14px; padding: 16px 8px; border-bottom: 1px solid #3a3a3a; align-items: center; color: #e8e8e8; }
.tbl3 .h3r { font-weight: 800; color: #fff; padding: 12px 8px; }
.tbl3 :deep(b) { font-weight: 800; }
.tbl3 .r3 span { white-space: pre-line; }
.tbl3.wide .r3 { grid-template-columns: 24% 1fr 1fr; }
.body :deep(svg.ic-gr) { fill: #1ed760; }
.body :deep(.ic-g.ic-w) { background: #fff; }
.body :deep(.ic-g.ic-sq) { border-radius: 3px; width: 1.15em; height: 1.15em; vertical-align: -0.2em; }
.body :deep(.tg) { display: inline-block; width: 26px; height: 15px; border-radius: 8px; vertical-align: -3px; margin: 0 3px; position: relative; background: #1ed760; }
.body :deep(.tg i) { position: absolute; top: 2px; right: 2px; width: 11px; height: 11px; border-radius: 50%; background: #fff; }
.body :deep(.tg-off) { background: #2a2a2a; }
.body :deep(.tg-off i) { left: 2px; right: auto; }
.mock { position: relative; width: min(300px, 100%); height: 130px; margin: 10px 0 14px 24px; }
.mk-win { position: absolute; inset: 0 60px 0 0; background: #141414; border: 6px solid #3a3a3a; border-radius: 8px; display: flex; gap: 6px; padding: 8px; }
.mk-side { width: 24%; background: #1f1f1f; border-radius: 3px; }
.mk-main { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.mk-main i { display: block; height: 5px; border-radius: 2px; background: #2e2e2e; }
.mk-main i:first-child { height: 18px; background: linear-gradient(90deg, #8a1c5a, #2a2a2a); }
.mk-zoom { position: absolute; right: 0; bottom: 14px; width: 96px; height: 96px; border-radius: 50%; border: 2px solid #4d8fd9; background: #15324f; display: grid; place-items: center; }
.mk-zoom span { font-size: 8.5px; font-weight: 800; letter-spacing: .06em; border: 1px solid #ddd; border-radius: 10px; padding: 3px 6px; color: #fff; white-space: nowrap; }
.callout { margin: 30px 0 28px; padding: 26px 24px; border-top: 1px solid #5a5a5a; border-bottom: 1px solid #5a5a5a; font-size: 14px; line-height: 1.55; color: #e0e0e0; }
.body h3 { font-size: clamp(19px, 1.6vw, 23px); font-weight: 800; letter-spacing: -0.01em; margin: 28px 0 14px; }
.body h4 { font-size: 17px; font-weight: 800; margin: 28px 0 14px; }
.body li { white-space: pre-line; }
.tbl { margin: 8px 0 18px; font-size: 14px; line-height: 1.4; }
.tbl .tr { display: grid; grid-template-columns: 38% minmax(0, 1fr); gap: 16px; padding: 22px 8px; border-bottom: 1px solid #3a3a3a; align-items: center; }
.tbl .th { font-weight: 800; padding: 14px 8px 16px; align-items: start; }
.tbl .tl { color: #e8e8e8; padding-left: 4px; }
.tbl .tr-r { display: flex; flex-direction: column; gap: 14px; }
.tbl .tr-r b { font-weight: 800; }
.tbl .tp { display: block; color: #e8e8e8; white-space: pre-line; }
.tbl .tl { white-space: pre-line; }
.body ul, .body ol { margin: 0 0 18px; padding-left: 40px; }
.body li { margin: 2px 0; }
.body :deep(a:not(.cta)) { color: #1ED760; text-decoration: underline; }
.body :deep(a:not(.cta):hover) { color: #3be477; }
.body :deep(b) { font-weight: 700; }
.body .cta { color: #000; text-decoration: none; }
.cta { display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 16px; margin: 4px 0 8px; border-radius: 999px; background: #1ED760; color: #000; font-weight: 800; font-size: 15px; transition: transform .15s; }
.cta:hover { transform: scale(1.04); }
.cta svg { width: 22px; height: 22px; fill: none; stroke: #000; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.faqs { margin-top: 24px; padding: 0 33px; }
.faq + .faq { margin-top: 8px; }
.q { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 18px 0; color: #fff; text-align: left;
  font-size: clamp(18px, 1.65vw, 24px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.22; }
.q:hover span { text-decoration: underline; }
.q svg { flex-shrink: 0; width: 28px; height: 28px; fill: none; stroke: #b3b3b3; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transition: transform .2s; }
.q svg.up { transform: rotate(180deg); }
.a.rich p { margin: 0 0 14px; white-space: pre-line; }
.a.rich h4.ah { font-size: 17px; font-weight: 800; margin: 20px 0 10px; letter-spacing: -0.01em; }
.a.rich .cta { margin: 4px 0 16px; }
.a.rich ul, .a.rich ol { margin: 0 0 14px; padding-left: 40px; }
.a.rich ul.circle { list-style: circle; }
.a.rich ul.square { list-style: square; margin-top: -2px; padding-left: 3.2em; }
.a { padding: 0 0 16px; font-size: 16px; line-height: 1.5; color: #e0e0e0; }
@media (max-width: 600px) {
  .body .grid4 { overflow-x: auto; }
  .body .g4r { min-width: 520px; }
  .tbl3 .r3 { grid-template-columns: 1fr; gap: 6px; }
  .faqs { padding: 0; }
  .tbl .tr { grid-template-columns: 1fr; gap: 8px; }
}
</style>
