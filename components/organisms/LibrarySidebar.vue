<script setup lang="ts">
// Organism: web player sol paneli ("Kitaplığın"). Girişliyse favori ürünleri listeler.
import type { ProductList } from '~/types'

const auth = useAuthStore()
const favorites = useFavoritesStore()
const api = useApi()
const { requireLogin } = useAuth()
const filter = ref<'all' | 'fiziksel' | 'dijital'>('all')

// Favori ürünlerin ayrıntıları (yalnızca tarayıcıda, favori listesi değişince)
const { data, pending } = useAsyncData(
  'library-favorites',
  () => (favorites.ids.length ? api<ProductList>('/api/products', { ids: favorites.ids.join(','), limit: 60 }) : Promise.resolve(null)),
  { server: false, watch: [() => favorites.ids.join(',')] },
)
const items = computed(() => {
  const list = data.value?.items ?? []
  const order = new Map(favorites.ids.map((id, i) => [id, i]))
  return list
    .filter((p) => filter.value === 'all' || (filter.value === 'dijital') === p.isDigital)
    .sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0))
})
const legal = [
  { to: '/kullanim-kosullari', label: 'Yasal' },
  { to: '/gizlilik', label: 'Gizlilik' },
  { to: '/iade-kosullari', label: 'İade koşulları' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/iletisim', label: 'İletişim' },
]
</script>

<template>
  <aside class="lib" aria-label="Kitaplığın">
    <header class="lib__head">
      <NuxtLink to="/hesabim/favoriler" class="lib__title" title="Kitaplığın">
        <AtomsIcon name="library" />
        <span class="lib__text">Kitaplığın</span>
      </NuxtLink>
      <AtomsButton variant="dark" size="sm" class="lib__create lib__text" to="/magaza"><AtomsIcon name="plus" :size="16" /> Keşfet</AtomsButton>
    </header>

    <div v-if="auth.user && favorites.ids.length" class="lib__chips lib__text" role="group" aria-label="Kitaplık filtresi">
      <button v-for="f in [{ id: 'all', l: 'Tümü' }, { id: 'fiziksel', l: 'Fiziksel' }, { id: 'dijital', l: 'Dijital' }] as const" :key="f.id" type="button" :class="{ 'is-on': filter === f.id }" :aria-pressed="filter === f.id" @click="filter = f.id">
        {{ f.l }}
      </button>
    </div>

    <div class="lib__scroll">
      <template v-if="!auth.user || !favorites.ids.length">
        <section class="lib__promo lib__text">
          <h3>Favorilerini burada topla</h3>
          <p>Beğendiğin plakları, merch ürünlerini ve sesli kitapları kalp simgesiyle kaydet.</p>
          <AtomsButton v-if="!auth.user" variant="white" size="sm" @click="requireLogin('Favorilerini kaydetmek için giriş yap.')">Oturum aç</AtomsButton>
          <AtomsButton v-else variant="white" size="sm" to="/magaza">Mağazaya göz at</AtomsButton>
        </section>
        <section class="lib__promo lib__text">
          <h3>Sesli kitaplara göz atalım</h3>
          <p>Yolda, sporda ya da uyumadan önce dinleyebileceğin yüzlerce saatlik içerik.</p>
          <AtomsButton variant="white" size="sm" to="/magaza/kategori/sesli-kitap">Sesli kitaplara göz at</AtomsButton>
        </section>
      </template>
      <div v-else-if="pending && !items.length" class="lib__loading"><AtomsSpinner :size="24" /></div>
      <ul v-else class="lib__list">
        <li v-for="p in items" :key="p.id">
          <NuxtLink :to="`/magaza/urun/${p.id}`" class="lib__item" :title="p.title">
            <AtomsImage :src="p.images[0] ?? ''" :alt="p.title" class="lib__thumb" />
            <span class="lib__meta lib__text">
              <strong>{{ p.title }}</strong>
              <small>{{ p.categoryName }} · {{ p.brandName }}</small>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <footer class="lib__legal lib__text">
      <nav aria-label="Yasal bağlantılar">
        <NuxtLink v-for="l in legal" :key="l.to" :to="l.to">{{ l.label }}</NuxtLink>
      </nav>
      <button type="button" class="lib__lang"><AtomsIcon name="globe" :size="16" /> Türkçe</button>
    </footer>
  </aside>
</template>

<style scoped>
.lib {
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}
.lib__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 16px 16px 8px 20px;
}
.lib__title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  color: var(--text-sub);
  transition: color 0.15s;
}
.lib__title:hover {
  color: var(--text);
}
.lib__create {
  padding: 0 14px;
}
.lib__chips {
  display: flex;
  gap: 8px;
  padding: 8px 16px;
}
.lib__chips button {
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  font-size: 14px;
}
.lib__chips button.is-on {
  background: var(--text);
  color: var(--bg);
}
.lib__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 8px;
}
.lib__promo {
  padding: 16px 20px;
  margin: 8px 0 16px;
  border-radius: var(--radius);
  background: var(--bg-elevated);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}
.lib__promo h3 {
  font-size: 16px;
}
.lib__promo p {
  font-size: 14px;
  margin-bottom: 12px;
}
.lib__loading {
  display: grid;
  place-items: center;
  padding: 24px;
}
.lib__list {
  list-style: none;
}
.lib__item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: var(--radius-xs);
}
.lib__item:hover {
  background: var(--bg-elevated);
}
.lib__thumb {
  width: 48px;
  flex: none;
}
.lib__meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.lib__meta strong {
  font-weight: 400;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lib__meta small {
  font-size: 13px;
  color: var(--text-sub);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lib__legal {
  padding: 16px 24px 24px;
}
.lib__legal nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0 16px;
  font-size: 11px;
  color: var(--text-sub);
}
/* Dokunma alanı en az 24 px yükseklikte (erişilebilirlik); görünüm aynı kalır */
.lib__legal nav a {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
}
.lib__legal a:hover {
  color: var(--text);
  text-decoration: underline;
}
.lib__lang {
  margin-top: 24px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 14px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--line-strong);
  font-weight: 700;
  font-size: 14px;
}
.lib__lang:hover {
  border-color: var(--text);
}
/* Tablet: daraltılmış kitaplık (yalnızca ikon ve küçük resimler) */
@media (max-width: 1199px) {
  .lib__text {
    display: none !important;
  }
  .lib__head {
    justify-content: center;
    padding: 16px 0 8px;
  }
  .lib__item {
    justify-content: center;
  }
}
</style>
