import { newsCountries, type News } from '../../app/utils/news'

// Every page of the site, the news as the API has them now. An API that is
// down fails the request: a map without the news would tell Google they are gone.
export default defineEventHandler(async (event) => {
  const news = await Promise.all(
    Object.keys(newsCountries).map(async (code) => {
      const list = await $fetch<News[]>(`/api/news/${code}`)
      return [
        { path: `/news/${code}`, date: list[0]?.published_at },
        ...list.map((n) => ({ path: `/news/${code}/${n.slug}`, date: n.published_at })),
      ]
    }),
  )
  const pages = [{ path: '/', date: undefined }, { path: '/offer', date: undefined }, { path: '/privacy', date: undefined }, ...news.flat()]
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>https://testpdds.kz${p.path}</loc>${p.date ? `<lastmod>${p.date}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
})
