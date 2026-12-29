'use client'

import { useCallback, useState } from 'react'
import { usePreferences } from '../ui/Shell'
import { BrandLogo } from '../ui/BrandLogo'

export function NewsThumbnail({ src, url, source }: { src?: string; url: string; source: string }) {
  const { t } = usePreferences()
  const [attempt, setAttempt] = useState(src ? 0 : 1)
  const checkImage=useCallback((image:HTMLImageElement|null)=>{
    if(image?.complete&&image.naturalWidth===0)setAttempt(Math.min(attempt+1,2))
  },[attempt])
  const image = attempt === 0 ? src : '/api/news/image?url=' + encodeURIComponent(url)
  return <span className="news-thumbnail" aria-hidden="true">
    {attempt < 2
      ? <img ref={checkImage} src={image} alt="" width={112} height={72} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setAttempt(attempt + 1)} />
      : <span className="news-thumbnail-placeholder publisher-cover"><BrandLogo name={source} size="thumbnail"/><span>{t('Udgiver', 'Publisher')}</span></span>}
  </span>
}
