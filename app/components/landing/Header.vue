<script setup lang="ts">
import { nav, visitorCountry } from '~/data/landing'

// A reader in Russia starts with Russia's news; everyone else with Kazakhstan's.
const news = ref('/news/kz')
onMounted(() => {
  if (visitorCountry() === 'RU') news.value = '/news/ru'
})
</script>

<template>
  <header class="header">
    <div class="wrap bar">
      <NuxtLink to="/" class="logo">
        <img src="/icon.png" alt="" width="36" height="36" />
        <span>ПДД Тесты</span>
      </NuxtLink>
      <nav class="nav" aria-label="Разделы">
        <NuxtLink v-for="n in nav" :key="n.href" :to="n.href">{{ n.label }}</NuxtLink>
        <NuxtLink :to="news" :class="{ on: $route.path.startsWith('/news') }">Новости</NuxtLink>
      </nav>
      <!-- The web app: the same account as on the phone. -->
      <a href="https://app.testpdds.kz" class="signin">Войти</a>
      <NuxtLink to="/#download" class="btn small">Скачать</NuxtLink>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg) 80%, transparent);
  backdrop-filter: blur(16px);
}
.bar {
  display: flex;
  align-items: center;
  gap: 32px;
  height: 72px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--ink);
  font-family: var(--display);
  font-size: 17px;
  font-weight: 700;
  text-decoration: none;
}
.logo img {
  border-radius: 9px;
}
.nav {
  display: flex;
  gap: 32px;
  margin-left: auto;
}
.nav a {
  color: var(--mut);
  font-size: 15px;
  text-decoration: none;
  transition: color 0.2s;
}
.nav a:hover,
.nav a.on {
  color: var(--ink);
}
.signin {
  margin-right: -16px;
  padding: 10px 4px;
  color: var(--ink);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}
.signin:hover {
  color: var(--acc);
}
.small {
  padding: 10px 20px;
  font-size: 15px;
}
@media (max-width: 760px) {
  .nav {
    display: none;
  }
  .signin {
    margin-left: auto;
  }
}
</style>
