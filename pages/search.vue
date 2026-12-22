<script setup lang="ts">
// Ara (CSR): şarkı, sanatçı veya çalma listesi arar; aramadan önce türler listelenir.
definePageMeta({ layout: 'musicapp' })
usePageSeo({ title: 'Ara', description: 'Şarkı, sanatçı veya çalma listesi ara.' })
const { data } = await useMusic()
const route = useRoute()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

const q = computed(() => query.value.trim().toLowerCase())
const foundSongs = computed(() =>
  q.value ? (data.value?.songs ?? []).filter((s) => [s.title, s.artist, s.album].some((t) => t.toLowerCase().includes(q.value))) : [],
)
const foundPlaylists = computed(() => (q.value ? (data.value?.playlists ?? []).filter((p) => p.name.toLowerCase().includes(q.value)) : []))
const genres = computed(() => data.value?.genres ?? [])
</script>

<template>
  <div>
  <h1>Ara</h1>
  <input
    v-model="query"
    class="search"
    type="text"
    placeholder="Şarkı, sanatçı veya çalma listesi ara"
  />

  <template v-if="query.trim()">
    <p v-if="!foundSongs.length && !foundPlaylists.length" class="none">
      "{{ query }}" için sonuç bulunamadı.
    </p>

    <template v-if="foundSongs.length">
      <h2>Şarkılar</h2>
      <OrganismsMusicSongRow v-for="(s, i) in foundSongs" :key="s.id" :song="s" :index="i" :queue="foundSongs" />
    </template>

    <template v-if="foundPlaylists.length">
      <h2>Çalma listeleri</h2>
      <div class="grid">
        <MoleculesMusicPlaylistCard v-for="p in foundPlaylists" :key="p.id" :playlist="p" />
      </div>
    </template>
  </template>

  <template v-else>
    <h2>Hepsine göz at</h2>
    <div class="genres">
      <div
        v-for="g in genres"
        :key="g.name"
        class="genre"
        :style="{ background: gradient(g.colors) }"
      >
        {{ g.name }}
      </div>
    </div>
  </template>
</div>
</template>

<style scoped>
.search {
  width: 100%; max-width: 420px; padding: 12px 16px; border-radius: 24px;
  border: none; background: #fff; color: #000; outline: none;
}
.none { color: var(--muted); margin-top: 24px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
.genres { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
.genre { height: 110px; border-radius: 8px; padding: 14px; font-weight: 800; font-size: 1.2rem; }
</style>
