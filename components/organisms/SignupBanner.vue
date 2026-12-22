<script setup lang="ts">
// Organism: misafirlere gösterilen alt kayıt bandı (web player düzeni).
const auth = useAuthStore()
</script>

<template>
  <NuxtLink v-if="!auth.user" to="/kayit" class="sb">
    <div>
      <p class="sb__title">Spotify Mağaza önizlemesi</p>
      <p class="sb__text">Favorilerini kaydetmek, sipariş vermek ve siparişlerini takip etmek için ücretsiz hesap oluştur.</p>
    </div>
    <span class="sb__btn">Ücretsiz kaydol</span>
  </NuxtLink>
</template>

<style scoped>
.sb {
  margin: 0 8px 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 11px 24px 9px 16px;
  border-radius: 4px;
  background: linear-gradient(90deg, #af2896, #509bf5);
}
.sb__title {
  font-size: 14px;
  font-weight: 700;
}
.sb__text {
  font-size: 16px;
}
.sb__btn {
  flex: none;
  padding: 14px 32px;
  border-radius: var(--radius-pill);
  background: #fff;
  color: #000;
  font-weight: 700;
  transition: transform 0.15s;
}
.sb:hover .sb__btn {
  transform: scale(1.04);
}
@media (max-width: 767px) {
  .sb {
    display: none;
  }
}
</style>
