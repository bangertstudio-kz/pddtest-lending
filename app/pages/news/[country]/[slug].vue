<script setup lang="ts">
definePageMeta({ validate: (route) => isNewsCountry(route.params.country) })

const { params, path } = useRoute()
const code = params.country as NewsCountry
const country = newsCountries[code]
const { data, error } = await useAsyncData(`news-${code}-${params.slug}`, async () => {
  const all = await fetchNews(code)
  const news = all.find((n) => n.slug === params.slug)
  return { news, more: all.filter((n) => n !== news).slice(0, 3).map(toCard) }
})
if (error.value) throw createError({ statusCode: 503, message: 'Новость не загрузилась', fatal: true })
if (!data.value?.news) throw createError({ statusCode: 404, message: 'Такой новости нет', fatal: true })

const { news, more } = data.value as { news: News; more: NewsCard[] }
const blocks = newsBlocks(news.body)
const source = news.source_url ? new URL(news.source_url).hostname.replace(/^www\./, '') : ''
const sourceNames: Record<string, string> = { 'gov.kz': 'МВД Казахстана, gov.kz', 'xn--90adear.xn--p1ai': 'Госавтоинспекция' }

useSeoMeta({
  title: news.title,
  ogTitle: news.title,
  description: newsLead(news.body),
  ogDescription: newsLead(news.body),
  ogType: 'article',
  ogImage: news.cover_url,
  articlePublishedTime: news.published_at,
  twitterCard: 'summary_large_image',
})
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: news.title,
        image: [news.cover_url],
        datePublished: news.published_at,
        mainEntityOfPage: `https://testpdds.kz${path}`,
        author: { '@type': 'Organization', name: 'ПДД Тесты', url: 'https://testpdds.kz' },
        publisher: { '@type': 'Organization', name: 'ПДД Тесты', url: 'https://testpdds.kz' },
      }).replace(/</g, '\\u003c'),
    },
  ],
})
</script>

<template>
  <div>
    <LandingHeader />
    <main class="wrap page">
      <article>
        <NuxtLink :to="`/news/${code}`" class="crumb">Новости / {{ country.name }}</NuxtLink>
        <img :src="news.cover_url" alt="" width="1200" height="675" />
        <time :datetime="news.published_at">{{ newsDate(news.published_at, code, true) }}</time>
        <h1>{{ news.title }}</h1>
        <div class="body">
          <template v-for="(b, i) in blocks" :key="i">
            <ul v-if="b.kind === 'ul'"><li v-for="(item, j) in b.items" :key="j">{{ item }}</li></ul>
            <component :is="b.kind" v-else>{{ b.text }}</component>
          </template>
        </div>
        <p v-if="source" class="source">
          Источник: <a :href="news.source_url" target="_blank" rel="noopener">{{ sourceNames[source] ?? source }}</a>
        </p>
      </article>
      <section v-if="more.length" class="more">
        <h2>Ещё новости</h2>
        <div class="grid"><LandingNewsCard v-for="n in more" :key="n.slug" :item="n" :country="code" plain /></div>
      </section>
    </main>
    <LandingFooter />
  </div>
</template>

<style scoped>
.page {
  padding-top: 48px;
  padding-bottom: 80px;
}
article {
  max-width: 820px;
  margin: 0 auto;
}
.crumb {
  display: inline-block;
  padding: 8px 0;
  font-size: 15px;
}
img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 420px;
  aspect-ratio: 16 / 9;
  margin: 16px 0 32px;
  border-radius: 28px;
  object-fit: cover;
}
time {
  color: var(--mut);
  font-size: 15px;
}
h1 {
  margin: 10px 0 24px;
  font-size: clamp(26px, 3.2vw, 44px);
  font-weight: 800;
  line-height: 1.12;
  overflow-wrap: break-word;
}
.body {
  font-size: 19px;
  line-height: 1.65;
}
.body p {
  margin-top: 20px;
  white-space: pre-line;
}
.body > :first-child {
  margin-top: 0;
}
.body h2 {
  margin: 36px 0 12px;
  font-family: var(--font);
  font-size: 26px;
  font-weight: 600;
  line-height: 1.25;
}
.body ul {
  margin: 12px 0 0;
  padding-left: 22px;
}
.source {
  margin-top: 32px;
  color: #a0a8b8;
}
.more {
  margin-top: 72px;
}
.more > h2 {
  margin-bottom: 24px;
  font-family: var(--font);
  font-size: 26px;
  font-weight: 600;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 24px;
}
</style>
