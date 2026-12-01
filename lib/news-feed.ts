import { newsSources } from './news-sources.ts'
import { parseRss, type Headline, type NewsData } from './rss.ts'

export async function loadNews(fetcher: typeof fetch = fetch, tv2Override?: string): Promise<NewsData> {
  const results = await Promise.allSettled(newsSources.map(async source => {
    const url = source.name==='TV 2' && tv2Override?.trim() ? tv2Override : source.feed
    const response = await fetcher(url, { next: { revalidate:300 }, signal:AbortSignal.timeout(6500) })
    if (!response.ok) throw new Error('RSS unavailable')
    const bytes = await response.arrayBuffer()
    if (bytes.byteLength>2_000_000) throw new Error('RSS response too large')
    const preamble = new TextDecoder().decode(bytes.slice(0,150))
    const charset = preamble.match(/encoding=["']([^"']+)/i)?.[1] ?? 'utf-8'
    const articles = parseRss(new TextDecoder(charset).decode(bytes),source.name)
      .filter(article=>source.hosts.includes(new URL(article.url).hostname))
      .sort((a,b)=>b.published.localeCompare(a.published)).slice(0,20)
    if (!articles.length) throw new Error('No usable headlines')
    return articles
  }))
  const entries = new Map<string,Headline>(), unavailable: string[] = []
  results.forEach((result,index)=>{
    if (result.status==='fulfilled') result.value.forEach(article=>entries.set(article.url,article))
    else unavailable.push(newsSources[index].name)
  })
  return {articles:[...entries.values()].sort((a,b)=>b.published.localeCompare(a.published)),unavailable}
}
