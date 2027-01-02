import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from 'lucide-react'
import { projects } from '../content/projects'
import { ui } from '../content/site'
import type { Project, Figure } from '../content/types'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { GitHubIcon } from './Icons'
import { MiniPipeline } from './MiniPipeline'
import { Equalizer } from './Equalizer'
import { useProjectLink } from './ProjectsSection'

function Gallery({figures}:{figures:Figure[]}) {
  const {lang,t} = useLang()
  const [index,setIndex]=useState(0)
  const modal=useRef<HTMLDialogElement>(null)
  const fig=figures[index]
  return <div className="gallery">
    <button type="button" className="shot" aria-label={t(ui.expand)+' · '+t(fig.caption)} onClick={()=>modal.current?.showModal()}>
      <img src={asset(fig.src)} alt={t(fig.caption)}/><span><Expand size={17}/></span>
    </button>
    <p aria-live="polite">{t(fig.caption)}</p>
    <div className="thumbs">{figures.map((item,i)=><button type="button" key={item.src} aria-pressed={index===i}
        aria-label={t(item.caption)} onClick={()=>setIndex(i)}><img alt="" loading="lazy" src={asset(item.src)}/></button>)}</div>
    <dialog ref={modal} aria-label={t(fig.caption)} onClick={e=>{if(e.target===modal.current) modal.current?.close()}}>
      <div className="viewer">
        <div><a href={asset(fig.src)} target="_blank" rel="noreferrer">{lang==='ko'?'원본 열기':'Open full size'} <ArrowUpRight size={16}/></a>
          <button type="button" aria-label={t(ui.close)} onClick={()=>modal.current?.close()}><X/></button></div>
        <img src={asset(fig.src)} alt={t(fig.caption)}/><p>{t(fig.caption)}</p>
      </div>
    </dialog>
  </div>
}

function Comparison() {
  const {lang}=useLang()
  const ko=lang==='ko'
  return <table className="results">
    <caption>{ko?'학습 데이터별 2차 분석 전달률 · 동일 테스트 25,884건':'Forwarding rate by training set · same 25,884 test files'}</caption>
    <thead><tr><th scope="col">{ko?'학습 데이터':'Training data'}</th><th scope="col">{ko?'악성 파일':'Malicious'}</th><th scope="col">{ko?'정상 파일':'Benign'}</th></tr></thead>
    <tbody>
      <tr><th scope="row">PEMML</th><td>99.83%</td><td>1.95%</td></tr>
      <tr><th scope="row">PEMML + BODMAS</th><td>99.84%</td><td>2.04%</td></tr>
    </tbody>
  </table>
}

export function ProjectDetailPage({project:p}:{project:Project}) {
  const {t,lang}=useLang()
  const ko=lang==='ko'
  const url=useProjectLink()
  const index=projects.indexOf(p)
  const next=projects[(index+1)%projects.length]
  const back='?lang='+lang+'#'+p.id
  return <article className="wrap detail">
    <div className="trail">
      <a data-route href={back}><ArrowLeft size={17}/> {t(ui.all)}</a>
      <span>{String(index+1).padStart(2,'0')} / 06</span>
    </div>
    <div className="lead">
      <div>
        <div className="eyebrow">{p.field}</div>
        <h1>{t(p.title)}</h1><p>{t(p.summary)}</p>
        <dl>
          <div><dt>{ko?'참여':'Work'}</dt><dd>{p.period} · {t(p.solo?ui.solo:ui.team)}</dd></div>
          <div><dt>{ko?'담당':'Role'}</dt><dd>{t(p.role)}</dd></div>
          <div><dt>{ko?'기술':'Tools'}</dt><dd>{p.stack.join(' · ')}</dd></div>
        </dl>
        <div className="actions">
          <a className="btn primary" href={p.code} target="_blank" rel="noreferrer">{t(ui.code)}<ArrowUpRight size={16}/></a>
          <a className="btn secondary" href={p.repo} target="_blank" rel="noreferrer"><GitHubIcon/> GitHub</a>
        </div>
      </div>
      <Gallery figures={p.figures}/>
    </div>
    <div className="story">
      <section><h2>{t(p.question)}</h2><p>{t(p.context)}</p>
        <MiniPipeline nodes={p.flow}/>
      </section>
      {p.id==='cuecraft'&&<Equalizer/>}
      <section><h2>{ko?'설계와 구현':'Design decisions'}</h2>
        {p.decisions.map((d,i)=><div key={d.title.en} className="decision">
          <span aria-hidden="true">0{i+1}</span><div><h3>{t(d.title)}</h3><p>{t(d.body)}</p></div>
        </div>)}
      </section>
      <section><h2>{ko?'결과와 한계':'Results and limits'}</h2>
        {p.id==='malware'&&<Comparison/>}
        <p>{t(p.finding)}</p><p>{t(p.limit)}</p>
        <div className="sources">
          {[{label:ui.code,url:p.code},...p.links].map(l=><a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{t(l.label)} <ArrowUpRight size={15}/></a>)}
        </div>
      </section>
    </div>
    <div className="next"><a data-route href={back}><ArrowLeft size={17}/>{t(ui.all)}</a>
      <a data-route href={url(next.id)}>{t(next.title)}<ArrowRight size={18}/></a></div>
  </article>
}
