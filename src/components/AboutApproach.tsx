import { ArrowUpRight } from 'lucide-react'
import { examples } from '../content/capabilities'
import { useLang } from '../lib/i18n'
import { useProjectLink } from './ProjectsSection'

export function AboutSection() {
  const {lang,t}=useLang()
  const url=useProjectLink()
  const ko=lang==='ko'
  return <section id="about" className="about" tabIndex={-1}>
    <div className="wrap section about-inner">
      <div><h2>{ko?'소개':'About me'}</h2>
        <p>{ko?'건축공학을 공부할 때는 복잡한 구조를 도면으로 옮겼습니다. 지금은 AI가 들어가는 업무를 설계할 때 입력부터 결과를 확인하는 사람까지 순서대로 그려 봅니다.':'I studied architectural engineering, where I learned to describe complex structures with drawings. Today I map AI workflows from the first input to the person reviewing the result.'}</p>
        <p>{ko?'Orbit에서는 테스트가 어떤 요구사항을 확인했는지 추적할 수 있게 했습니다. CueCraft에서는 같은 소리를 다시 생성하지 않고도 편집 전후를 들어볼 수 있게 했습니다.':'In Orbit, I made it possible to trace a test to its requirement. In CueCraft, I built a way to compare edits without regenerating the original sound.'}</p>
        <div className="education">
          <div><small>2026.05 – 12</small><strong>{ko?'코리아AI아카데미 강남점 · KDT':'Korea AI Academy, Gangnam · KDT'}</strong>
            <p>{ko?'랭체인을 활용한 AI영상 객체 탐지 분석 플랫폼 구축과정':'AI video object detection and analysis with LangChain'}</p></div>
          <div><small>{ko?'학사':'B.S.'}</small><strong>{ko?'서울과학기술대학교 건축공학과':'Architectural Engineering, SeoulTech'}</strong></div>
        </div>
      </div>
      <div><h2>{ko?'기술과 적용 사례':'Tools in practice'}</h2>
        <ul>{examples.map(item=><li key={item.id}>
          <a data-route href={url(item.id)}><div><strong>{t(item.title)}</strong><p>{item.tools}</p></div><ArrowUpRight size={19}/></a>
        </li>)}</ul>
      </div>
    </div>
  </section>
}
