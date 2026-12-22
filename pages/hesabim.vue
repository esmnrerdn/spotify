<script setup lang="ts">
// Hesap alanının üst sayfası (CSR). Alt sayfalar (iç içe rota): profil, siparişler, adresler, favoriler, yorumlar.
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ robots: 'noindex' })
// Not: sayfa geçişi (transition) tek bir kök öğe ister, bu yüzden <NuxtPage> bir <div> içinde.
</script>

<template>
  <div>
    <NuxtPage />
  </div>
</template>
