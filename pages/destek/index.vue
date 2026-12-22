<script setup lang="ts">
// Destek merkezi (SSR) — ilk projedeki yardım kategorileri ve makaleleri Express /api/support'tan gelir.
import type { SupportIndex } from '~/types'

usePageSeo({ title: 'Destek', description: 'Ödemeler, hesap, Premium planları, uygulama özellikleri ve cihazlarla ilgili yardım makaleleri.' })
const api = useApi()
const { data, pending, error, refresh } = await useAsyncData('support-index', () => api<SupportIndex>('/api/support'))
const search = ref<{ ask: (text?: string) => void } | null>(null)
const quick = ['Özetimi neden göremiyorum?', 'Özetim nasıl hesaplanır?', 'Özetim beklediğimden farklı görünüyor']
const quickHelp = computed(() => data.value?.quickHelp ?? [])
</script>

<template>
  <div class="help">
    <main class="help__main">
      <h1>Spotify Desteği</h1>

      <MoleculesSupportAskBox ref="search" :entries="data?.index ?? []" />

      <div class="help__banner">
        <p>2026 Özeti geldi! En çok dinlediğin şarkıları, sanatçıları ve daha fazlasını keşfet.</p>
        <NuxtLink to="/web-player" class="help__bannerBtn">Hadi başlayalım</NuxtLink>
      </div>

      <div class="help__quick">
        <button v-for="q in quick" :key="q" type="button" class="help__chip" @click="search?.ask(q)">
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3 2v6h9M9 5l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
          {{ q }}
        </button>
      </div>

      <h2>Yardım makalelerine göz at</h2>
      <MoleculesErrorState v-if="error" @retry="refresh()" />
      <div v-else-if="pending && !data" class="help__skel"><AtomsSkeleton v-for="i in 5" :key="i" height="69px" radius="4px" /></div>
      <OrganismsSupportHelpTree v-else-if="data" :categories="data.categories" />
    </main>

    <section v-if="quickHelp.length" class="help__qhelp">
      <div class="help__col">
        <h2>Hızlı yardım</h2>
        <ul>
          <li v-for="a in quickHelp" :key="a">
            <NuxtLink :to="supportHref(a)">
              <span>{{ a }}</span>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="help__community">
      <h2>Topluluğumuzu ziyaret et</h2>
      <p>Soruların mı var? Tüm dünyadan hayranların yer aldığı Topluluğumuzda sorularının yanıtlarını bul.</p>
      <NuxtLink to="/iletisim" class="help__cbtn">Topluluğa git</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
.help {
  background: #121212;
  color: #fff;
  overflow-x: clip;
}
.help__main {
  width: min(596px, calc(100% - 32px));
  margin: 0 auto;
  padding: clamp(40px, 5.8vw, 86px) 0 120px;
}
.help h1 {
  text-align: center;
  font-family: 'Archivo', 'Figtree', sans-serif;
  font-stretch: 125%;
  font-weight: 800;
  font-size: clamp(32px, 4.4vw, 64px);
  letter-spacing: -0.01em;
  line-height: 1.1;
  margin-bottom: clamp(36px, 5.4vw, 80px);
}
.help__banner {
  margin-top: 30px;
  background: #0f70e5;
  border-radius: 4px;
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.help__banner p {
  font-size: 13px;
  line-height: 1.5;
}
.help__bannerBtn {
  flex-shrink: 0;
  height: 32px;
  padding: 0 16px;
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  background: #fff;
  color: #000;
  font-weight: 800;
  font-size: 13px;
  transition: transform 0.15s;
}
.help__bannerBtn:hover {
  transform: scale(1.05);
}
.help__quick {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin-top: 14px;
}
.help__chip {
  border: 0;
  cursor: pointer;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px 6px 10px;
  border-radius: 999px;
  background: #252525;
  color: #e0e0e0;
  font-size: 13px;
  text-align: left;
  transition: background 0.15s;
}
.help__chip:hover {
  background: #333;
}
.help h2 {
  margin-top: 44px;
  font-size: clamp(20px, 1.8vw, 26px);
  font-weight: 800;
  letter-spacing: -0.02em;
}
.help__skel {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.help__qhelp {
  background: #1f1f1f;
  padding: clamp(36px, 4vw, 56px) 0;
}
.help__col {
  width: min(596px, calc(100% - 32px));
  margin: 0 auto;
}
.help__qhelp h2 {
  margin: 0 0 clamp(18px, 2.4vw, 34px);
}
.help__qhelp ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.help__qhelp a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: clamp(12px, 1.4vw, 20px) 0;
  color: #fff;
  font-size: clamp(14px, 1.2vw, 17px);
}
.help__qhelp a:hover span {
  text-decoration: underline;
}
.help__community {
  background: #121212;
  text-align: center;
  padding: clamp(48px, 6vw, 88px) 20px clamp(56px, 7vw, 100px);
}
.help__community h2 {
  margin: 0;
  font-size: clamp(24px, 3vw, 44px);
}
.help__community p {
  max-width: 640px;
  margin: 14px auto 0;
  font-size: clamp(13px, 1.15vw, 17px);
  line-height: 1.5;
}
.help__cbtn {
  display: inline-flex;
  align-items: center;
  height: 52px;
  margin-top: 18px;
  padding: 0 36px;
  border-radius: 999px;
  background: #1ed760;
  color: #000;
  font-weight: 800;
  font-size: 17px;
  transition: transform 0.15s;
}
.help__cbtn:hover {
  transform: scale(1.05);
}
@media (max-width: 600px) {
  .help__banner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
