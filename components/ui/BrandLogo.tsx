'use client'
import { useCallback, useState } from 'react'
import { findBrandAsset } from '../../lib/brand-assets'

export function BrandLogo({name,size='inline'}:{name:string;size?:'card'|'company'|'inline'|'small'|'thumbnail'}) {
  const asset=findBrandAsset(name)
  const [failedSource,setFailedSource]=useState<string|null>(null)
  const source=asset?.src
  const checkImage=useCallback((image:HTMLImageElement|null)=>{
    if(source&&image?.complete&&image.naturalWidth===0)setFailedSource(source)
  },[source])
  if(!asset||failedSource===asset.src)return null
  return <span className={'brand-logo brand-logo-'+size+(asset.tone==='dark'?' brand-logo-dark':'')} data-brand={asset.id} aria-hidden="true">
    <img ref={checkImage} src={asset.src} alt="" width={asset.width} height={asset.height} loading="lazy" decoding="async" draggable={false} onError={()=>setFailedSource(asset.src)}/>
  </span>
}
