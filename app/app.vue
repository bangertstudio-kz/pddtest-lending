<script setup lang="ts">
const route = useRoute()
useHead({
  link: [{ rel: 'canonical', href: () => `https://testpdds.kz${route.path.replace(/(.)\/$/, '$1')}` }],
})
</script>

<template>
  <NuxtPage />
</template>
