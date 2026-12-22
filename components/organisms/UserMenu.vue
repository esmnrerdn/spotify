<script setup lang="ts">
// Organism: oturum durumuna göre "Kaydol / Oturum aç" ya da kullanıcı menüsü.
const auth = useAuthStore()
const { logout } = useAuth()
const route = useRoute()
const open = ref(false)
const root = ref<HTMLElement | null>(null)

function onDocClick(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}
onMounted(() => {
  document.addEventListener('click', onDocClick)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick)
  document.removeEventListener('keydown', onKey)
})
watch(() => route.fullPath, () => (open.value = false))
// Spotify menüsündeki dışa açılan bağlantı simgesi (sabit SVG)
const extIcon = '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M1 2.75A.75.75 0 0 1 1.75 2H7v1.5H2.5v11h10.219V9h1.5v6.25a.75.75 0 0 1-.75.75H1.75a.75.75 0 0 1-.75-.75V2.75z"/><path d="M15 1v4.993a.75.75 0 1 1-1.5 0V3.56L8.78 8.28a.75.75 0 0 1-1.06-1.06l4.72-4.72h-2.433a.75.75 0 0 1 0-1.5H15z"/></svg>'
const loginHref = computed(() => (route.path === '/' || route.path.startsWith('/giris') ? '/giris' : `/giris?yonlendir=${encodeURIComponent(route.fullPath)}`))
</script>

<template>
  <div ref="root" class="um">
    <AtomsSkeleton v-if="!auth.ready" width="150px" height="40px" radius="500px" />
    <template v-else-if="!auth.user">
      <NuxtLink to="/kayit" class="um__signup">Kaydol</NuxtLink>
      <NuxtLink :to="loginHref" class="um__signup um__login">Oturum aç</NuxtLink>
    </template>
    <template v-else>
      <button type="button" class="um__avatar" :aria-expanded="open" aria-haspopup="menu" :title="auth.user.displayName" @click.stop="open = !open">
        <AtomsAvatar :name="auth.user.displayName || auth.user.email" :size="32" />
      </button>
      <Transition name="fade">
        <ul v-if="open" class="um__menu" role="menu">
          <li role="none"><NuxtLink role="menuitem" to="/hesabim">Hesap<span class="um__ext" aria-hidden="true" v-html="extIcon" /></NuxtLink></li>
          <li role="none"><NuxtLink role="menuitem" to="/hesabim">Profil</NuxtLink></li>
          <li role="none"><NuxtLink role="menuitem" to="/web-player">Son çalınanlar</NuxtLink></li>
          <li role="none"><NuxtLink role="menuitem" to="/premium/bireysel">Premium'a yükselt<span class="um__ext" aria-hidden="true" v-html="extIcon" /></NuxtLink></li>
          <li role="none"><NuxtLink role="menuitem" to="/destek">Destek<span class="um__ext" aria-hidden="true" v-html="extIcon" /></NuxtLink></li>
          <li role="none"><NuxtLink role="menuitem" to="/indir">İndir<span class="um__ext" aria-hidden="true" v-html="extIcon" /></NuxtLink></li>
          <li role="none"><NuxtLink role="menuitem" to="/hesabim">Ayarlar</NuxtLink></li>
          <li role="none" class="um__sep"><NuxtLink role="menuitem" to="/hesabim/siparisler">Siparişlerim</NuxtLink></li>
          <li role="none"><NuxtLink role="menuitem" to="/hesabim/favoriler">Favorilerim</NuxtLink></li>
          <li role="none"><NuxtLink role="menuitem" to="/hesabim/adresler">Adreslerim</NuxtLink></li>
          <li role="none" class="um__sep"><button type="button" role="menuitem" @click="logout">Oturumu kapat</button></li>
        </ul>
      </Transition>
    </template>
  </div>
</template>

<style scoped>
.um {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
}
.um__signup {
  color: var(--text);
  font-weight: 700;
  padding: 8px 24px 8px 8px;
  transition: color 0.15s, transform 0.15s;
}
.um__signup:hover {
  color: var(--text);
  transform: scale(1.04);
}
.um__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--bg-elevated);
  transition: transform 0.15s;
}
.um__avatar:hover {
  transform: scale(1.04);
}
.um__menu {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 60;
  min-width: 220px;
  list-style: none;
  padding: 4px;
  border-radius: var(--radius-xs);
  background: var(--bg-elevated);
  box-shadow: var(--shadow);
}
.um__menu a,
.um__menu button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 12px 12px;
  font-size: 14px;
  border-radius: 2px;
  color: var(--text);
}
.um__menu a:hover,
.um__menu button:hover {
  background: var(--bg-highlight);
}
.um__who {
  display: flex;
  flex-direction: column;
  padding: 10px 12px;
  font-size: 13px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 4px;
}
.um__who span {
  color: var(--text-sub);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.um__ext {
  display: inline-flex;
  color: var(--text);
}
.um__sep {
  border-top: 1px solid var(--line);
  margin-top: 4px;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
@media (max-width: 767px) {
  .um__signup {
    display: none;
  }
  .um__login {
    display: inline;
    padding-right: 0;
    font-size: 14px;
  }
  .um :deep(.btn--md) {
    height: 36px;
    padding: 0 16px;
    font-size: 14px;
  }
  .um__avatar {
    width: 40px;
    height: 40px;
  }
}
</style>
