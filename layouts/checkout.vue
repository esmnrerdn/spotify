<script setup lang="ts">
// Template (layout): ödeme akışı — açık tema, sade başlık ve adım göstergesi.
// Adım göstergesi yalnızca adrese (route) göre çalışır; veri çekmez.
useSiteFonts()
import type { StepItem } from '~/types'

const route = useRoute()
const steps: StepItem[] = [
  { id: 'adres', label: 'Adres', to: '/odeme/adres' },
  { id: 'kargo', label: 'Kargo', to: '/odeme/kargo' },
  { id: 'odeme', label: 'Ödeme', to: '/odeme/odeme' },
]
const current = computed(() => {
  const i = steps.findIndex((s) => route.path.startsWith(s.to))
  return i === -1 ? steps.length : i
})
const showSteps = computed(() => route.path.startsWith('/odeme'))
</script>

<template>
  <div class="co">
    <header class="co__head">
      <div class="co__inner">
        <NuxtLink to="/sepet" class="co__back" aria-label="Sepete dön"><AtomsIcon name="arrow-left" :size="20" /></NuxtLink>
        <NuxtLink to="/" aria-label="Spotify ana sayfa"><AtomsLogo :size="32" with-text tone="dark" /></NuxtLink>
        <MoleculesStepIndicator v-if="showSteps" :steps="steps" :current="current" class="co__steps" />
        <p class="co__secure"><AtomsIcon name="lock" :size="18" /> Güvenli ödeme</p>
      </div>
    </header>
    <main id="main" class="co__main">
      <slot />
    </main>
    <footer class="co__foot">Bu bir ders projesidir; ödeme adımı simülasyondur, kartından ücret alınmaz.</footer>
  </div>
</template>

<style scoped>
/* Açık tema: atomlar CSS değişkenlerini kullandığı için burada değişkenleri değiştirmek yeterli */
.co {
  --bg: #fff;
  --bg-base: #fff;
  --bg-elevated: #f6f6f6;
  --bg-highlight: #ebebeb;
  --line: #e2e2e2;
  --line-strong: #878787;
  --text: #000;
  --text-sub: #5f5f5f;
  --text-muted: #878787;
  --error: #d31225;
  --green: #1ed760;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #000;
}
.co__head {
  border-bottom: 1px solid var(--line);
}
.co__inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 18px 24px;
  display: flex;
  align-items: center;
  gap: 20px;
}
.co__back {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}
.co__back:hover {
  background: var(--bg-elevated);
}
.co__steps {
  margin-left: auto;
}
.co__secure {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-sub);
}
.co__main {
  flex: 1;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 40px 24px 64px;
}
.co__foot {
  padding: 24px;
  text-align: center;
  font-size: 12px;
  color: var(--text-sub);
  border-top: 1px solid var(--line);
}
@media (max-width: 767px) {
  .co__inner {
    flex-wrap: wrap;
    padding: 14px 16px;
  }
  .co__steps {
    order: 3;
    width: 100%;
    margin: 0;
  }
  .co__secure {
    margin-left: auto;
  }
  .co__main {
    padding: 24px 16px 48px;
  }
}
</style>
