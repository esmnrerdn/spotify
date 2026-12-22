<script setup lang="ts">
defineProps<{ trial: string; price: string; ctaTo: string }>()
</script>

<template>
  <section class="cta">
    <div class="bg"><AtomsWaveBackdrop tone="green" /></div>

    <div class="inner">
      <div class="btns">
        <NuxtLink :to="ctaTo" class="b b-green">Premium'u edin</NuxtLink>
        <NuxtLink to="/" class="b b-ghost">Tüm planları görüntüle</NuxtLink>
      </div>
      <p class="legal">
        {{ trial }}, sonra ayda {{ price }}. Sadece Premium'u daha önce denememiş kişiler tekliften yararlanabilir.
        <NuxtLink to="/kullanim-kosullari">Koşullar geçerlidir.</NuxtLink><br />
        Teklif 31 Aralık 2026 tarihinde sona erecek.
      </p>
    </div>

    <div class="pause-row"><AtomsPauseButton /></div>
  </section>
</template>

<style scoped>
.cta { position: relative; background: #0a0a0a; color: #fff; padding: clamp(36px, 7vw, 100px) 20px max(96px, 7vw); display: flex; flex-direction: column; }
.bg { position: absolute; inset: 0; overflow: hidden; opacity: .75; }
.inner { position: relative; z-index: 2; text-align: center; }

.btns { display: flex; justify-content: center; gap: clamp(8px, 1.2vw, 16px); flex-wrap: nowrap; }
.b {
  display: inline-flex; align-items: center; justify-content: center; white-space: nowrap;
  height: clamp(36px, 3.3vw, 48px); padding: 0 clamp(14px, 2.2vw, 32px);
  border-radius: 999px; font-weight: 800; font-size: clamp(12px, 1.2vw, 17px);
  transition: transform .15s ease, background .15s;
}
.b:hover { transform: scale(1.06); }
.b-green { background: #1ED760; color: #000; }
.b-ghost { background: #000; color: #fff; border: 1px solid #fff; }

.legal { max-width: 560px; margin: clamp(16px, 2vw, 28px) auto 0; font-size: clamp(10px, .9vw, 13px); line-height: 1.55; color: #b3b3b3; }
.legal a { color: #b3b3b3; text-decoration: underline; }

.pause-row { position: sticky; bottom: 24px; height: 0; margin-top: auto; z-index: 3; display: flex; justify-content: flex-end; padding-right: 4px; }
.pause-row > * { transform: translateY(-48px); }
</style>
