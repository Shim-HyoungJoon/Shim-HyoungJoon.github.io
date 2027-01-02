import { ArrowRight } from 'lucide-react'
import type { Project } from '../content/types'
import { useLang } from '../lib/i18n'

export function MiniPipeline({nodes}:{nodes:Project['flow']}) {
  const {lang,t} = useLang()
  return <div className="pipeline">
    <ol>{nodes.map((node,i)=><li key={node.label.en}>
      {i>0&&<ArrowRight size={14} aria-hidden="true"/>}
      <span className={node.mine?'owned':''}>{t(node.label)}
      {node.mine&&<b aria-hidden="true">●</b>}</span>
    </li>)}</ol>
    <p><b>●</b> {lang==='ko'?'직접 참여한 단계':'Stages I worked on'}</p>
  </div>
}
