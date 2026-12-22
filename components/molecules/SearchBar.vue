<script setup lang="ts">
// Molecule: arama çubuğu (büyüteç + girdi + temizle + göz at). Sadece prop/emit ile çalışır.
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ placeholder?: string; browseTo?: string; autofocus?: boolean }>(), {
  placeholder: 'Ne satın almak istiyorsun?', browseTo: '/ara', autofocus: false,
})
const emit = defineEmits<{ submit: [value: string]; focus: []; blur: []; keydown: [e: KeyboardEvent] }>()
const input = ref<HTMLInputElement | null>(null)
defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <form class="search" role="search" @submit.prevent="emit('submit', model.trim())">
    <AtomsIcon name="search" class="search__icon" />
    <label class="sr-only" for="site-search">Mağazada ara</label>
    <input
      id="site-search"
      ref="input"
      v-model="model"
      class="search__input"
      type="search"
      :placeholder="placeholder"
      :autofocus="autofocus"
      autocomplete="off"
      enterkeyhint="search"
      @focus="emit('focus')"
      @blur="emit('blur')"
      @keydown="emit('keydown', $event)"
    />
    <button v-if="model" type="button" class="search__clear" aria-label="Aramayı temizle" @click="model = ''">
      <AtomsIcon name="close" :size="20" />
    </button>
    <span class="search__sep" aria-hidden="true" />
    <NuxtLink :to="browseTo" class="search__browse" aria-label="Göz at" title="Göz at">
      <AtomsIcon name="browse" />
    </NuxtLink>
  </form>
</template>

<style scoped>
.search {
  position: relative;
  display: flex;
  align-items: center;
  height: 48px;
  width: 100%;
  padding: 0 12px;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  border: 1px solid transparent;
  transition: background-color 0.15s, border-color 0.15s;
}
.search:hover {
  background: var(--bg-highlight);
  border-color: var(--line);
}
.search:focus-within {
  border: 2px solid var(--text);
}
.search__icon {
  color: var(--text-sub);
}
.search__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 12px;
  background: none;
  border: 0;
  outline: none;
  color: var(--text);
  font-size: 16px;
}
.search__input::placeholder {
  color: var(--text-sub);
}
.search__input::-webkit-search-cancel-button {
  display: none;
}
.search__clear {
  color: var(--text-sub);
  display: grid;
  margin-right: 8px;
}
.search__sep {
  width: 1px;
  height: 24px;
  background: var(--line-strong);
  margin-right: 12px;
}
.search__browse {
  color: var(--text-sub);
  display: grid;
  transition: color 0.15s, transform 0.15s;
}
.search__browse:hover {
  color: var(--text);
  transform: scale(1.04);
}
@media (max-width: 767px) {
  .search {
    height: 40px;
  }
  .search__sep,
  .search__browse {
    display: none;
  }
}
</style>
