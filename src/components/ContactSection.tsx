import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile, ui } from '../content/site'
import { useLang } from '../lib/i18n'
import { Resume } from './Hero'

export function ContactSection() {
  const {t,lang}=useLang()
  const ko=lang==='ko'
  const [status, setStatus]=useState('')
  const timer=useRef<number>(0)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus(t(ui.copied))
    } catch {setStatus(ko?'주소를 선택해 복사해 주세요.':'Select the address to copy it.')}
    clearTimeout(timer.current)
    timer.current=window.setTimeout(()=>setStatus(''),2500)
  }
  return <footer id="contact" tabIndex={-1}>
    <div className="wrap">
      <div className="contact">
        <div>
          <h2>{ko?'연락처':'Get in touch'}</h2>
          <p>{ko?'신입 AX·AI 엔지니어 포지션과 프로젝트 협업에 관심이 있습니다.':'Open to entry-level AX and AI engineering roles and project collaborations.'}</p>
          <div className="email"><a href={'mailto:'+profile.email}>{profile.email}</a>
            <button type="button" onClick={copy} aria-label={t(ui.copy)} title={t(ui.copy)}>{status===t(ui.copied)?<Check size={18}/>:<Copy size={18}/>}</button>
          </div>
          <span className="feedback" role="status">{status}</span>
        </div>
        <div className="actions"><a href={profile.github}>GitHub <ArrowUpRight size={16}/></a>
          <a href={profile.blog}>{t(ui.blog)} <ArrowUpRight size={16}/></a><Resume/></div>
      </div>
      <div className="copyright"><span>© {new Date().getFullYear()} HyoungJoon Shim</span>
        <a href="#main">{ko?'맨 위로':'Back to top'} <ArrowUp size={15}/></a>
      </div>
    </div>
  </footer>
}
