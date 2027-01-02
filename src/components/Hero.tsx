import { ArrowDown, Download } from 'lucide-react'
import { profile, ui } from '../content/site'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'

export function Resume() {
  const {t} = useLang()
  return <a className="btn secondary" download href={asset(profile.resume)}><Download size={17}/>{t(ui.resume)}</a>
}

export function Hero() {
  const {lang,t} = useLang()
  const ko = lang === 'ko'
  return <section className="hero" id="top" tabIndex={-1} aria-labelledby="hero-title">
    <div className="wrap intro">
      <div className="intro-title">
        <div className="eyebrow"><i/> AX ENGINEER</div>
        <h1 id="hero-title">{ko?<>AI로 반복 업무를 줄이는<br/>엔지니어 <em>심형준</em>입니다.</>:<>I’m <em>HyoungJoon Shim.</em><br/>I build AI tools for teams.</>}</h1>
      </div>
      <div className="intro-body">
        <p>{ko?'기획서를 읽고 테스트하는 에이전트부터 게임 사운드 제작 도구까지, AI가 처리할 일과 사람이 확인할 지점을 나눠 설계합니다.':'From software tests to game audio, I design workflows that automate repetitive steps and give people control over the decisions.'}</p>
        <div className="actions"><a className="btn primary" href="#projects">{ko?'프로젝트 보기':'View projects'} <ArrowDown size={17}/></a><Resume/></div>
      </div>
      <div className="portrait">
        <svg className="contours" viewBox="0 0 650 350" fill="none" aria-hidden="true">
          {Array.from({length:31},(_,i)=><path key={i} stroke="currentColor" strokeWidth=".85"
            d={'M0 '+(194+i*3)+' C137 '+(340-i*8)+' 168 '+(16+i*11)+' 306 '+(94+i*4)+' S521 '+(370-i*9)+' 650 '+(47+i*6)}/>)}
        </svg>
        <div className="headshot">
          <img alt={t(profile.name)} fetchPriority="high" width={708} height={944} src={asset(profile.photo)}/>
          <i/><i/><i/><i/>
        </div>
      </div>
    </div>
  </section>
}
