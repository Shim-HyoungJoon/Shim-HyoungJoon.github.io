import { ArrowUpRight, Plus } from 'lucide-react'
import { KDT_REPO, kdtFolderUrl, kdtPhases } from '../content/kdt'
import { profile, ui } from '../content/site'
import { useLang } from '../lib/i18n'

export function KdtArchive() {
  const {lang,t}=useLang()
  return <section id="learning" className="section wrap learning" tabIndex={-1}>
    <div className="section-title"><h2>{lang==='ko'?'학습 기록':'Learning archive'}</h2>
      <a className="text-link" href={profile.blog}>{t(ui.blog)} <ArrowUpRight size={17}/></a></div>
    <p>{lang==='ko'?'Python 기초부터 멀티 에이전트까지, 14개 모듈의 실습 코드입니다.':'Fourteen hands-on modules, from Python foundations to multi-agent systems.'}</p>
    {[...kdtPhases].reverse().map(phase=><details key={phase.id}>
      <summary><span>{phase.range}</span><strong>{t(phase.title)}</strong><p>{t(phase.keywords)}</p><Plus size={18}/></summary>
      <ul>{phase.modules.map(m=><li key={m.n}><a href={kdtFolderUrl(m.folder)} target="_blank" rel="noreferrer">
        <strong>{t(m.title)}</strong><span>{m.topics.join(' · ')}</span><ArrowUpRight size={17}/></a></li>)}</ul>
    </details>)}
    <a href={KDT_REPO} className="text-link">{lang==='ko'?'전체 실습 저장소':'Open the full repository'} <ArrowUpRight size={16}/></a>
  </section>
}
