<script setup lang="ts">
// Organism: hesap sayfalarının yan menüsü.
const auth = useAuthStore()
const { logout } = useAuth()
const { $dataMode } = useNuxtApp()
const { theme, toggleTheme } = useTheme()
const links = [
  { to: '/hesabim', label: 'Profilim', icon: 'user' as const, exact: true },
  { to: '/hesabim/siparisler', label: 'Siparişlerim', icon: 'box' as const, exact: false },
  { to: '/hesabim/adresler', label: 'Adreslerim', icon: 'pin' as const, exact: false },
  { to: '/hesabim/favoriler', label: 'Favorilerim', icon: 'heart' as const, exact: false },
  { to: '/hesabim/yorumlar', label: 'Yorumlarım', icon: 'star' as const, exact: false },
]
</script>

<template>
  <nav class="am" aria-label="Hesap menüsü">
    <div v-if="auth.user" class="am__who">
      <AtomsAvatar :name="auth.user.displayName || auth.user.email" :size="48" />
      <div>
        <strong>{{ auth.user.displayName }}</strong>
        <span>{{ auth.user.email }}</span>
      </div>
    </div>
    <NuxtLink
      v-for="l in links"
      :key="l.to"
      :to="l.to"
      class="am__link"
      :exact-active-class="l.exact ? 'is-active' : ''"
      :active-class="l.exact ? '' : 'is-active'"
    >
      <AtomsIcon :name="l.icon" :size="20" />{{ l.label }}
    </NuxtLink>
    <button type="button" class="am__link" @click="toggleTheme"><AtomsIcon name="eye" :size="20" />{{ theme === 'dark' ? 'Açık tema' : 'Koyu tema' }}</button>
    <button type="button" class="am__link" @click="logout"><AtomsIcon name="logout" :size="20" />Oturumu kapat</button>
    <p v-if="$dataMode === 'demo'" class="am__demo">
      <AtomsIcon name="info" :size="16" />
      Demo modu: veriler yalnızca bu tarayıcıda saklanıyor. Firebase için README’deki adımları izle.
    </p>
  </nav>
</template>

<style scoped>
.am {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.am__who {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px 20px;
}
.am__who div {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.am__who span {
  font-size: 13px;
  color: var(--text-sub);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.am__link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: var(--radius-sm);
  font-weight: 700;
  color: var(--text-sub);
  text-align: left;
}
.am__link:hover {
  color: var(--text);
  background: var(--bg-elevated);
}
.am__link.is-active {
  color: var(--text);
  background: var(--bg-highlight);
}
.am__demo {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  padding: 12px;
  border-radius: var(--radius-sm);
  background: rgba(61, 145, 244, 0.15);
  color: #a9cdfa;
  font-size: 12px;
  line-height: 1.5;
}
@media (max-width: 1023px) {
  .am {
    flex-direction: row;
    overflow-x: auto;
    gap: 8px;
    padding-bottom: 8px;
  }
  .am__who,
  .am__demo {
    display: none;
  }
  .am__link {
    flex: none;
    padding: 8px 14px;
    border-radius: var(--radius-pill);
    background: var(--bg-elevated);
    font-size: 14px;
  }
}
</style>
