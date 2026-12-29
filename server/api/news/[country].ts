import { isNewsCountry, newsCountries, type News } from '../../../app/utils/news'

// The pages and the sitemap read the news here and not from the app's API: it
// limits requests per address, and a search robot opening every page would hit that.
export default defineCachedEventHandler(
  async (event) => {
    const code = getRouterParam(event, 'country')
    if (!isNewsCountry(code)) throw createError({ statusCode: 404 })
    const api = useRuntimeConfig(event).public.apiBase
    const list = await $fetch<News[]>('/v1/content/news', {
      baseURL: api,
      query: { country_id: newsCountries[code].id },
      retry: 3,
      retryDelay: 1000,
    })
    return list.map((n) => ({ ...n, cover_url: api + n.cover_url }))
  },
  { maxAge: 60, swr: false, getKey: (event) => getRouterParam(event, 'country') ?? '' },
)
