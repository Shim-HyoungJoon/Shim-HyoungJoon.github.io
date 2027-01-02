import { ArrowRight, ArrowUpRight, GitCommitHorizontal } from 'lucide-react'
import { projects } from '../content/projects'
import { ui } from '../content/site'
import type { Project, ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { ProjectCover } from './Schematics'

export function useProjectLink() {
  const {lang} = useLang()
  return (id: ProjectId) => '?lang='+lang+'&project='+id
}

export function CodeLink({p}:{p:Project}) {
  const {t} = useLang()
  return <a className="text-link" href={p.code} target="_blank" rel="noopener noreferrer">
    <GitCommitHorizontal size={18}/> {t(ui.code)} <ArrowUpRight size={14}/>
  </a>
}

export function ProjectsSection() {
  const {lang,t} = useLang()
  const url = useProjectLink()
  return <section className="wrap section projects" id="projects" tabIndex={-1} aria-labelledby="featured-title">
    <div className="section-title"><h2 id="featured-title">{lang==='ko'?'대표 프로젝트':'Selected projects'}</h2>
      <a href="#more" className="text-link">{lang==='ko'?'다른 프로젝트 보기':'More projects'} <ArrowRight size={16}/></a>
    </div>
    <div className="featured">
      {projects.slice(0,3).map(p => <article className="project" key={p.id} id={p.id} tabIndex={-1}>
        <a className="cover-link" data-route href={url(p.id)}>
          <ProjectCover id={p.id}/>
          <div className="project-copy">
            <div className="kicker">{p.field}<span>{t(p.solo?ui.solo:ui.team)}</span></div>
            <h3>{t(p.title)} <ArrowUpRight aria-hidden="true" size={22}/></h3>
            <p>{t(p.summary)}</p>
            <strong>{t(p.highlight)}</strong>
          </div>
        </a>
        <div className="project-links"><a className="text-link" data-route href={url(p.id)}>{t(ui.case)} <ArrowRight size={16}/></a><CodeLink p={p}/></div>
      </article>)}
    </div>
    <div id="more" className="more">
      <h3>{lang==='ko'?'그 외 프로젝트':'Other projects'}</h3>
      {projects.slice(3).map(p=><article className="more-item" key={p.id} id={p.id} tabIndex={-1}>
        <a data-route href={url(p.id)}>
          <img src={asset(p.figures[0].src)} loading="lazy" alt="" width="112" height="70"/>
          <div><h4>{t(p.title)} <ArrowUpRight size={17}/></h4><p>{t(p.role)}</p></div>
          <span>{p.stack.slice(0,2).join(' · ')}</span>
        </a>
        <CodeLink p={p}/>
      </article>)}
    </div>
  </section>
}
