import { useState } from 'react'
import { hero } from '../content/site'
import { useLang } from '../lib/i18n'

/**
 * Hand-crafted schematic SVG representing the AX "Signal Path":
 * Input → Model → Guardrail → Human Gate → Output, with a feedback return loop.
 */
export function HeroPipeline() {
  const { t } = useLang()
  const [active, setActive] = useState<string>('guard')

  const nodes = hero.pipeline
  const activeNode = nodes.find((n) => n.id === active) ?? nodes[2]

  // Node center positions in a 680x200 viewBox
  const xs = [72, 206, 340, 474, 608]
  const cy = 84

  return (
    <div className="crop-frame border border-rule-strong bg-surface p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5">
        <span className="font-mono text-[11px] font-medium tracking-wide text-ink-muted">
          {t(hero.figure)}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-signal-text">
          <span className="signal-dot h-2 w-2 rounded-full bg-signal" />
          ACTIVE · {t(activeNode.label)}
        </span>
      </div>

      <svg
        viewBox="0 0 680 184"
        role="img"
        aria-label={t(hero.figure)}
        className="h-auto w-full select-none overflow-visible"
      >
        <defs>
          <marker
            id="sig-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--signal)" />
          </marker>
          <marker
            id="ink-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--ink)" />
          </marker>
        </defs>

        {/* Subtle drafting baseline */}
        <line x1="16" y1={cy} x2="664" y2={cy} stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 4" />

        {/* Connectors */}
        {[0, 1, 2, 3].map((i) => {
          const x1 = xs[i] + (i === 3 ? 44 : 50)
          const x2 = xs[i + 1] - (i + 1 === 3 ? 46 : 52)
          const hot = i === 1 || i === 2
          return (
            <path
              key={i}
              pathLength={1}
              d={`M ${x1} ${cy} L ${x2} ${cy}`}
              fill="none"
              stroke={hot ? 'var(--signal)' : 'var(--ink)'}
              strokeWidth={hot ? 2 : 1.5}
              markerEnd={hot ? 'url(#sig-arrow)' : 'url(#ink-arrow)'}
              className="signal-line"
              style={{ animationDelay: `${0.08 * i}s` }}
            />
          )
        })}

        {/* Feedback return loop: Human gate → Model */}
        <path
          pathLength={1}
          d={`M ${xs[3]} ${cy + 44} L ${xs[3]} 154 L ${xs[1]} 154 L ${xs[1]} ${cy + 30}`}
          fill="none"
          stroke="var(--signal)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
          markerEnd="url(#sig-arrow)"
          opacity="0.8"
          className="signal-line"
          style={{ animationDelay: '0.35s' }}
        />
        <rect x="278" y="142" width="124" height="22" rx="3" fill="var(--surface)" stroke="var(--rule)" />
        <text
          x="340"
          y="157"
          textAnchor="middle"
          fontSize="10"
          fontFamily="var(--font-mono)"
          fill="var(--signal-text)"
        >
          FEEDBACK / EVAL
        </text>

        {/* Nodes */}
        {nodes.map((node, i) => {
          const cx = xs[i]
          const isGate = node.id === 'human'
          const isGuard = node.id === 'guard'
          const isSel = active === node.id
          const labelParts = isGate ? t(node.label).split(' ') : []

          return (
            <g
              key={node.id}
              transform={`translate(${cx}, ${cy})`}
              onMouseEnter={() => setActive(node.id)}
              onFocus={() => setActive(node.id)}
              onClick={() => setActive(node.id)}
              tabIndex={0}
              role="button"
              aria-label={`${t(node.label)}: ${t(node.hint)}`}
              className="cursor-pointer outline-none"
            >
              {/* Index tag */}
              <text
                y={isGate ? -52 : -38}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
                fill={isSel || isGuard || isGate ? 'var(--signal-text)' : 'var(--ink-muted)'}
              >
                0{i + 1}
              </text>

              {isGate ? (
                <polygon
                  points="0,-42 42,0 0,42 -42,0"
                  fill={isSel ? 'var(--signal-soft)' : 'var(--surface)'}
                  stroke={isSel ? 'var(--signal)' : 'var(--ink)'}
                  strokeWidth={isSel ? 2.25 : 1.5}
                />
              ) : (
                <rect
                  x="-50"
                  y="-24"
                  width="100"
                  height="48"
                  rx="4"
                  fill={isGuard ? 'var(--signal-text)' : isSel ? 'var(--ink)' : 'var(--paper)'}
                  stroke={isGuard || isSel ? 'var(--signal-text)' : 'var(--ink)'}
                  strokeWidth={isSel ? 2 : 1.5}
                />
              )}

              {isGate && labelParts.length === 2 ? (
                <text
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                  fill="var(--ink)"
                >
                  <tspan x="0" y="-2.5">{labelParts[0]}</tspan>
                  <tspan x="0" y="11.5">{labelParts[1]}</tspan>
                </text>
              ) : (
                <text
                  y="4"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                  fill={isGuard ? 'var(--paper)' : isSel && !isGate ? 'var(--paper)' : 'var(--ink)'}
                >
                  {t(node.label)}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* Active node caption bar */}
      <div className="mt-2 flex items-center justify-between gap-3 border-t border-rule pt-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-mono font-semibold text-signal-text">
            {String(nodes.findIndex((n) => n.id === activeNode.id) + 1).padStart(2, '0')}
          </span>
          <span className="font-semibold text-ink">{t(activeNode.label)}</span>
          <span className="text-ink-muted">— {t(activeNode.hint)}</span>
        </div>
        <span className="hidden font-mono text-[10.5px] text-ink-muted sm:inline">
          HOVER / FOCUS NODE
        </span>
      </div>
    </div>
  )
}
