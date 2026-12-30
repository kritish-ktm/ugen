const houses = [
  { x: 340, width: 43, top: 108, colour: 'ochre', roof: 'gable' },
  { x: 385, width: 38, top: 120, colour: 'rose', roof: 'flat' },
  { x: 425, width: 46, top: 98, colour: 'cream', roof: 'gable' },
  { x: 473, width: 41, top: 111, colour: 'brick', roof: 'flat' },
  { x: 516, width: 45, top: 103, colour: 'sage', roof: 'gable' },
  { x: 563, width: 40, top: 117, colour: 'ochre', roof: 'flat' },
  { x: 605, width: 46, top: 98, colour: 'rose', roof: 'gable' },
  { x: 653, width: 43, top: 112, colour: 'cream', roof: 'flat' },
] as const

/** An original, decorative panorama; the landmarks share a scene, not a map. */
export function CopenhagenSkyline() {
  return <svg className="transport-skyline" viewBox="0 0 1100 220" fill="none" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMax meet">
    <g className="city-distance">
      <path d="M0 204V162H42V148H76V170H108V154H147V174H185V162H220V180H274V157H318V180H722V160H755V171H797V153H842V168H891V159H932V175H984V146H1020V163H1060V153H1100V220H0Z" fill="var(--city-sage)" />
      <path d="M26 73H63M43 64H75M916 63H957M944 55H977" stroke="var(--city-ink)" strokeWidth="1.5" strokeLinecap="round" opacity=".35" />
    </g>
    <g stroke="var(--city-ink)" strokeWidth="1.1" strokeLinejoin="round">
      {/* Marble Church: copper dome and lantern. */}
      <g data-landmark="marble-church">
        <path d="M95 211V160H191V211" fill="var(--city-cream)" />
        <path d="M108 160V143H178V160Z" fill="var(--city-cream)" />
        <path d="M104 143Q106 100 143 96Q180 100 182 143Z" fill="var(--city-copper)" />
        <path d="M122 143Q120 111 143 96Q166 111 164 143M143 98V143M101 146H185M111 155H175" />
        <path d="M138 96V85H148V96M135 85L143 78L151 85ZM143 78V67M139 72H147" fill="var(--city-copper)" />
        {[112, 132, 152, 172].map(x => <path key={x} d={`M${x} 169V204M${x-4} 169H${x+4}M${x-4} 204H${x+4}`} />)}
        <path d="M136 211V185Q143 174 150 185V211" fill="var(--city-window)" />
      </g>
      {/* Rundetaarn: cylindrical brickwork and its copper lookout. */}
      <g data-landmark="round-tower">
        <path d="M249 208V87Q275 78 301 87V208Z" fill="var(--city-brick)" />
        <path d="M246 87V78Q275 69 304 78V87Q275 79 246 87Z" fill="var(--city-cream)" />
        <path d="M259 75V63Q275 43 291 63V75" fill="var(--city-copper)" />
        <path d="M256 64H294M275 52V38M271 43H279M250 96Q275 88 300 96M250 193H300" />
        {[106, 137, 168].map(y => <g key={y}>
          <path d={`M268 ${y+15}V${y+4}Q275 ${y-4} 282 ${y+4}V${y+15}Z`} fill="var(--city-window)" />
          <path d={`M275 ${y}V${y+15}`} stroke="var(--city-cream)" />
        </g>)}
      </g>
      {/* Nyhavn's narrow, colourful gabled townhouses. */}
      <g data-landmark="nyhavn">
        {houses.map(({ x, width, top, colour, roof }) => <g key={x}>
          <path d={`M${x} 211V${top}H${x+width}V211Z`} fill={`var(--city-${colour})`} />
          <path d={roof === 'gable' ? `M${x-2} ${top}L${x+width/2} ${top-22}L${x+width+2} ${top}Z` : `M${x-2} ${top}L${x+5} ${top-12}H${x+width-5}L${x+width+2} ${top}Z`} fill="var(--city-roof)" />
          <path d={`M${x+width-10} ${top-10}V${top-24}H${x+width-5}V${top-5}`} fill="var(--city-roof)" />
          <path d={`M${x+2} ${top+5}H${x+width-2}M${x+2} 186H${x+width-2}`} opacity=".55" />
          {[top+15, top+39, top+63].filter(y => y < 184).map(y => [x+9, x+width-17].map(wx => <g key={`${wx}-${y}`}>
            <rect x={wx} y={y} width="8" height="13" fill="var(--city-window)" stroke="var(--city-trim)" strokeWidth="2" />
            <path d={`M${wx} ${y+6}H${wx+8}M${wx+4} ${y}V${y+13}`} stroke="var(--city-trim)" strokeWidth=".8" />
          </g>))}
          <path d={`M${x+width/2-5} 211V193Q${x+width/2} 187 ${x+width/2+5} 193V211`} fill="var(--city-window)" />
        </g>)}
      </g>
      {/* Our Saviour's Church: the distinctive winding exterior spire. */}
      <g data-landmark="saviour-spire">
        <path d="M747 211V158H803V211M760 158V112H790V158" fill="var(--city-brick)" />
        <path d="M755 113L765 99H785L795 113ZM765 99V85H785V99L781 76H769L765 85" fill="var(--city-copper)" />
        <path d="M769 76Q768 61 775 22Q782 61 781 76Z" fill="var(--city-roof)" />
        <path d="M769 74Q787 69 771 62Q784 56 773 49Q782 43 775 36M775 22V12M772 17H778" stroke="var(--city-gold)" strokeWidth="2.5" />
        <path d="M769 145V124Q775 116 781 124V145Z" fill="var(--city-window)" />
        <circle cx="775" cy="166" r="8" fill="var(--city-cream)" />
        <path d="M775 161V166L779 169M768 211V190Q775 180 782 190V211" />
      </g>
      <g fill="var(--city-cream)">
        <path d="M860 211V148H908V211ZM908 211V136H955V211ZM955 211V155H1002V211Z" />
        <path d="M856 148L884 125L912 148M904 136L932 116L959 136M952 155L978 134L1006 155" fill="var(--city-roof)" />
        {[870, 889, 919, 938, 966, 985].map(x => <path key={x} d={`M${x} 163V174M${x} 186V197`} stroke="var(--city-window)" strokeWidth="5" />)}
      </g>
      <g fill="var(--city-sage)">
        {[55, 215, 834, 1040].map(x => <g key={x}>
          <path d={`M${x} 210V170M${x} 188L${x-8} 179M${x} 181L${x+7} 171`} />
          <path d={`M${x-14} 172Q${x-20} 157 ${x-8} 154Q${x-5} 141 ${x+6} 148Q${x+19} 147 ${x+16} 162Q${x+23} 178 ${x+7} 180Q${x-7} 185 ${x-14} 172Z`} />
        </g>)}
      </g>
      <path d="M0 212H1100" opacity=".6" />
    </g>
  </svg>
}
