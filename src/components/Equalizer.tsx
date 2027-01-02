import { useEffect, useRef, useState } from 'react'
import { Play, RotateCcw, Square } from 'lucide-react'
import { useLang } from '../lib/i18n'

// Repeatable, non-musical impact for an A/B test. No generated asset or network request.
export function impact(ctx: BaseAudioContext) {
  const b = ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.4),ctx.sampleRate)
  const samples = b.getChannelData(0)
  let seed = 827
  for(let i=0;i<samples.length;i++){
    seed = (Math.imul(seed,1664525)+1013904223)>>>0
    const time = i/b.sampleRate
    const hit = (seed/2147483648-1) * Math.exp(-time*32)
    const thud = Math.sin(2*Math.PI*(88*time+1.4*(1-Math.exp(-time*65)))) * Math.exp(-time*10)
    const ring = [1130,1741,2880,4932,7812].reduce((z,f,k)=>z+Math.sin(2*Math.PI*f*time)*Math.exp(-(4+k*2)*time),0)
    samples[i] = Math.min(1, time*800, (1.4-time)*30)*(.145*hit+.13*thud+.032*ring)
  }
  return b
}

const preset = [4.5,-1.5,3]
const hz = [120,1200,4800]
const filters: BiquadFilterType[] = ['lowshelf','peaking','highshelf']

export function Equalizer() {
  const {lang} = useLang()
  const ko = lang==='ko'
  const ctx = useRef<AudioContext|null>(null)
  const playing = useRef<AudioBufferSourceNode|null>(null)
  const nodes = useRef<BiquadFilterNode[]>([])
  const [current,setCurrent] = useState<number|null>(null)
  const [gains,setGains] = useState(preset)
  const [error,setError] = useState(false)
  useEffect(()=>()=>{void ctx.current?.close();ctx.current=null},[])
  useEffect(()=>{
    nodes.current.forEach((node,i)=>node.gain.setTargetAtTime(gains[i],node.context.currentTime,.01))
  },[gains])
  async function play(which:number){
    try {
      const ac = ctx.current ??= new AudioContext()
      await ac.resume()
      if (ac!==ctx.current) return
      playing.current?.stop()
      playing.current=null
      nodes.current=[]
      if(current===which){ setCurrent(null);return }
      const source=ac.createBufferSource()
      source.buffer=impact(ac)
      let last:AudioNode=source
      if(which===1) {
        for(const [i,type] of filters.entries()){
          const node=ac.createBiquadFilter()
          node.type=type
          node.frequency.value=hz[i]
          node.Q.value=1
          node.gain.value=gains[i]
          nodes.current.push(node)
          last.connect(node)
          last=node
        }
      }
      last.connect(ac.destination)
      source.onended=()=>{
        source.disconnect()
        if (playing.current===source){playing.current=null;setCurrent(null);nodes.current=[]}
      }
      source.start()
      playing.current=source
      setCurrent(which)
      setError(false)
    } catch {setCurrent(null);setError(true)}
  }
  return <div id="eq" className="eq" tabIndex={-1}>
    <h3>{ko?'타격음의 음색을 바꿔 보세요':'Shape the impact sound'}</h3>
    <p>{ko?'CueCraft와 같은 세 주파수 대역을 사용합니다. 이 예제에서는 브라우저가 직접 합성한 금속 타격음으로 EQ 효과를 비교합니다.':'These controls use CueCraft’s three EQ bands. This page synthesizes a test impact locally to demonstrate EQ, independently of the AI models.'}</p>
    <div className="bands">{gains.map((v,i)=><label key={hz[i]}>
      <span>{['120 Hz','1.2 kHz','4.8 kHz'][i]} <output>{v>0?'+':''}{v} dB</output></span>
      <input type="range" min="-9" max="9" step="0.5" value={v} aria-label={hz[i]+' Hz'} aria-valuetext={v+' dB'}
        onChange={e=>setGains(gains.map((g,j)=>i===j?Number(e.target.value):g))}/>
    </label>)}</div>
    <div className="actions">{(ko?['원음 재생','EQ 적용 재생']:['Play original','Play with EQ']).map((label,i)=>
      <button className="btn" key={i} type="button" onClick={()=>void play(i)}>
        {i===current?<><Square size={14}/>{ko?'정지':'Stop'}</>:<><Play size={15}/>{label}</>}
      </button>)}
      <button className="reset" type="button" onClick={()=>setGains(preset)}><RotateCcw size={15}/>{ko?'초기화':'Reset'}</button>
    </div>
    {error&&<p role="alert">{ko?'브라우저에서 소리를 재생할 수 없습니다. 오디오 권한을 확인해 주세요.':'Check your browser audio permissions to play the sound.'}</p>}
  </div>
}
