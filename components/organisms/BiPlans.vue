<script setup lang="ts">
// Organism: Bireysel sayfasının sonundaki koyu plan kartları — ilk projedeki PlansSection'ın aynısı.
// Fiyat ve deneme metni API'den gelir; "Premium'u edin" planı sepete ekler (mağaza akışı).
import type { Plan } from '~/types'

const props = defineProps<{ plans: Plan[]; loadingId?: string | null }>()
const emit = defineEmits<{ (e: 'select', plan: Plan): void }>()

interface PlanCopy {
  key: string
  name: string
  color: string
  items: string[]
  cta: string
  note: string
  link: string
  after?: string
  inline?: boolean
  withTrial: boolean
}
const copy: Record<string, PlanCopy> = {
  bireysel: {
    key: 'ind', name: 'Bireysel', color: '#1ED760',
    items: ['1 Premium hesabı', 'İstediğin zaman iptal et'],
    cta: "Premium'u edin",
    note: "Sadece Premium'u daha önce denememiş kişiler tekliften yararlanabilir.",
    link: 'Koşullar geçerlidir.', after: 'Teklif 31 Aralık 2026 tarihinde sona erecek.', withTrial: true,
  },
  ogrenci: {
    key: 'stu', name: 'Öğrenci', color: '#84EBD3',
    items: ['Doğrulanmış 1 Premium hesabı', 'Koşulları sağlayan öğrenciler için indirim', 'İstediğin zaman iptal et'],
    cta: "Premium'u edin",
    note: "Teklif yalnızca koşulları karşılayan geçerli yükseköğretim kurumlarına kayıtlı olan öğrencilere özeldir. Premium'u daha önce deneyen kullanıcılar bu tekliften yararlanamaz. Spotify Öğrenci İndirimi",
    link: 'Hüküm ve Koşulları', after: "'na tabidir.", inline: true, withTrial: true,
  },
  duo: {
    key: 'duo', name: 'Duo', color: '#FF946B',
    items: ['2 Premium hesap', 'İstediğin zaman iptal et'],
    cta: 'Premium Duo planını edin',
    note: 'Aynı adreste yaşayan çiftler için.', link: 'Koşullar geçerlidir.', withTrial: false,
  },
  aile: {
    key: 'fam', name: 'Aile', color: '#D39BFA',
    items: ['6 Premium hesabı', 'Plan yöneticisi için ebeveyn denetimleri', 'İstediğin zaman iptal et'],
    cta: 'Premium Aile planını edin',
    note: 'Aynı adreste oturan en fazla 6 aile üyesi için.', link: 'Koşullar geçerlidir.', withTrial: false,
  },
}
const order = ['bireysel', 'ogrenci', 'duo', 'aile']
const cards = computed(() =>
  order
    .map((slug) => ({ plan: props.plans.find((p) => p.slug === slug), copy: copy[slug] }))
    .filter((c): c is { plan: Plan; copy: PlanCopy } => Boolean(c.plan && c.copy)),
)
</script>

<template>
  <section id="planlar" class="plans">
    <!-- 3 sütunlu düzen; Aile alt satırda ortada. Dar ekranda da yan yana kalıp oranlı küçülür -->
    <div class="grid">
      <article v-for="c in cards" :key="c.plan.id" :class="['card', c.copy.key]" :style="{ '--accent': c.copy.color }">
        <span v-if="c.copy.withTrial" class="badge">{{ c.plan.trial }}</span>
        <div class="tag"><span class="logo" aria-hidden="true"></span>Premium</div>
        <h3>{{ c.copy.name }}</h3>
        <template v-if="!c.copy.withTrial"><p class="price">{{ formatPlanPrice(c.plan.price) }} / ay</p></template>
        <template v-else>
          <p class="lead">{{ c.plan.trial }}</p>
          <p class="sub">Sonra ayda {{ formatPlanPrice(c.plan.price) }}</p>
        </template>
        <hr />
        <ul><li v-for="it in c.copy.items" :key="it">{{ it }}</li></ul>
        <button type="button" class="btn" :disabled="loadingId === c.plan.id" @click="emit('select', c.plan)">{{ c.copy.cta }}</button>
        <p class="note">
          <template v-if="c.copy.withTrial">{{ c.plan.trial }}, sonra ayda {{ formatPlanPrice(c.plan.price) }}. </template>{{ c.copy.note }}
          <NuxtLink :to="`/premium/${c.plan.slug}`">{{ c.copy.link }}</NuxtLink><template v-if="c.copy.inline">{{ c.copy.after }}</template>
          <template v-else-if="c.copy.after"><br />{{ c.copy.after }}</template>
        </p>
      </article>
    </div>

    <NuxtLink to="/kayit" class="free">Veya Spotify'a ücretsiz kaydol.</NuxtLink>
  </section>
</template>

<style scoped>
.plans { background: #101010; color: #fff; padding: clamp(36px, 6vw, 88px) clamp(10px, 11.8vw, 174px) clamp(60px, 9vw, 130px); container-type: inline-size; line-height: normal; }
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.85cqw; max-width: 1122px; margin: 0 auto; align-items: start; }
.fam { grid-column: 2; }
.card { position: relative; background: #1e1e1e; border-radius: .75cqw; padding: 2.4cqw 1.45cqw 2.2cqw; min-width: 0; }
.ind, .stu { padding-top: 5.8cqw; }
.badge { position: absolute; left: 0; top: 0; background: var(--accent); color: #000; font-weight: 800;
  font-size: max(7px, 1.4cqw); padding: .35cqw 1.45cqw .45cqw; border-radius: .75cqw 0 .75cqw 0; white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
.tag { display: flex; align-items: center; gap: .4em; font-size: max(8px, 1.55cqw); font-weight: 500; }
.logo { width: 1.3em; aspect-ratio: 1; border-radius: 50%; background: #fff; display: inline-block; }
h3 { margin: .9cqw 0 1cqw; color: var(--accent); font-size: max(14px, 2.9cqw); font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; }
.price, .lead { margin: 0; font-size: max(8px, 1.45cqw); font-weight: 800; }
.sub { margin: .2cqw 0 0; font-size: max(7px, 1.25cqw); color: #b3b3b3; }
hr { border: 0; border-top: 1px solid #3a3a3a; margin: 2.4cqw 0 2.6cqw; }
ul { margin: 0 0 4.6cqw; padding-left: 1.4cqw; font-size: max(8px, 1.45cqw); line-height: 1.5; }
.btn { display: flex; width: 100%; border: 0; cursor: pointer; font-family: inherit; align-items: center; justify-content: center; text-align: center; min-height: 4.2cqw; padding: .4cqw 1cqw;
  border-radius: 999px; background: var(--accent); color: #000; font-weight: 800; font-size: max(8px, 1.45cqw); transition: transform .15s ease; }
.btn:hover { transform: scale(1.04); }
.btn:disabled { opacity: .7; }
.note { margin: 3.2cqw 0 0; text-align: center; color: #b3b3b3; font-size: max(6px, 1.1cqw); line-height: 1.45; }
.note a { color: #b3b3b3; text-decoration: underline; }
.free { display: table; margin: clamp(32px, 6.8cqw, 76px) auto 0; color: #fff; font-weight: 700; text-decoration: underline; font-size: max(11px, 1.35cqw); transition: transform .15s; }
.free:hover { transform: scale(1.04); }
</style>
