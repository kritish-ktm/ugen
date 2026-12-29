'use client'
import { useState } from 'react'
import { Newspaper } from 'lucide-react'
import { useFeed } from '../../hooks/useFeed'
import { decodeHeadline } from '../../lib/news-title'
import { languageTags } from '../../lib/i18n'
import type { Category, NewsData } from '../../lib/rss'
import { LoadingLines } from '../ui/LoadingLines'
import { PageTitle } from '../ui/PageTitle'
import { usePreferences } from '../ui/Shell'
import { Stories } from './Stories'
import { NewsThumbnail } from './NewsThumbnail'
import { BrandLogo } from '../ui/BrandLogo'
import { newsSources } from '../../lib/news-sources'
import { groupHeadlines } from '../../lib/news-groups'
import { useLocal } from '../../hooks/useLocal'

const categories = [
  ['latest', 'Seneste', 'Latest'], ['domestic', 'Indland', 'Denmark'],
  ['world', 'Udland', 'World'], ['sport', 'Sport', 'Sport'], ['money', 'Penge', 'Money'],
] as const

function relative(published: string, locale: string) {
  const minutes = Math.round((Date.parse(published) - Date.now()) / 60000)
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  if (Math.abs(minutes) < 60) return formatter.format(minutes, 'minute')
  if (Math.abs(minutes) < 1440) return formatter.format(Math.round(minutes / 60), 'hour')
  return formatter.format(Math.round(minutes / 1440), 'day')
}

export function News() {
  const { t, language, online } = usePreferences()
  const [category, setCategory] = useState<Category>('latest')
  const [grouped,setGrouped] = useLocal('ugen-news-group-similar',true)
  const { data, cached, loading, error, retry } = useFeed<NewsData>('/api/news', online,300000)
  const articles = data?.articles.filter(article => category === 'latest' || article.category === category) ?? []
  const groups = grouped?groupHeadlines(articles):articles.map(lead=>({lead,related:[]}))
  return <>
    <PageTitle index={t('DAGENS PULS', 'DAILY PULSE')} title={t('Nyheder', 'News')} description={t('Dagens historier og overskrifter fra danske medier.', 'Today’s stories and headlines from Danish publishers.')} />
    <div className="stack">
      <Stories />
      <section className="card stack">
        <div className="between news-feed-header"><div><p className="card-label">{t('DANSKE MEDIER', 'DANISH PUBLISHERS')}</p><h2>{t('Overskrifter', 'Headlines')}</h2></div><div className="inline"><Newspaper size={20} aria-hidden="true"/><button type="button" className="secondary" disabled={!online||loading} onClick={retry}>{t('Opdatér nyheder','Refresh news')}</button></div></div>
        <div className="chip-row" role="group" aria-label={t('Kategorier', 'Categories')}>{categories.map(([key, da, en]) => <button type="button" key={key} className="chip" aria-pressed={key === category} onClick={() => setCategory(key)}>{t(da, en)}</button>)}</div>
        <label className="inline sunday-filter"><input type="checkbox" checked={grouped} onChange={event=>setGrouped(event.target.checked)}/>{t('Saml lignende historier','Group similar stories')}</label>
        {data&&<p className="muted small" role="status">{groups.length} {groups.length===1?t('historie','story'):t('historier','stories')} · {articles.length} {articles.length===1?t('overskrift','headline'):t('overskrifter','headlines')}{grouped?' · '+t('Andre udgiveres omtale kan åbnes under historien.','Other publishers’ coverage can be opened below each story.'):''}</p>}
        {cached && <p className="muted small" role="status">{t('Viser gemte overskrifter.', 'Showing cached headlines.')}</p>}
        {error && <div className="inline"><p className="muted small" role="status">{t('Friske overskrifter er ikke tilgængelige.', 'Fresh headlines are unavailable.')}</p>{online && <button className="secondary" type="button" onClick={retry}>{t('Prøv igen', 'Retry')}</button>}</div>}
        {data?.unavailable.length ? <p className="muted small">{t('Feed utilgængeligt', 'Feed unavailable')} · {data.unavailable.join(', ')}</p> : null}
        {data&&<p className="muted small" aria-label={t('Kildedækning','Source coverage')}>{newsSources.map(source=>source.name+': '+(data.unavailable.includes(source.name)?t('utilgængelig','unavailable'):data.articles.filter(article=>article.source===source.name).length+' '+t('overskrifter','headlines'))).join(' · ')}</p>}
        <p className="muted small">{t('Kontrollerer for nye overskrifter hvert 5. minut, mens siden er åben. Artikler læses hos udgiveren.','Checks for new headlines every 5 minutes while this page is visible. Read articles at the publisher.')}</p>
        {groups.length ? <ul className="headlines" aria-label={t('Nyhedshistorier','News stories')}>{groups.map(({lead:item,related}) => <li key={item.url}><a className="headline-link" href={item.url} target="_blank" rel="noopener noreferrer">
          <NewsThumbnail key={item.imageUrl} src={item.imageUrl} url={item.url} source={item.source} />
          <span className="headline-copy"><span className="source-label brand-source"><BrandLogo name={item.source} size="small"/>{item.source}</span><strong>{decodeHeadline(item.title)}</strong><time className="muted small" dateTime={item.published}>{relative(item.published, languageTags[language])}</time></span>
        </a>{related.length>0&&<details className="related-coverage"><summary>{t('Andre omtaler','More coverage')} ({related.length})</summary><ul aria-label={t('Flere udgiveres omtale','More publishers’ coverage')}>{related.map(article=><li key={article.url}><a href={article.url} target="_blank" rel="noopener noreferrer"><span className="source-label brand-source"><BrandLogo name={article.source} size="small"/>{article.source}</span><strong>{decodeHeadline(article.title)}</strong></a></li>)}</ul></details>}</li>)}</ul> : loading ? <div role="status" aria-label={t('Henter overskrifter', 'Loading headlines')}><LoadingLines /></div> : !error && <p className="empty">{t('Ingen overskrifter i denne kategori lige nu.', 'There are no headlines in this category right now.')}</p>}
        <div className="chip-row">{newsSources.map(({name,homepage}) => <a key={name} href={homepage} className="secondary" target="_blank" rel="noopener noreferrer"><BrandLogo name={name} size="small"/>{name}</a>)}</div>
      </section>
    </div>
  </>
}
