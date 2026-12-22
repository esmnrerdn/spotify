<script setup lang="ts">
// Hata sayfası: 404 (sayfa/ürün bulunamadı) ve genel hata (500 vb.) için iki ayrı tasarım.
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)

useHead({ title: is404.value ? 'Sayfa bulunamadı' : 'Bir hata oluştu' })
useSeoMeta({ robots: 'noindex' })

function home() {
  clearError({ redirect: '/' })
}
function retry() {
  clearError()
  if (import.meta.client) window.location.reload()
}
</script>

<template>
  <div class="err">
    <NuxtLink to="/" class="err__logo" aria-label="Spotify ana sayfa" @click.prevent="home"><AtomsLogo :size="56" /></NuxtLink>
    <template v-if="is404">
      <h1>Sayfa bulunamadı</h1>
      <p>Aradığın sayfayı bulamadık. Adres yanlış yazılmış ya da sayfa kaldırılmış olabilir.</p>
      <p v-if="error.statusMessage && error.statusMessage !== 'Page Not Found'" class="err__detail">{{ error.statusMessage }}</p>
      <div class="err__actions">
        <AtomsButton variant="white" @click="home">Ana sayfa</AtomsButton>
        <AtomsButton variant="outline" to="/magaza" @click="clearError()">Mağazaya göz at</AtomsButton>
      </div>
      <NuxtLink to="/destek" class="err__help" @click="clearError()">Yardım merkezi</NuxtLink>
    </template>
    <template v-else>
      <h1>Bir şeyler ters gitti</h1>
      <p>Beklenmeyen bir hata oluştu. Lütfen sayfayı yenile ya da birkaç dakika sonra tekrar dene.</p>
      <p class="err__detail">Hata kodu: {{ error.statusCode }}<template v-if="error.statusMessage"> — {{ error.statusMessage }}</template></p>
      <div class="err__actions">
        <AtomsButton variant="white" @click="retry">Tekrar dene</AtomsButton>
        <AtomsButton variant="outline" @click="home">Ana sayfa</AtomsButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.err {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 16px;
  padding: 32px 16px;
  background: #121212;
}
.err__logo {
  margin-bottom: 16px;
}
.err h1 {
  font-size: clamp(32px, 5vw, 48px);
  letter-spacing: -0.03em;
}
.err p {
  max-width: 460px;
  color: var(--text-sub);
}
.err__detail {
  font-size: 13px;
  color: var(--text-muted) !important;
}
.err__actions {
  display: flex;
  gap: 12px;
  margin-top: 16px;
  flex-wrap: wrap;
  justify-content: center;
}
.err__help {
  margin-top: 16px;
  font-weight: 700;
  text-decoration: underline;
}
</style>
