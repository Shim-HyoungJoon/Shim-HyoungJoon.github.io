import type { ProjectId } from '../content/types'

// Decorative covers. Measurements and actual application screens live in each case study.
function OrbitGraphic() {
  return <>
    <defs>
      <radialGradient id="sky" cx=".54" cy=".45" r=".74">
        <stop stopColor="#376cff"/><stop offset=".62" stopColor="#1e46de"/><stop offset="1" stopColor="#102dab"/>
      </radialGradient>
      <radialGradient id="planet" cx=".22" cy=".12" r=".92">
        <stop stopColor="white"/><stop offset=".32" stopColor="#c2e5ff"/><stop offset=".78" stopColor="#6096ff"/><stop offset="1" stopColor="#2b51e4"/>
      </radialGradient>
      <linearGradient id="track" x2="1" y2="1">
        <stop stopColor="#6caaff"/><stop offset=".6" stopColor="white"/><stop offset="1" stopColor="#70e7ff"/>
      </linearGradient>
      <pattern id="stars" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r=".65" fill="white" opacity=".26"/></pattern>
    </defs>
    <rect width="480" height="240" fill="url(#sky)"/>
    <rect width="480" height="240" fill="url(#stars)"/>
    <g transform="translate(240 120) rotate(-24)" fill="none">
      {[84,105,138,186,248,320].map((r,i)=><ellipse key={r} rx={r} ry={r*.41} stroke="white" strokeOpacity={i===2?.65:.24} strokeWidth={i===2?1.4:.8}/>)}
      <ellipse rx="116" ry="47" transform="rotate(90)" stroke="#cbe0ff" strokeOpacity=".8"/>
      <circle r="53" fill="url(#planet)" stroke="#acdbff"/>
      <path d="M-138 0a138 56.6 0 0 0 276 0" stroke="url(#track)" strokeWidth="3.5"/>
      <path d="M0 -116a47 116 0 0 0 0 232" stroke="#effdff" strokeWidth="1.6"/>
      <circle cx="138" r="10" fill="url(#planet)"/><circle cx="-95" cy="41" r="6" fill="white"/>
      <circle cx="-44" cy="-41" r="5" fill="white"/><circle cx="-183" cy="-13" r="4" fill="#64eeff"/>
    </g>
  </>
}

function SoundGraphic() {
  return <>
    <defs>
      <linearGradient id="audio-bg" x2=".9" y2=".5"><stop stopColor="#131833"/><stop offset="1" stopColor="#101225"/></linearGradient>
      <linearGradient id="sound" gradientUnits="userSpaceOnUse" x1="0" x2="480">
        <stop stopColor="#4b6fd4"/><stop offset=".32" stopColor="#79edff"/><stop offset=".55" stopColor="#ac98ff"/><stop offset=".83" stopColor="#e89dfd"/><stop offset="1" stopColor="#775ac7"/>
      </linearGradient>
      <pattern id="lines" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#8895e8" opacity=".16"/></pattern>
    </defs>
    <rect width="480" height="240" fill="url(#audio-bg)"/><rect width="480" height="240" fill="url(#lines)"/>
    <path d="M0 120H480" stroke="#555375"/>
    <g stroke="url(#sound)" fill="none">
      {Array.from({length:121}, (_,i)=>{
        const wave = (k:number,w:number) => Math.exp(-(((i-k)/w)**2))
        const y = 3+(84*wave(43,12)+52*wave(73,10)+27*wave(91,6)+21*wave(21,7))*(.46+.54*Math.abs(Math.cos(i*3.85)*Math.cos(i*.13)))
        return <path key={i} d={'M'+4*i+' '+(120-y)+'v'+2*y} strokeWidth="2.6" strokeLinecap="round"/>
      })}
      {Array.from({length:10},(_,i)=><path key={i} strokeOpacity=".22" d={'M0 128 Q100 '+(120-i*7)+' 165 '+(105+i*6)+' T310 '+(125-i*6)+' T480 124'}/>)}
    </g>
    <path d="M262 24V214" stroke="white" opacity=".8"/><path d="M257 24h10v7l-5 5-5-5z" fill="white"/>
    <g stroke="#9497c2" opacity=".65">{Array.from({length:60},(_,i)=><path key={i} d={'M'+8*i+' 216v'+(i%5===0?-8:-3)}/>)}</g>
  </>
}

function ScanGraphic() {
  return <>
    <defs>
      <linearGradient id="teal" x2="1" y2="1"><stop stopColor="#d4f8f3"/><stop offset="1" stopColor="#83d6dd"/></linearGradient>
      <linearGradient id="glass" x2=".9" y2=".75"><stop stopColor="#3ce3cf"/><stop offset="1" stopColor="#047895"/></linearGradient>
      <linearGradient id="paper" x2=".9" y2=".8"><stop stopColor="white"/><stop offset="1" stopColor="#d3faff"/></linearGradient>
      <pattern id="tiles" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M0 20L40 0 80 20 40 40Z" fill="none" stroke="#148595" opacity=".17" strokeWidth=".8"/></pattern>
    </defs>
    <rect width="480" height="240" fill="url(#teal)"/><rect width="480" height="240" fill="url(#tiles)"/>
    <g fill="none" stroke="#379daa" strokeDasharray="4 4"><path d="M60 190l192-96 168 84M70 55l200 100 131-65"/></g>
    <g strokeLinejoin="round" transform="translate(237 120)">
      {[48,23,0].map((y,i)=><g key={y} transform={'translate(0 '+(y-22)+')'}>
        <path d="M-112 0v7L0 63 112 7V0Z" fill={i===2?'#73bec8':'#057e8c'}/>
        <path d="M-112 0L0-56 112 0 0 56Z" fill={i===2?'url(#paper)':'url(#glass)'} stroke="white" strokeWidth="1.7"/>
        {i<2&&<path d="M-91 0L0 45 92 0" fill="none" stroke="#95ffed"/>}
      </g>)}
      <g transform="matrix(1 .5 -1 .5 0 -22)" fill="#43a6b8">
        <rect x="-32" y="-29" width="23" height="23" rx="3" fill="#03758a"/>
        <path d="M0-27h32v5H0zm0 12h22v5H0zM-32 4h64v5h-64zm0 12h54v5h-54z"/>
      </g>
      <g transform="translate(65 -31)">
        <path d="M0-29Q13-16 35-14V8Q35 35 0 51Q-35 35-35 8V-14Q-13-16 0-29Z" fill="#075770" stroke="#f2fffe" strokeWidth="3"/>
        <path d="M-14 8l10 10L15-2" stroke="#72ffda" strokeWidth="6" fill="none" strokeLinecap="round"/>
      </g>
    </g>
  </>
}

export function ProjectCover({id}:{id:ProjectId}) {
  return <svg className="cover" preserveAspectRatio="xMidYMid slice" viewBox="0 0 480 240" aria-hidden="true" focusable="false">
    {id==='orbit'?<OrbitGraphic/>:id==='cuecraft'?<SoundGraphic/>:<ScanGraphic/>}
  </svg>
}
