import { loadNews } from '../../../lib/news-feed'

export async function GET() {
  const data = await loadNews(fetch,process.env.TV2_RSS_URL)
  if (!data.articles.length) return Response.json({error:'News unavailable'}, {status:503})
  return Response.json(data)
}
