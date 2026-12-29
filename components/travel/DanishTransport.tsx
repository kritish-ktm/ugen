'use client'
import { useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { usePreferences } from '../ui/Shell'

type TrainKind='stog'|'intercity'|'metro'|'regional'
function Train({ variant='stog' }: { variant?: TrainKind }) {
  const carLength=176
  const carriages=variant==='regional'?[196,380]:[12,196,380]
  const front=380
  const metro=variant==='metro'
  return <svg viewBox={variant==='regional'?'184 0 416 105':'0 0 600 105'} fill="none" aria-hidden="true" focusable="false">
    <g className={'vehicle-'+variant}>
      {carriages.map(x => <g key={x}>
        <path d={x === front ? `M${x} 27H${x+168}Q${x+193} 27 ${x+199} 48L${x+205} 73Q${x+206} 83 ${x+196} 83H${x}Z` : `M${x+9} 27H${x+carLength-7}Q${x+carLength} 27 ${x+carLength} 35V83H${x}V37Q${x} 27 ${x+9} 27Z`} className="vehicle-body" />
        <path d={`M${x} 67H${x===front ? x+202 : x+carLength}V76H${x}Z`} className="vehicle-stripe" />
        {[x+14,x+43,x+105,x+134].map(window => <rect key={window} x={window} y="35" width="24" height="23" rx="4" className="vehicle-window" />)}
        <rect x={x+75} y="32" width="23" height="47" rx="3" className="vehicle-door" />
        <path d={`M${x+86.5} 33V78`} stroke="currentColor" strokeOpacity=".35" />
        <rect x={x+79} y="37" width="15" height="20" rx="2" className="vehicle-window" />
        <g className="vehicle-sign"><rect x={x+14} y="60" width={metro?53:44} height="17" rx="3" fill={metro?'#b32636':'#fff5ed'}/><text x={x+(metro?40.5:36)} y="72" textAnchor="middle" fill={metro?'#fff5ed':'#b32636'} fontFamily="Arial, sans-serif" fontSize={metro?10:12} fontStyle={metro?'normal':'italic'} fontWeight="800">{metro?'Metro':'DSB'}</text></g>
        <rect x={x+14} y="81" width="141" height="5" rx="2" fill="#383b3e" />
        {[x+30,x+144].map(wheel => <g key={wheel} className="vehicle-wheel"><circle cx={wheel} cy="87" r="8" fill="#282d32" /><circle cx={wheel} cy="87" r="3" fill="#a7acaf" /><path d={`M${wheel} 82V92M${wheel-5} 87H${wheel+5}`} stroke="#a7acaf" strokeWidth="1"/></g>)}
      </g>)}
      {carriages.slice(0,-1).map(x=><rect key={x} x={x+carLength+1} y="34" width="6" height="45" rx="2" fill="#36393c" />)}
      <path d={`M${front+170} 34Q${front+187} 35 ${front+192} 51H${front+171}Z`} className="vehicle-window" />
      <rect x={front+193} y="67" width="7" height="5" rx="2" fill="#fff1bd" />
      {variant==='stog'&&<><path d="M233 25L244 12H273L260 25M244 12L259 24" stroke="#59616a" strokeWidth="2" /><path d="M241 10H277" stroke="#59616a" strokeWidth="2" /><circle cx={front+149} cy="69" r="7" fill="#fff5ed" /><text x={front+149} y="72.5" textAnchor="middle" fill="#bd1631" fontSize="10" fontWeight="800" fontFamily="Arial, sans-serif">S</text></>}
      {variant==='intercity'&&<text x={front+150} y="71" textAnchor="middle" fill="#fff5ed" fontSize="9" fontWeight="700" fontFamily="Arial, sans-serif">IC</text>}
      {metro&&<><path d={`M18 29H${front+163}`} stroke="#777f79" strokeWidth="3"/><circle cx={front+149} cy="68" r="9" fill="#bd263c"/><text x={front+149} y="72" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">M</text></>}
      {variant==='regional'&&<><rect x={front+32} y="20" width="70" height="7" rx="3" fill="#929d93"/><text x={front+150} y="71" textAnchor="middle" fill="#263d33" fontSize="9" fontWeight="700">R</text></>}
    </g>
  </svg>
}

function CityBus({electric=false}:{electric?:boolean}) {
  return <svg viewBox="0 0 310 105" fill="none" aria-hidden="true" focusable="false">
    <path d="M20 25H270Q287 25 289 43L293 78Q293 85 285 85H17Q10 85 10 78V36Q10 25 20 25Z" fill={electric?'#46745c':'#edbe39'} />
    <rect x="19" y="31" width="255" height="33" rx="5" fill="#2e3933" />
    {[26,66,106,146,186].map(x=><path key={x} d={`M${x} 33V62`} stroke="#eac758" strokeWidth="3" />)}
    <path d="M270 31Q282 34 283 51L285 63H265V31Z" fill="#3d4d42" />
    <rect x="224" y="32" width="33" height="49" rx="2" fill="#3c4740" />
    <path d="M240 33V80" stroke="#bfced2" strokeWidth="1.5" />
    <rect x="227" y="35" width="27" height="24" rx="2" fill="#7c8e82" />
    <path d="M11 73H220M260 73H291" stroke="#d1a029" strokeWidth="3" />
    <rect x="26" y="19" width="175" height="6" rx="3" fill="#c3c8c6" />
    {electric&&<><rect x="58" y="11" width="122" height="9" rx="3" fill="#8caa96"/><path d="M203 67L196 77H202L197 84L208 73H202L207 67Z" fill="#e9f2e7"/></>}
    <rect x="264" y="25" width="18" height="9" rx="2" fill="#26312b" />
    <rect x="285" y="67" width="7" height="5" rx="2" fill="#fff4c1" />
    <g className="vehicle-sign"><rect x="92" y="64" width="75" height="15" rx="2" fill={electric?'#edf2e7':'#263d33'}/><text x="129.5" y="75" textAnchor="middle" fill={electric?'#263d33':'#fff5ed'} fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700">{electric?'ELBUS':'BUS'}</text></g>
    {[57,259].map(x=><g key={x} className="vehicle-wheel"><circle cx={x} cy="85" r="11" fill="#252b30" /><circle cx={x} cy="85" r="5" fill="#b3babd" /><path d={`M${x} 78V92M${x-7} 85H${x+7}`} stroke="#65717a" strokeWidth="2"/><circle cx={x} cy="85" r="2" fill="#65717a" /></g>)}
  </svg>
}

function HarbourBus() {
  return <svg viewBox="0 0 340 115" fill="none" aria-hidden="true" focusable="false">
    <g className="harbour-boat">
      <path d="M19 70H322L299 93H50Q29 88 19 70Z" fill="#3c6555"/>
      <path d="M37 67L56 29H242L282 67Z" fill="#e9bd42"/>
      <path d="M62 36H232L260 60H49Z" fill="#2e3933"/>
      {[79,111,143,175,207].map(x=><path key={x} d={`M${x} 35V61`} stroke="#e9bd42" strokeWidth="4"/>)}
      <path d="M24 70H313M47 77H305" stroke="#f1e8c9" strokeWidth="3"/>
      <rect x="113" y="22" width="74" height="7" rx="3" fill="#aebbb0"/>
      <path d="M267 67V43H285V69M48 67V51" stroke="#75887c" strokeWidth="2"/>
      <circle cx="267" cy="68" r="6" fill="#f7f3e7" stroke="#bc3443" strokeWidth="3"/>
      <path d="M285 43V26M285 27H301V36H285" stroke="#75887c" strokeWidth="2"/>
      <path d="M286 27H300V35H286Z" fill="#bd263c"/><path d="M290 27V35M286 31H300" stroke="#fff" strokeWidth="1.5"/>
      <text className="vehicle-sign" x="173" y="88" textAnchor="middle" fill="#fff5ed" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" letterSpacing="1">HAVNEBUS</text>
    </g>
    <path className="harbour-wake" d="M2 98Q16 90 30 98T58 98M70 101Q85 94 100 101T130 101M270 101Q285 94 300 101T330 101" stroke="var(--fjord)" strokeWidth="1.5" opacity=".55"/>
  </svg>
}

const variants=[['stog','S-tog','S-train'],['intercity','Intercity','Intercity'],['metro','Metro','Metro'],['regional','Regionaltog','Regional train'],['bus','Bybus','City bus'],['electric','Elbus','Electric bus'],['harbour','Havnebus','Harbour bus']] as const
type Variant=typeof variants[number][0]

export function DanishTransport() {
  const { t } = usePreferences()
  const [paused, setPaused] = useState(false)
  const [selected,setSelected]=useState<Variant|'all'>('all')
  return <section className="transport-scene" data-paused={paused} aria-label={t('Dansk transport i bevægelse', 'Danish transport in motion')}>
    <div className="transport-caption"><span>{t('Næste stop: din destination', 'Next stop: your destination')}</span><button type="button" className="transport-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)} aria-label={paused ? t('Afspil transportanimation', 'Play transport animation') : t('Sæt transportanimation på pause', 'Pause transport animation')}>{paused ? <Play size={14} /> : <Pause size={14} />}<span>{paused ? t('Afspil', 'Play') : t('Pause', 'Pause')}</span></button></div>
    <label className="transport-choice">{t('Køretøj','Vehicle')}<select aria-label={t('Køretøj','Vehicle')} value={selected} onChange={event=>setSelected(event.target.value as Variant|'all')}><option value="all">{t('Vis alle varianter','Show all variants')}</option>{variants.map(([key,da,en])=><option key={key} value={key}>{t(da,en)}</option>)}</select></label>
    <div className="transport-stage" data-mode={selected==='all'?'all':'single'} aria-hidden="true">
      <div className="transport-skyline"><i /><i /><i /><i /><i /></div>
      {variants.filter(([key])=>selected==='all'||selected===key).map(([key],index)=><div key={selected+'-'+key} data-vehicle={key} className={'transport-runner transport-'+key} style={{'--depart':index*12-4+'s'} as CSSProperties}>{key==='harbour'?<HarbourBus/>:key==='bus'||key==='electric'?<CityBus electric={key==='electric'}/>:<Train variant={key}/>}</div>)}
      <div className="transport-track" />
    </div>
  </section>
}
