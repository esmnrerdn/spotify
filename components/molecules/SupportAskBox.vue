<script setup lang="ts">
// Molecule: destek arama kutusu — ilk projedeki SupportSearch'ün aynısı.
// Yazılan kelimelere göre makale başlıklarında basit arama yapar (makale listesi prop olarak gelir).
import type { SupportIndexEntry } from '~/types'

const props = withDefaults(defineProps<{ entries: SupportIndexEntry[]; placeholder?: string }>(), { placeholder: 'Parolamı değiştir' })

const query = ref('')
const asked = ref('')
const results = computed(() => {
  const words = asked.value.toLocaleLowerCase('tr').split(/\s+/).filter((w) => w.length > 2)
  if (!words.length) return []
  return props.entries.filter((e) => words.some((w) => e.title.toLocaleLowerCase('tr').includes(w))).slice(0, 6)
})
function ask(text?: string) {
  if (typeof text === 'string') query.value = text
  asked.value = query.value.trim()
}
defineExpose({ ask })
</script>

<template>
  <div>
    <div class="search-wrap">
      <div class="glow" aria-hidden="true"></div>
      <form class="search" role="search" @submit.prevent="ask()">
        <textarea v-model="query" rows="2" :placeholder="placeholder" aria-label="Soru sor veya istek yap" @keydown.enter.exact.prevent="ask()"></textarea>
        <button type="submit" class="ask" :disabled="!query.trim()">Soru sor veya istek yap</button>
      </form>
    </div>
    <p class="ai-note">Yapay zeka destekli bir araçla etkileşim kuruyorsun.</p>

    <div v-if="asked" class="answer" aria-live="polite">
      <p v-if="results.length">“{{ asked }}” ile ilgili makaleler:</p>
      <p v-else>“{{ asked }}” ile ilgili bir makale bulamadım. Kategorilere göz atabilirsin.</p>
      <ul v-if="results.length">
        <li v-for="r in results" :key="r.slug"><NuxtLink :to="`/destek/makale/${r.slug}`">{{ r.title }}</NuxtLink></li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
p, ul { margin: 0; padding: 0; }
.search-wrap { position: relative; }
.glow { position: absolute; inset: -60px -40px; z-index: 0; pointer-events: none; filter: blur(40px); opacity: .55;
  background:
    radial-gradient(40% 50% at 30% 30%, rgba(30, 215, 96, .45), transparent 70%),
    radial-gradient(40% 55% at 70% 30%, rgba(80, 120, 255, .55), transparent 70%),
    radial-gradient(35% 45% at 85% 60%, rgba(150, 90, 255, .35), transparent 70%);
  animation: glow 6s ease-in-out infinite alternate; }
@keyframes glow { to { transform: translateX(4%) scale(1.05); opacity: .75; } }
.search { position: relative; z-index: 1; background: #121212; border: 1px solid #8a8a8a; border-radius: 16px; padding: 14px 16px 12px; display: flex; flex-direction: column; }
.search:focus-within { border-color: #fff; }
textarea { background: transparent; border: 0; outline: 0; resize: none; color: #fff; font: inherit; font-size: 16px; line-height: 1.4; min-height: 52px; }
textarea::placeholder { color: #b3b3b3; }
.ask { align-self: flex-end; height: 32px; padding: 0 16px; border-radius: 999px; background: #252525; color: #fff; font-size: 13px; font-weight: 600; transition: background .15s, transform .15s; }
.ask:disabled { color: #6a6a6a; cursor: default; }
.ask:not(:disabled):hover { background: #1ED760; color: #000; transform: scale(1.04); }
.ai-note { margin-top: 12px; font-size: 11px; color: #b3b3b3; }
.answer { position: relative; margin-top: 18px; padding: 14px 16px; border-radius: 10px; background: #1e1e1e; font-size: 14px; color: #ddd; }
.answer ul { margin: 8px 0 0 18px; }
.answer a { color: #fff; text-decoration: underline; }
</style>
