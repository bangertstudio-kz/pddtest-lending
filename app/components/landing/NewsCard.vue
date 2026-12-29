<script setup lang="ts">
import type { NewsCard } from '~/composables/useNews'

defineProps<{ item: NewsCard; country: NewsCountry; big?: boolean; plain?: boolean }>()
</script>

<template>
  <NuxtLink :to="`/news/${country}/${item.slug}`" class="card" :class="{ big }" :prefetch="false">
    <img :src="item.cover_url" alt="" width="1200" height="675" :loading="big ? 'eager' : 'lazy'" />
    <span class="text">
      <time :datetime="item.published_at">{{ newsDate(item.published_at, country) }}</time>
      <component :is="plain ? 'h3' : 'h2'">{{ item.title }}</component>
      <span v-if="!plain" class="lead">{{ item.lead }}</span>
    </span>
  </NuxtLink>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--card);
  color: var(--ink);
  text-decoration: none;
  transition: background 0.2s;
}
.card:hover {
  background: var(--card-2);
  color: var(--ink);
}
img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
.text {
  display: block;
  padding: 22px 24px 26px;
}
time {
  color: var(--mut);
  font-size: 14px;
}
h2,
h3 {
  margin-top: 6px;
  font-family: var(--font);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.28;
}
.lead {
  display: block;
  margin-top: 8px;
  color: #a0a8b8;
  line-height: 1.5;
}
@media (min-width: 860px) {
  .big {
    flex-direction: row;
    border-radius: 28px;
  }
  .big img {
    flex: 1.4 1 0;
    width: 0;
  }
  .big .text {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    justify-content: center;
    padding: 40px;
  }
  .big h2 {
    margin: 10px 0 6px;
    font-size: clamp(26px, 2.4vw, 34px);
    line-height: 1.18;
  }
  .big .lead {
    font-size: 18px;
  }
}
</style>
