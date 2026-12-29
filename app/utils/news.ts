// News the admin publishes per country. The backend's countries are fixed: 1 is Kazakhstan, 2 is Russia.
export const newsCountries = {
  kz: { id: 1, name: 'Казахстан', title: 'Новости ПДД Казахстана', zone: 'Asia/Almaty' },
  ru: { id: 2, name: 'Россия', title: 'Новости ПДД России', zone: 'Europe/Moscow' },
} as const
export type NewsCountry = keyof typeof newsCountries
export const isNewsCountry = (code: unknown): code is NewsCountry => code === 'kz' || code === 'ru'

export interface News {
  slug: string
  title: string
  body: string
  source_url: string
  cover_url: string
  published_at: string
}

/** «29 декабря», with the year when it is not this one or when asked. */
export function newsDate(iso: string, code: NewsCountry, year = false) {
  const date = new Date(iso)
  const timeZone = newsCountries[code].zone
  const old = date.getFullYear() !== new Date().getFullYear()
  return date
    .toLocaleDateString('ru', { day: 'numeric', month: 'long', year: year || old ? 'numeric' : undefined, timeZone })
    .replace(/\s*г\.$/, '')
}

export type NewsBlock = { kind: 'p' | 'h2'; text: string } | { kind: 'ul'; items: string[] }

/** The body as the admin previews it: an empty line parts paragraphs, «- » is a list, the line right above a list is its heading. */
export function newsBlocks(body: string): NewsBlock[] {
  const out: NewsBlock[] = []
  for (const part of body.trim().split(/\n\s*\n/)) {
    let words: string[] = []
    let items: string[] | null = null
    const flush = () => {
      if (words.length) out.push({ kind: 'p', text: words.join('\n') })
      words = []
    }
    for (const line of part.split('\n')) {
      if (!line.startsWith('- ')) {
        items = null
        words.push(line)
        continue
      }
      if (!items) {
        const heading = words.pop()
        flush()
        if (heading) out.push({ kind: 'h2', text: heading.replace(/:$/, '') })
        out.push({ kind: 'ul', items: (items = []) })
      }
      items.push(line.slice(2))
    }
    flush()
  }
  return out
}

/** The first paragraph, cut at a word for the search results. */
export function newsLead(body: string, max = 160) {
  const text = body.trim().split('\n')[0]!.replace(/^- /, '')
  return text.length <= max ? text : `${text.slice(0, max).replace(/\s+\S*$/, '')}…`
}
