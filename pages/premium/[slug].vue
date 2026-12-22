<script setup lang="ts">
// Premium plan detay sayfası (SSR, dinamik rota).
import type { Plan, Product } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const { addProduct } = useCart()

const { data, error } = await useAsyncData(`plan:${slug}`, async () => {
  const [plan, all] = await Promise.all([api<Plan>(`/api/plans/${encodeURIComponent(slug)}`), api<Plan[]>('/api/plans')])
  return { plan, others: all.filter((p) => p.slug !== slug) }
})
if (error.value || !data.value) {
  const code = error.value?.statusCode ?? 404
  throw createError({ statusCode: code, statusMessage: code === 404 ? 'Plan bulunamadı' : error.value?.statusMessage, fatal: true })
}
usePageSeo({ title: () => data.value?.plan.name ?? 'Premium', description: () => `${data.value?.plan.name}: ${data.value?.plan.tagline}${data.value?.plan.trial ? ` ${data.value.plan.trial}.` : ''}` })

// Plan sayfalarındaki görseller (ilk projeden alındı).
const heroImages: Record<string, { src: string; alt: string }> = {
  bireysel: { src: '/site/falling-figure.png', alt: 'Müzikle dans eden üç boyutlu figür' },
  duo: { src: '/site/duo-phones.png', alt: 'İki telefonda çalma listesi ekranları' },
  aile: { src: '/site/family-phones.png', alt: 'Üç telefonda aile çalma listeleri' },
  ogrenci: { src: '/site/free-illu.jpg', alt: 'Kulaklıkla müzik dinleyen renkli yüzler' },
}
const heroImage = computed(() => heroImages[slug] ?? null)
const studentPerks = [
  { img: '/site/student-ads.png', title: 'Reklam yok', text: 'Şarkılar arasında kesinti olmadan dinle.' },
  { img: '/site/student-offline.png', title: 'Çevrimdışı dinle', text: 'İnternetin olmasa da müziğin seninle.' },
  { img: '/site/student-music.png', title: 'İstediğini çal', text: 'Sınırsız atla, sırayı sen belirle.' },
  { img: '/site/student-quality.png', title: 'Yüksek ses kalitesi', text: 'Her şarkı en iyi haliyle çalar.' },
]

const allPlans = computed(() => (data.value ? [data.value.plan, ...data.value.others].sort((a, b) => a.price - b.price) : []))
const selecting = ref<string | null>(null)
async function choosePlan(plan: Plan) {
  selecting.value = plan.id
  try {
    addProduct(await api<Product>(`/api/products/${plan.productId}`), {}, 1)
  } finally {
    selecting.value = null
  }
}
const individualPrice = computed(() => formatPlanPrice(allPlans.value.find((p) => p.slug === 'bireysel')?.price ?? 0))

