<script setup lang="ts">
// İç içe yardım kategorileri. sidebar=true: makale sayfasının sağındaki kart görünümü.
import type { SupportCategory } from '~/types'

const props = withDefaults(defineProps<{
  categories: SupportCategory[]
  sidebar?: boolean
  openId?: string // başta açık kategori
  openGroupTitle?: string // başta açık alt başlık
  current?: string // şu an açık makale (vurgulanır)
}>(), { sidebar: false, openId: '', openGroupTitle: '', current: '' })

const openCat = ref<Record<string, boolean>>(props.openId ? { [props.openId]: true } : {})
const openGroup = ref<Record<string, boolean>>(props.openId && props.openGroupTitle ? { [props.openId + props.openGroupTitle]: true } : {})
const toggleCat = (id: string) => {
  openCat.value[id] = !openCat.value[id]
}
const toggleGroup = (key: string) => {
  openGroup.value[key] = !openGroup.value[key]
}
</script>

<template>
  <ul :class="['cats', { sidebar }]">
    <li v-for="c in categories" :key="c.id" class="cat">
      <button class="cat-btn" :aria-expanded="!!openCat[c.id]" @click="toggleCat(c.id)">
        <span v-if="!sidebar" class="ico" aria-hidden="true">
          <svg v-if="c.icon === 'card'" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></svg>
          <svg v-else-if="c.icon === 'user'" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>
          <svg v-else-if="c.icon === 'sliders'" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="17" r="2" /></svg>
          <svg v-else-if="c.icon === 'grid'" viewBox="0 0 24 24"><g stroke="none" fill="currentColor"><circle cx="6" cy="6" r="1.6" /><circle cx="12" cy="6" r="1.6" /><circle cx="18" cy="6" r="1.6" /><circle cx="6" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="18" cy="12" r="1.6" /><circle cx="6" cy="18" r="1.6" /><circle cx="12" cy="18" r="1.6" /><circle cx="18" cy="18" r="1.6" /></g></svg>
          <svg v-else-if="c.icon === 'devices'" viewBox="0 0 24 24"><rect x="3" y="4" width="14" height="12" rx="1.5" /><rect x="13" y="9" width="8" height="11" rx="1.5" /><path d="M7 20h5" /></svg>
          <svg v-else viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
        </span>
        <span class="cat-title">{{ c.title }}</span>
        <svg class="chev" :class="{ up: openCat[c.id] }" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="#b3b3b3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>

      <ul v-if="openCat[c.id] && c.links" class="links">
        <li v-for="l in c.links" :key="l"><NuxtLink :to="supportHref(l)" :class="{ cur: l === current }">{{ l }}</NuxtLink></li>
      </ul>
      <div v-else-if="openCat[c.id]" class="groups">
        <div v-for="g in c.groups" :key="g.title" class="group">
          <button class="group-btn" :aria-expanded="!!openGroup[c.id + g.title]" @click="toggleGroup(c.id + g.title)">
            <span>{{ g.title }}</span>
            <svg class="chev" :class="{ up: openGroup[c.id + g.title] }" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="#b3b3b3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
          <ul v-if="openGroup[c.id + g.title]" class="articles">
            <li v-for="a in g.items" :key="a"><NuxtLink :to="supportHref(a)" :class="{ cur: a === current }">{{ a }}</NuxtLink></li>
          </ul>
        </div>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.cats { list-style: none; padding: 0; margin: 10px 0 0; }
.cat { border-bottom: 1px solid #3a3a3a; }
.cat-btn { width: 100%; display: flex; align-items: center; gap: 14px; padding: 0 22px; height: 69px; color: #fff; text-align: left; }
.ico { width: 18px; height: 18px; color: #1ED760; flex-shrink: 0; }
.ico svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.cat-title { flex: 1; font-weight: 700; font-size: 15px; }
.cat-btn:hover .cat-title { text-decoration: underline; }
.chev { flex-shrink: 0; transition: transform .2s; }
.chev.up { transform: rotate(180deg); }
.groups { border-top: 1px solid #3a3a3a; padding: 18px 0 14px; }
.group-btn { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0 22px 0 32px; height: 43px; color: #fff; font-weight: 700; font-size: 15px; text-align: left; }
.group-btn:hover span { text-decoration: underline; }
.articles { list-style: none; padding: 0 22px 6px 48px; margin: 0; }
.articles a { display: block; padding: 8px 0; color: #e0e0e0; font-size: 15px; }
.articles a:hover, .links a:hover { color: #fff; text-decoration: underline; }
.links { list-style: none; margin: 0; padding: 22px 22px 20px 44px; border-top: 1px solid #3a3a3a; }
.links a { display: block; padding: 10px 0; color: #fff; font-size: 16px; }
.cur { color: #fff !important; font-weight: 700; }

/* Makale sayfasındaki yan kart görünümü */
.sidebar { margin: 0; background: #1f1f1f; border-radius: 8px; overflow: hidden; }
.sidebar .cat:last-child { border-bottom: 0; }
.sidebar .cat-btn { padding: 0 24px; height: 68px; }
.sidebar .cat-title { font-size: 16px; }
.sidebar .groups { padding: 14px 0 10px; }
.sidebar .group-btn { padding: 0 24px 0 32px; font-size: 16px; }
.sidebar .articles { padding: 0 24px 8px 48px; }
.sidebar .articles a { font-size: 16px; padding: 8px 0; }
</style>
