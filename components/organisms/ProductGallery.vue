<script setup lang="ts">
// Organism: ürün galerisi (büyük görsel + küçük resimler, ok tuşlarıyla gezinme).
const props = defineProps<{ images: string[]; title: string }>()
const active = ref(0)
const current = computed(() => props.images[active.value] ?? '')
function go(delta: number) {
  const n = props.images.length
  if (n) active.value = (active.value + delta + n) % n
}
</script>

<template>
  <div class="gal" tabindex="0" aria-label="Ürün görselleri" @keydown.left.prevent="go(-1)" @keydown.right.prevent="go(1)">
    <div class="gal__main">
      <AtomsImage :src="current" :alt="`${title} — görsel ${active + 1}`" rounded="md" shadow eager />
      <template v-if="images.length > 1">
        <button type="button" class="gal__nav gal__nav--l" aria-label="Önceki görsel" @click="go(-1)"><AtomsIcon name="chevron-left" :size="20" /></button>
        <button type="button" class="gal__nav gal__nav--r" aria-label="Sonraki görsel" @click="go(1)"><AtomsIcon name="chevron-right" :size="20" /></button>
      </template>
    </div>
    <div v-if="images.length > 1" class="gal__thumbs">
      <button
        v-for="(img, i) in images"
        :key="img"
        type="button"
        class="gal__thumb"
        :class="{ 'is-active': i === active }"
        :aria-label="`${i + 1}. görseli göster`"
        :aria-current="i === active"
        @click="active = i"
      >
        <AtomsImage :src="img" :alt="''" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.gal {
  outline: none;
}
.gal__main {
  position: relative;
}
.gal__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.55);
  opacity: 0;
  transition: opacity 0.2s;
}
.gal:hover .gal__nav,
.gal:focus-within .gal__nav {
  opacity: 1;
}
.gal__nav--l {
  left: 12px;
}
.gal__nav--r {
  right: 12px;
}
.gal__thumbs {
  display: flex;
  gap: 10px;
  margin-top: 12px;
}
.gal__thumb {
  width: 72px;
  border-radius: var(--radius-xs);
  overflow: hidden;
  opacity: 0.6;
  outline: 2px solid transparent;
  transition: opacity 0.15s;
}
.gal__thumb:hover,
.gal__thumb.is-active {
  opacity: 1;
}
.gal__thumb.is-active {
  outline-color: var(--text);
}
@media (hover: none) {
  .gal__nav {
    opacity: 1;
  }
}
</style>
