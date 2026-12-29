import type { News, NewsCountry } from '~/utils/news'

/** A country's news, newest first. */
export const fetchNews = (code: NewsCountry) => $fetch<News[]>(`/api/news/${code}`)

/** A card: everything but the text, which becomes its first lines. */
export const toCard = ({ body, slug, title, cover_url, published_at }: News) => ({
  slug, title, cover_url, published_at, lead: newsLead(body),
})
export type NewsCard = ReturnType<typeof toCard>
