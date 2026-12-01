import assert from 'node:assert/strict'
import test from 'node:test'
import { loadNews } from '../../lib/news-feed.ts'
import { newsSources } from '../../lib/news-sources.ts'

const rss = (host, count=1, year=2026) => '<rss><channel>'+Array.from({length:count},(_,index)=>'<item><title>Headline '+index+'</title><link>https://'+host+'/news/'+index+'</link><pubDate>'+new Date(Date.UTC(year,11,1,12,-index)).toUTCString()+'</pubDate></item>').join('')+'</channel></rss>'

test('one failed publisher preserves every other source, including older headlines beyond a busy feed', async()=>{
  const requested=[]
  const data=await loadNews(async url=>{
    requested.push(String(url))
    const source=newsSources.find(source=>source.feed===url)
    assert.ok(source)
    if(source.name==='DR') return new Response('Unavailable',{status:503})
    return new Response(rss(source.hosts[0],40,source.name==='Information'?2025:2026))
  })
  assert.deepEqual(data.unavailable,['DR'])
  assert.equal(data.articles.length,120)
  for(const source of newsSources.filter(source=>source.name!=='DR')) assert.equal(data.articles.filter(article=>article.source===source.name).length,20,source.name)
  assert.ok(requested.includes(newsSources.find(source=>source.name==='TV 2').feed))
  assert.equal(data.articles.at(-1).source,'Information')
})

test('an optional TV 2 override works and malformed, empty or cross-publisher feeds are reported unavailable', async()=>{
  const data=await loadNews(async url=>{
    if(url==='https://example.test/tv2') return new Response(rss('nyheder.tv2.dk'))
    if(url===newsSources[0].feed) return new Response(rss('www.dr.dk'))
    if(url===newsSources[2].feed) return new Response('<rss><channel/></rss>')
    if(url===newsSources[3].feed) return new Response(rss('unrelated.example'))
    return new Response('<html>broken feed</html>')
  },'https://example.test/tv2')
  assert.deepEqual(new Set(data.articles.map(article=>article.source)),new Set(['DR','TV 2']))
  assert.equal(data.unavailable.length,5)
  const outage=await loadNews(async()=>{throw new Error('offline')})
  assert.deepEqual(outage.articles,[])
  assert.equal(outage.unavailable.length,newsSources.length)
})
