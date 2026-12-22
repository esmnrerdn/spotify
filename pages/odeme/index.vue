<script setup lang="ts">
// /odeme → ilk adıma yönlendirilir (checkout-step middleware). Yönlendirme sırasında boş ekran yerine gösterge.
</script>

<template>
  <div class="redir"><AtomsSpinner /></div>
</template>

<style scoped>
.redir {
  display: grid;
  place-items: center;
  min-height: 240px;
}
</style>
