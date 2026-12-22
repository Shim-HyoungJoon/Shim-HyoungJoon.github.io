import type { PipelineNode } from '../content/types'
import { useLang } from '../lib/i18n'

type Props = {
  nodes: PipelineNode[]
}

/** Clean blue/slate architecture pipeline used inside the project detail drawer. */
export function MiniPipeline({ nodes }: Props) {
  const { t } = useLang()

  return (
    <div className="overflow-x-auto pb-1">
      <div className="inline-flex min-w-full flex-wrap items-center gap-x-1.5 gap-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
        {nodes.map((node, i) => (
          <div key={node.id} className="inline-flex items-center gap-1.5">
            {node.gate ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold ${
                  node.owned
                    ? 'border-blue-300 bg-accent-soft text-accent-text'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                <span className="inline-block h-2 w-2 rotate-45 border-[1.5px] border-current" />
                {t(node.label)}
              </span>
            ) : (
              <span
                className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] font-semibold ${
                  node.owned
                    ? 'border-accent-text bg-accent-text text-white'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {t(node.label)}
              </span>
            )}
            {i < nodes.length - 1 && (
              <span className="font-mono text-xs text-slate-400" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
