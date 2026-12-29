'use client'
import { useState, useSyncExternalStore } from 'react'
import { Pause, Play, X } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { useLocal } from '../../hooks/useLocal'
import { danishToday } from '../../lib/iso-week'
import { isChristmasSeason } from '../../lib/seasonal'
import { usePreferences } from './Shell'

function subscribeDate(listener:()=>void) {
  const timer=window.setInterval(listener,60000)
  document.addEventListener('visibilitychange',listener)
  return ()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',listener)}
}
const clientDate=()=>danishToday()
const serverDate=()=>''

function SantaSleigh() {
  return <svg viewBox="0 0 280 70" fill="none" focusable="false">
    <path d="M65 32L186 35M65 33L253 37" stroke="var(--muted)" strokeWidth="1"/>
    <path d="M20 37H85L97 29L103 33L92 54H31Z" fill="var(--red)"/>
    <path d="M17 59H99Q112 59 114 51M28 54L25 59M88 54L92 59" stroke="var(--red)" strokeWidth="3" strokeLinecap="round"/>
    <path d="M43 38V28Q43 20 52 20Q63 20 65 31L67 39" fill="var(--red)"/>
    <circle cx="52" cy="16" r="8" fill="#edc8aa"/>
    <path d="M45 16Q50 24 60 17Q59 29 51 28Q44 25 45 16" fill="#fff"/>
    <path d="M42 10H60L55 0L45 3Z" fill="var(--red)"/>
    <path d="M42 10H60" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="55" cy="1" r="3" fill="#fff"/>
    <rect x="22" y="23" width="19" height="16" rx="1" fill="var(--fjord)"/>
    <path d="M31 23V39M22 30H41" stroke="#fff" strokeWidth="2"/>
    {[133,200].map(x=><g key={x} transform={'translate('+x+' 0)'} stroke="var(--secondary-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="25" cy="38" rx="17" ry="8" fill="var(--secondary-text)" stroke="none"/>
      <path d="M37 34L43 22L49 25L47 33M15 44L9 55M22 44L25 56M33 44L39 53M42 22L40 13M42 19L48 13M40 17L35 13"/>
      <circle cx="48" cy="26" r="1.5" fill="var(--surface)" stroke="none"/>
    </g>)}
  </svg>
}

export function ChristmasScene() {
  const {t}=usePreferences()
  const [enabled,setEnabled]=useLocal('ugen-seasonal-decorations',true)
  const [paused,setPaused]=useState(false)
  const reduced=useReducedMotion()
  const date=useSyncExternalStore(subscribeDate,clientDate,serverDate)
  if(!enabled||!isChristmasSeason(date)) return null
  return <section className="seasonal-banner" aria-label={t('Julehygge','Christmas cheer')} data-paused={paused||Boolean(reduced)}>
    <div className="seasonal-copy"><span className="card-label">{t('JUL I UGEN','CHRISTMAS')}</span><p>{date.slice(5,7)==='01'?t('Godt nytår','Happy New Year'):t('Glædelig jul','Merry Christmas')}</p></div>
    <div className="christmas-scene" aria-hidden="true">
      <svg className="winter-trees" viewBox="0 0 480 70" preserveAspectRatio="xMidYMax slice" focusable="false"><path d="M18 65L31 36L44 65ZM358 65L375 25L392 65ZM413 65L425 39L438 65Z" fill="var(--fjord)" opacity=".15"/><path d="M0 66H480" stroke="var(--line)"/></svg>
      {[12,37,63,86].map((left,index)=><span className="winter-flake" key={left} style={{left:left+'%',animationDelay:(-index*2)+'s'}}/>)}
      <div className="santa-flight"><SantaSleigh/></div>
    </div>
    <div className="seasonal-controls">
      {!reduced&&<button type="button" className="icon-button seasonal-motion-toggle" aria-pressed={paused} aria-label={paused?t('Start juleanimation','Play Christmas animation'):t('Sæt juleanimation på pause','Pause Christmas animation')} onClick={()=>setPaused(!paused)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>}
      <button type="button" className="icon-button" aria-label={t('Skjul julepynt','Hide Christmas decorations')} onClick={()=>setEnabled(false)}><X size={16}/></button>
    </div>
  </section>
}