const adding = ref(false)
async function buy() {
  if (!data.value) return
  adding.value = true
  try {
    const product = await api<Product>(`/api/products/${data.value.plan.productId}`)
    addProduct(product)
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <div v-if="data && slug === 'bireysel'" class="legacy bi">
    <div class="bi__zone">
      <OrganismsBiHero :trial="data.plan.trial" :price="formatPlanPrice(data.plan.price)" cta-to="#planlar" />
      <div class="bi__pause"><AtomsPauseButton /></div>
    </div>
    <OrganismsBiFeatures />
    <OrganismsBiCta :trial="data.plan.trial" :price="formatPlanPrice(data.plan.price)" cta-to="#planlar" />
    <OrganismsBiPersonal />
    <OrganismsBiTogether />
    <OrganismsBiGreenFade>
      <OrganismsBiContent />
      <OrganismsBiDevices />
    </OrganismsBiGreenFade>
    <OrganismsBiWorld />
    <OrganismsBiPlans :plans="allPlans" :loading-id="selecting" @select="choosePlan" />
  </div>
  <OrganismsDuoLanding v-else-if="data && slug === 'duo'" :price="formatPlanPrice(data.plan.price)" />
  <OrganismsFamilyLanding v-else-if="data && slug === 'aile'" :price="formatPlanPrice(data.plan.price)" />
  <OrganismsStudentLanding v-else-if="data && slug === 'ogrenci'" :price="formatPlanPrice(data.plan.price)" :individual-price="individualPrice" />
  <div v-else-if="data" class="pl">
    <section class="pl__hero" :style="{ '--c': data.plan.color }">
      <div class="container pl__heroGrid">
      <div class="pl__inner">
        <MoleculesBreadcrumb :items="[{ label: 'Premium', to: '/' }, { label: data.plan.name }]" />
        <AtomsTag tone="neutral" class="pl__trial">{{ data.plan.trial }}</AtomsTag>
        <h1>{{ data.plan.name }}</h1>
        <p class="pl__tagline">{{ data.plan.tagline }}</p>
        <p class="pl__price"><strong>{{ formatPlanPrice(data.plan.price) }}</strong> / ay · {{ data.plan.accounts === 1 ? '1 hesap' : `${data.plan.accounts} hesaba kadar` }}</p>
        <div class="pl__cta">
          <AtomsButton size="lg" variant="white" :loading="adding" @click="buy">Sepete ekle</AtomsButton>
          <AtomsButton size="lg" variant="outline" to="/">Tüm planlar</AtomsButton>
        </div>
      </div>
      <img v-if="heroImage" class="pl__heroImg" :src="heroImage.src" :alt="heroImage.alt" fetchpriority="high" />
      </div>
    </section>
    <section v-if="slug === 'ogrenci'" class="container pl__perks" aria-labelledby="avantaj">
      <h2 id="avantaj">Öğrenci avantajları</h2>
      <div class="pl__perkGrid">
        <article v-for="perk in studentPerks" :key="perk.title">
          <img :src="perk.img" :alt="perk.title" width="96" height="96" loading="lazy" />
          <h3>{{ perk.title }}</h3>
          <p>{{ perk.text }}</p>
        </article>
      </div>
    </section>
    <section v-if="slug === 'aile'" class="container pl__family">
      <img src="/site/family-profiles.png" alt="Aile hesabındaki üç ayrı profil: Sen, Ana, Olivia" loading="lazy" />
      <div>
        <h2>Herkesin kendi profili</h2>
        <p>Aile planında her üyenin kendi hesabı, kendi çalma listeleri ve kendi önerileri olur.</p>
      </div>
    </section>
    <section class="container pl__body">
      <div>
        <h2>Neler dahil?</h2>
        <ul class="pl__features">
          <li v-for="f in data.plan.features" :key="f"><AtomsIcon name="check-circle" :size="22" />{{ f }}</li>
        </ul>
        <p class="pl__terms">{{ data.plan.terms }}</p>
      </div>
      <aside class="pl__others">
        <h2>Diğer planlar</h2>
        <NuxtLink v-for="p in data.others" :key="p.id" :to="`/premium/${p.slug}`" class="pl__other" :style="{ '--c': p.color }">
          <span>{{ p.name }}</span>
          <strong>{{ formatPlanPrice(p.price) }}/ay</strong>
        </NuxtLink>
      </aside>
    </section>
  </div>
</template>

<style scoped>
.bi {
  background: #000;
  color: #fff;
  overflow-x: clip;
}
.bi__pause {
  position: sticky;
  bottom: 24px;
  height: 0;
  z-index: 5;
  display: flex;
  justify-content: flex-end;
  padding-right: 24px;
}
.bi__pause > * {
  transform: translateY(-48px);
}
.pl__hero {
  background: linear-gradient(160deg, var(--c), #121212 80%);
  color: #000;
  padding: 48px 0 64px;
}
.pl__heroGrid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  align-items: center;
  gap: 32px;
}
.pl__heroImg {
  width: 100%;
  max-width: 440px;
  max-height: 380px;
  object-fit: contain;
  justify-self: center;
  border-radius: var(--radius);
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4));
}
.pl__perks {
  padding-top: 56px;
}
.pl__perks h2 {
  font-size: 28px;
  letter-spacing: -0.02em;
}
.pl__perkGrid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  margin-top: 24px;
}
.pl__perkGrid article {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
}
.pl__perkGrid img {
  width: 96px;
  height: 96px;
  border-radius: 50%;
}
.pl__perkGrid p {
  color: var(--text-sub);
  font-size: 14px;
}
.pl__family {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  align-items: center;
  gap: 32px;
  padding-top: 56px;
}
.pl__family img {
  width: 100%;
  height: auto;
  border-radius: var(--radius);
}
.pl__family h2 {
  font-size: 28px;
  letter-spacing: -0.02em;
}
.pl__family p {
  margin-top: 8px;
  color: var(--text-sub);
}
.pl__inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}
.pl__inner :deep(.crumbs ol),
.pl__inner :deep(.crumbs [aria-current]) {
  color: #000;
}
.pl__trial {
  margin-top: 16px;
}
.pl__hero h1 {
  font-size: clamp(40px, 6vw, 80px);
  letter-spacing: -0.04em;
  line-height: 1;
  color: #fff;
}
.pl__tagline,
.pl__price {
  color: #fff;
  font-size: 18px;
}
.pl__cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 8px;
}
.pl__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 48px;
  padding-top: 56px;
  padding-bottom: 96px;
}
.pl__body h2 {
  font-size: 28px;
  letter-spacing: -0.02em;
  margin-bottom: 20px;
}
.pl__features {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-size: 17px;
}
.pl__features li {
  display: flex;
  gap: 12px;
  align-items: center;
}
.pl__features :deep(.icon) {
  color: var(--green);
}
.pl__terms {
  margin-top: 32px;
  font-size: 13px;
  color: var(--text-sub);
  max-width: 640px;
}
.pl__others {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.pl__other {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  border-left: 6px solid var(--c);
  transition: background-color 0.15s;
}
.pl__other:hover {
  background: var(--bg-highlight);
}
@media (max-width: 1023px) {
  .pl__body,
  .pl__heroGrid,
  .pl__family {
    grid-template-columns: 1fr;
  }
  .pl__perkGrid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
