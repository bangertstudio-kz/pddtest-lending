<script setup lang="ts">
definePageMeta({ validate: (route) => isNewsCountry(route.params.country) })

const code = useRoute().params.country as NewsCountry
const country = newsCountries[code]
// ponytail: every piece on one page, pictures load on scroll; split into pages past a few hundred.
const { data: news, error } = await useAsyncData(`news-${code}`, async () => (await fetchNews(code)).map(toCard))
if (error.value) throw createError({ statusCode: 503, message: 'Новости не загрузились', fatal: true })

const description = `Изменения в ПДД, штрафы, права и безопасность на дорогах: новости для водителей. ${country.name}.`
useSeoMeta({
  title: country.title,
  ogTitle: country.title,
  description,
  ogDescription: description,
  ogImage: () => news.value?.[0]?.cover_url,
})
</script>

<template>
  <div>
    <LandingHeader />
    <main class="wrap page">
      <div class="head">
        <h1>{{ country.title }}</h1>
        <nav aria-label="Страна">
          <NuxtLink v-for="(c, key) in newsCountries" :key="key" :to="`/news/${key}`" class="chip">{{ c.name }}</NuxtLink>
        </nav>
      </div>
      <p v-if="!news?.length" class="none">Новостей пока нет</p>
      <div v-else class="grid">
        <LandingNewsCard v-for="(n, i) in news" :key="n.slug" :item="n" :country="code" :big="i === 0" :class="{ wide: i === 0 }" />
      </div>
    </main>
    <LandingFooter />
  </div>
</template>

<style scoped>
.page {
  padding-top: 48px;
  padding-bottom: 80px;
}
.head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 36px;
}
h1 {
  font-size: clamp(28px, 3vw, 42px);
  font-weight: 800;
}
.head nav {
  display: flex;
  gap: 8px;
}
.chip {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 22px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  color: #c3c9d6;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}
.chip[aria-current] {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--bg);
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 24px;
}
.wide {
  grid-column: 1 / -1;
}
.none {
  color: var(--mut);
}
</style>
