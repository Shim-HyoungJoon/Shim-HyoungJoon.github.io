import type { PipelineNode } from '../content/types'
import { useLang } from '../lib/i18n'

type Props = {
  nodes: PipelineNode[]
  compact?: boolean
}

/**
 * Compact architectural pipeline used on project cards and inside the detail drawer.
 * Owned nodes highlight in --signal; human approval gates render as rotated diamonds.
 */
export function MiniPipeline({ nodes, compact = false }: Props) {
  const { t } = useLang()

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-y-1.5 gap-x-1" aria-label="Architecture flow">
        {nodes.map((node, i) => (
          <div key={node.id} className="inline-flex items-center gap-1">
            {node.gate ? (
              <span
                className={`inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none ${
                  node.owned
                    ? 'border-signal bg-signal-soft text-signal-text'
                    : 'border-rule-strong bg-surface text-ink-muted'
                }`}
              >
                <span className="inline-block h-1.5 w-1.5 rotate-45 border border-current" />
                {t(node.label)}
              </span>
            ) : (
              <span
                className={`rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                  node.owned
                    ? 'border-signal-text bg-signal-text text-paper font-medium'
                    : 'border-rule bg-paper text-ink-muted'
                }`}
              >
                {t(node.label)}
              </span>
            )}
            {i < nodes.length - 1 && (
              <span className="font-mono text-[10px] text-ink-muted/60" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto pb-1">
      <div className="inline-flex min-w-full flex-wrap items-center gap-x-1.5 gap-y-2 rounded-[4px] border border-rule bg-paper/70 p-3.5">
        {nodes.map((node, i) => (
          <div key={node.id} className="inline-flex items-center gap-1.5">
            {node.gate ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1.5 font-mono text-[11px] font-semibold ${
                  node.owned
                    ? 'border-signal bg-signal-soft text-signal-text'
                    : 'border-ink/40 bg-surface text-ink'
                }`}
              >
                <span className="inline-block h-2 w-2 rotate-45 border-[1.5px] border-current" />
                {t(node.label)}
              </span>
            ) : (
              <span
                className={`rounded-[3px] border px-2.5 py-1.5 text-[11.5px] font-semibold ${
                  node.owned
                    ? 'border-signal-text bg-signal-text text-paper'
                    : 'border-rule-strong bg-surface text-ink'
                }`}
              >
                {t(node.label)}
              </span>
            )}
            {i < nodes.length - 1 && (
              <span className="font-mono text-xs text-ink-muted" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
