<script setup lang="ts">
// Organism: web player üst çubuğu. Arama kutusu yazdıkça (gecikmeli) API'den öneri getirir.
import type { SearchSuggestion } from '~/types'

const route = useRoute()
const api = useApi()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const debounced = useDebouncedRef(query, 250)
const suggestions = ref<SearchSuggestion[]>([])
const focused = ref(false)
const active = ref(-1)
const showSuggestions = computed(() => focused.value && query.value.trim().length >= 2 && suggestions.value.length > 0)

watch(debounced, async (q) => {
  active.value = -1
  if (q.trim().length < 2) {
    suggestions.value = []
    return
  }
  try {
    suggestions.value = await api<SearchSuggestion[]>('/api/search/suggestions', { q: q.trim() })
  } catch {
    suggestions.value = []
  }
})
watch(() => route.query.q, (q) => {
  if (typeof q === 'string') query.value = q
})

function submit(value: string) {
  focused.value = false
  if (active.value >= 0 && suggestions.value[active.value]) return navigateTo(suggestions.value[active.value]!.link)
  return navigateTo({ path: '/ara', query: value ? { q: value } : {} })
}
function onKeydown(e: KeyboardEvent) {
  if (!showSuggestions.value) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    active.value = (active.value + 1) % suggestions.value.length
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    active.value = active.value <= 0 ? suggestions.value.length - 1 : active.value - 1
  } else if (e.key === 'Escape') {
    focused.value = false
  }
}
function onBlur() {
  // Öneriye tıklanabilsin diye kapanmayı biraz geciktir
  setTimeout(() => (focused.value = false), 150)
}
</script>

<template>
  <header class="tb">
    <div class="tb__left">
      <NuxtLink to="/magaza" class="tb__logo" aria-label="Mağaza ana sayfası"><AtomsLogo :size="32" /></NuxtLink>
      <NuxtLink to="/magaza" class="tb__home" aria-label="Mağaza ana sayfası" title="Ana sayfa">
        <AtomsIcon name="home" />
      </NuxtLink>
      <div class="tb__search">
        <MoleculesSearchBar v-model="query" @submit="submit" @focus="focused = true" @blur="onBlur" @keydown="onKeydown" />
        <ul v-if="showSuggestions" class="tb__suggest" role="listbox" aria-label="Arama önerileri">
          <li v-for="(s, i) in suggestions" :key="s.type + s.id" role="option" :aria-selected="i === active">
            <NuxtLink :to="s.link" class="tb__sitem" :class="{ 'is-active': i === active }" @mousedown.prevent @click="focused = false">
              <span class="tb__sthumb" :class="{ round: s.type === 'brand' }">
                <img v-if="s.image" :src="s.image" alt="" />
                <AtomsIcon v-else name="browse" :size="20" />
              </span>
              <span class="tb__stext">
                <strong>{{ s.label }}</strong>
                <small>{{ s.sublabel }}</small>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
    <nav class="tb__right" aria-label="Kullanıcı menüsü">
      <div class="tb__links">
        <NuxtLink to="/">Premium</NuxtLink>
        <NuxtLink to="/destek">Destek</NuxtLink>
        <NuxtLink to="/indir">İndir</NuxtLink>
      </div>
      <AtomsDivider vertical class="tb__div" />
      <OrganismsThemeToggle />
      <OrganismsCartButton />
      <OrganismsUserMenu />
    </nav>
  </header>
</template>

<style scoped>
.tb {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 8px 0 20px;
}
.tb__left {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}
.tb__logo {
  margin-right: 12px;
  flex: none;
}
.tb__home {
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--bg-elevated);
  display: grid;
  place-items: center;
  transition: transform 0.15s, background-color 0.15s;
}
.tb__home:hover {
  transform: scale(1.04);
  background: var(--bg-highlight);
}
.tb__search {
  position: relative;
  flex: 1;
  max-width: 474px;
  min-width: 0;
}
.tb__suggest {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + 8px);
  z-index: 70;
  list-style: none;
  padding: 8px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  box-shadow: var(--shadow-lg);
}
.tb__sitem {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: var(--radius-xs);
}
.tb__sitem:hover,
.tb__sitem.is-active {
  background: var(--bg-highlight);
}
.tb__sthumb {
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 4px;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--bg-highlight);
}
.tb__sthumb.round {
  border-radius: 50%;
}
.tb__sthumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.tb__stext {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.tb__stext strong {
  font-weight: 400;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tb__stext small {
  color: var(--text-sub);
  font-size: 13px;
}
.tb__right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}
.tb__links {
  display: flex;
  gap: 8px;
}
.tb__links a {
  font-weight: 700;
  color: var(--text-sub);
  padding: 0 4px;
  transition: color 0.15s, transform 0.15s;
}
.tb__links a:hover {
  color: var(--text);
  transform: scale(1.04);
}
.tb__div {
  margin: 0 12px;
}
@media (max-width: 1199px) {
  .tb__links,
  .tb__div {
    display: none;
  }
}
@media (max-width: 767px) {
  .tb {
    padding: 0 8px;
    height: 56px;
  }
  .tb__home {
    display: none;
  }
  .tb__logo {
    margin-right: 4px;
  }
}
</style>
