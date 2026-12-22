<script setup lang="ts">
// İlk projeden (components/landing/WhyDuo.vue) birebir aktarıldı; yalnızca Nuxt bağlantıları ve TypeScript eklendi.
// Varsayılanlar Duo sayfası için; Aile sayfası kendi başlık ve maddelerini verir.
withDefaults(defineProps<{ title?: string; sub?: string; why?: string[]; keep?: string[] }>(), {
  title: "Neden Premium Duo'yu<br />edinmeliyim?",
  sub: "Duo'ya geç, hepsi sende kalsın:",
  why: () => [
    'Müzikleri indir. İstediğin yerde dinle.',
    'Reklamsız müzik dinle.',
    'Şarkıları istediğin sırada çal.',
    'Daha yüksek ses kalitesi. Sesi hisset.',
  ],
  keep: () => ['Müzikler', 'Çalma listeleri', 'Öneriler'],
})
</script>

<template>
  <section class="why">
    <div class="grid">
      <div class="col left">
        <h2 v-html="title"></h2>
        <ul>
          <li v-for="t in why" :key="t">
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9.5l4.3 4.3L16 4" /></svg>
            {{ t }}
          </li>
        </ul>
      </div>

      <div class="col right">
        <h2>Spotify Premium'lu musun?</h2>
        <p class="sub">{{ sub }}</p>
        <ul>
          <li v-for="t in keep" :key="t">
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9.5l4.3 4.3L16 4" /></svg>
            {{ t }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Açık gri avantajlar alanı. İki sütun her zaman yan yana kalır, ekranla birlikte oranlı küçülür. */
.why { background: var(--light); padding: clamp(28px, 5.3vw, 78px) min(20px, 2vw) clamp(32px, 5.8vw, 85px); }
.grid { position: relative; max-width: 1140px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; }

/* Ortadaki ince dikey çizgi */
.grid::after { content: ''; position: absolute; left: 50%; top: 0; width: 1px; height: clamp(120px, 16vw, 236px); background: #d4d4d4; }

.left { padding-right: clamp(8px, 2.7vw, 40px); }
.right { padding-left: clamp(8px, 2.9vw, 43px); }

h2 {
  font-size: clamp(14px, 3.86vw, 44px); line-height: 1.05;
  font-weight: 800; letter-spacing: -0.045em;
}
.sub { margin-top: clamp(10px, 1.8vw, 26px); font-size: clamp(11px, 1.75vw, 20px); line-height: 1.5; }

ul { list-style: none; margin-top: clamp(8px, 1.3vw, 19px); }
.right ul { margin-top: clamp(4px, .8vw, 12px); }
li {
  min-height: clamp(24px, 2.9vw, 43px);
  display: flex; align-items: center; gap: clamp(4px, .7vw, 10px);
  padding-left: clamp(2px, .7vw, 10px);
  font-size: clamp(11px, 1.75vw, 20px); line-height: 1.25;
}
svg { width: clamp(10px, 1.2vw, 18px); height: clamp(10px, 1.2vw, 18px); flex-shrink: 0; }
svg path { fill: none; stroke: #000; stroke-width: 1.4; }
</style>
