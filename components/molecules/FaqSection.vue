<script setup lang="ts">
// İlk projeden (components/landing/FaqSection.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.

// Açılır-kapanır SSS listesi. Her öğe: { q, a, link?, after? }
interface FaqEntry {
  q: string
  a: string
  link?: string
  after?: string
}
const props = withDefaults(defineProps<{ title?: string; sub?: string; items: FaqEntry[] }>(), { title: 'Soruların mı var?', sub: 'Yanıtları bizde.' })
const open = ref(props.items.map(() => false))
const toggle = (i: number) => { open.value[i] = !open.value[i] }
</script>

<template>
  <section class="faq">
    <h2>{{ title }}</h2>
    <p class="faq-sub">{{ sub }}</p>
    <div class="faq-list">
      <div v-for="(f, i) in items" :key="f.q" class="item">
        <button class="q" :aria-expanded="open[i]" @click="toggle(i)">
          <span class="q-text">{{ f.q }}</span>
          <svg class="chev" :class="{ up: open[i] }" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M4 8.5l8 8 8-8" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <div v-if="open[i]" class="a">{{ f.a }}<a v-if="f.link" href="#">{{ f.link }}</a>{{ f.after }}</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq { background: #f8f8f8; color: #000; padding: clamp(40px, 6.6vw, 96px) clamp(10px, 2vw, 20px) clamp(40px, 6vw, 88px); text-align: center; }
h2 { font-size: clamp(22px, 2.6vw, 38px); font-weight: 800; letter-spacing: -0.045em; line-height: 1.05; }
.faq-sub { margin-top: clamp(4px, .8vw, 12px); font-size: clamp(14px, 1.5vw, 22px); }
.faq-list { max-width: 1140px; margin: clamp(32px, 5.6vw, 82px) auto 0; text-align: left; }
.item { background: #fff; border-bottom: 1px solid #e3e3e3; }
.q { width: 100%; min-height: clamp(56px, 5.4vw, 80px); display: flex; align-items: center; justify-content: space-between; gap: 20px;
  padding: 0 clamp(14px, 1.9vw, 28px); text-align: left; font-family: inherit; font-size: clamp(13px, 1.25vw, 18px); font-weight: 700; color: #000; }
.q:hover { background: #f4f4f4; }
.q:hover .q-text { text-decoration: underline; }
.chev { flex-shrink: 0; transition: transform .2s; }
.chev.up { transform: rotate(180deg); }
.a { padding: clamp(10px, 1.1vw, 16px) clamp(16px, 2.2vw, 32px) clamp(20px, 2.2vw, 32px); font-size: clamp(12px, 1.15vw, 16.5px); line-height: 1.5; }
.a a { color: inherit; text-decoration: underline; }
</style>
