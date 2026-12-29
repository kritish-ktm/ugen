import type { Headline } from './rss.ts'
import { decodeHeadline } from './news-title.ts'

export type NewsGroup = { lead: Headline; related: Headline[] }
const stopWords = new Set('en et den det de der er var har havde til fra om med af og i på for som at efter før hos ved bliver blev skal vil kan sin sit sine nu ny nyt nye the a an of to in on and is are'.split(' '))
const sentenceStarters = new Set('ny nyt nye nu her se live seneste breaking flere stor stort kraftig markant efter før'.split(' '))
const protectedWords = new Set('ikke ingen intet aldrig nej nægter afviser kan måske muligvis forventer vil not no never'.split(' '))

function articleKey(address: string) {
  try {
    const url = new URL(address)
    url.hash = ''
    for (const key of [...url.searchParams.keys()]) if (/^utm_/i.test(key) || ['fbclid','gclid','mc_cid','mc_eid'].includes(key)) url.searchParams.delete(key)
    url.searchParams.sort()
    return url.href
  } catch { return address }
}
function describe(article: Headline) {
  const title = decodeHeadline(article.title).normalize('NFKC').replace(/\s+[|–—-]\s+(?:DR|TV\s?2|Politiken|Berlingske|B\.?T\.?|Information|Jyllands-Posten)$/i,'')
  const original = title.match(/[\p{L}\p{N}]+/gu) ?? []
  const tokens = original.map(word=>word.toLocaleLowerCase('da'))
  const words = new Set(tokens.filter(word=>!stopWords.has(word)))
  const content=tokens.filter(word=>!stopWords.has(word))
  const pairs=new Set(content.slice(1).map((word,index)=>content[index]+' '+word))
  const anchors = original.filter((word,index)=>/^[A-ZÆØÅ]/.test(word) && !stopWords.has(tokens[index]) && !sentenceStarters.has(tokens[index])).map(word=>word.toLocaleLowerCase('da'))
  return { article, key:articleKey(article.url), normalized:tokens.join(' '), words, pairs,
    anchors:[...new Set(anchors)].sort().join('|'), numbers:tokens.filter(word=>/^\d+$/.test(word)).join('|'),
    protected:tokens.filter(word=>protectedWords.has(word)).sort().join('|'), time:Date.parse(article.published), length:tokens.length }
}
type Described = ReturnType<typeof describe>

function sameStory(a:Described,b:Described) {
  if (a.key===b.key) return true
  if (!Number.isFinite(a.time)||!Number.isFinite(b.time)||Math.abs(a.time-b.time)>24*3600000) return false
  if (a.normalized===b.normalized) return a.length>=4&&a.words.size>=3
  if (a.anchors!==b.anchors || a.numbers!==b.numbers || a.protected!==b.protected) return false
  const shared=[...a.words].filter(word=>b.words.has(word)).length
  const largest=Math.max(a.words.size,b.words.size)
  const union=a.words.size+b.words.size-shared
  const ordered=[...a.pairs].filter(pair=>b.pairs.has(pair)).length/Math.min(a.pairs.size,b.pairs.size)
  // Allow small editorial additions ("fuldstændig", "i tog") while requiring
  // the same names, numbers and negation and most of the same word order.
  const enoughDetail=shared>=5 || (shared>=4 && a.numbers.length>0)
  return enoughDetail && shared/union>=0.75 && shared/largest>=0.8 && ordered>=0.6
}

// Conservative headline matching, not semantic fact checking. Keep every
// distinct article link available, and avoid chains of progressively weaker matches.
export function groupHeadlines(articles:Headline[]):NewsGroup[] {
  const groups:Described[][]=[]
  for (const item of [...articles].sort((a,b)=>b.published.localeCompare(a.published)).map(describe)) {
    const group=groups.find(group=>group.every(member=>sameStory(member,item)))
    if(group) group.push(item)
    else groups.push([item])
  }
  return groups.map(([lead,...others])=>{
    const seen=new Set([lead.key])
    const related=others.filter(item=>{if(seen.has(item.key)) return false;seen.add(item.key);return true}).map(item=>item.article)
    return {lead:lead.article,related}
  })
}
