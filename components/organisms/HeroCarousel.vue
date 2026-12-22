<script setup lang="ts">
// Organism: büyük banner karuseli (6 sn'de bir otomatik geçer, üzerine gelince durur).
import type { Banner } from '~/types'

const props = defineProps<{ banners: Banner[] }>()
const index = ref(0)
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

function go(i: number) {
  const n = props.banners.length
  index.value = (i + n) % n
}
onMounted(() => {
  timer = setInterval(() => {
    if (!paused.value && props.banners.length > 1) go(index.value + 1)
  }, 6000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section v-if="banners.length" class="hero" aria-roledescription="karusel" aria-label="Öne çıkanlar" @mouseenter="paused = true" @mouseleave="paused = false">
    <div class="hero__track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <article
        v-for="(b, i) in banners"
        :key="b.id"
        class="hero__slide"
        :style="{ backgroundColor: b.color, backgroundImage: `url(${b.image})` }"
        :aria-hidden="i !== index"
        aria-roledescription="slayt"
      >
        <div class="hero__content">
          <h2>{{ b.title }}</h2>
          <p>{{ b.subtitle }}</p>
          <AtomsButton :to="b.link" variant="white" :tabindex="i === index ? 0 : -1">{{ b.cta }}</AtomsButton>
        </div>
      </article>
    </div>
    <template v-if="banners.length > 1">
      <button type="button" class="hero__nav hero__nav--l" aria-label="Önceki" @click="go(index - 1)"><AtomsIcon name="chevron-left" :size="20" /></button>
      <button type="button" class="hero__nav hero__nav--r" aria-label="Sonraki" @click="go(index + 1)"><AtomsIcon name="chevron-right" :size="20" /></button>
      <div class="hero__dots">
        <button
          v-for="(b, i) in banners"
          :key="b.id"
          type="button"
          :class="{ 'is-on': i === index }"
          :aria-label="`${i + 1}. slayt`"
          :aria-current="i === index"
          @click="go(i)"
        />
      </div>
    </template>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  color: #fff; /* görselin üstünde: temadan bağımsız beyaz */
  overflow: hidden;
  border-radius: var(--radius);
  margin: 0 12px 32px;
}
.hero :deep(.btn--white) {
  background: #fff;
  color: #000;
}
.hero__track {
  display: flex;
  transition: transform 0.5s ease;
}
.hero__slide {
  flex: 0 0 100%;
  min-height: 300px;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
}
.hero__content {
  width: 100%;
  padding: 40px;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0) 75%);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.hero__content h2 {
  font-size: clamp(28px, 4vw, 48px);
  letter-spacing: -0.03em;
  line-height: 1.05;
  max-width: 620px;
}
.hero__content p {
  max-width: 520px;
  color: rgba(255, 255, 255, 0.85);
}
.hero__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  transition: opacity 0.2s;
}
.hero:hover .hero__nav,
.hero__nav:focus-visible {
  opacity: 1;
}
.hero__nav--l {
  left: 12px;
}
.hero__nav--r {
  right: 12px;
}
.hero__dots {
  position: absolute;
  right: 20px;
  bottom: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
}
/* Dokunma alanı en az 24×24 px olsun (erişilebilirlik); görünen nokta küçük kalır */
.hero__dots button::before {
  content: '';
  position: absolute;
  inset: -8px;
}
.hero__dots button {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.4);
  transition: width 0.2s, background-color 0.2s;
}
.hero__dots button.is-on {
  width: 22px;
  background: #fff;
}
@media (max-width: 767px) {
  .hero__slide {
    min-height: 240px;
  }
  .hero__content {
    padding: 24px;
  }
}
</style>
