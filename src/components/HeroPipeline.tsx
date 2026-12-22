import { useState } from 'react'
import { hero } from '../content/site'
import { useLang } from '../lib/i18n'

/**
 * The AX "Signal Path": Input → Model → Guardrail → Human gate → Output,
 * with a feedback loop from the human gate back into the model.
 * Desktop/tablet: interactive SVG schematic. Phones: a legible vertical list.
 */

// Geometry (viewBox 680 × 180)
const XS = [72, 206, 340, 474, 608]
const CY = 88
const BOX_HALF = 50 // rect half-width
const GATE_R = 42 // diamond half-diagonal
const INDEX_Y = -54 // shared baseline for the 01–05 labels
const LOOP_Y = 158

export function HeroPipeline() {
  const { t } = useLang()
  const [active, setActive] = useState<string>('guard')

  const nodes = hero.pipeline
  const activeIdx = Math.max(0, nodes.findIndex((n) => n.id === active))
  const activeNode = nodes[activeIdx]

  const halfWidth = (i: number) => (nodes[i].id === 'human' ? GATE_R : BOX_HALF)

  return (
    <figure className="crop-frame border border-rule-strong bg-surface p-4 sm:p-5">
      <figcaption className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5">
        <span className="font-mono text-[11px] font-medium tracking-wide text-ink-muted">{t(hero.figure)}</span>
        <span className="hidden items-center gap-1.5 font-mono text-[11px] text-signal-text sm:inline-flex">
          <span aria-hidden="true" className="signal-dot h-2 w-2 rounded-full bg-signal" />
          {String(activeIdx + 1).padStart(2, '0')} · {t(activeNode.label)}
        </span>
      </figcaption>

      {/* Phones: vertical, fully legible list */}
      <ol className="relative space-y-2 sm:hidden">
        {nodes.map((node, i) => {
          const hot = node.id === 'guard' || node.id === 'human'
          return (
            <li key={node.id} className="relative flex items-center gap-3">
              {i < nodes.length - 1 && (
                <span aria-hidden="true" className="absolute left-[15px] top-8 h-[calc(100%-1rem)] w-px bg-rule-strong" />
              )}
              <span
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center font-mono text-[11px] font-semibold ${
                  node.id === 'human'
                    ? 'rotate-45 border-[1.5px] border-ink bg-surface'
                    : node.id === 'guard'
                      ? 'rounded-[3px] bg-signal-text text-paper'
                      : 'rounded-[3px] border-[1.5px] border-ink bg-paper text-ink'
                }`}
              >
                <span className={node.id === 'human' ? '-rotate-45' : ''}>{String(i + 1).padStart(2, '0')}</span>
              </span>
              <span className="min-w-0">
                <span className={`block text-[14.5px] font-semibold ${hot ? 'text-signal-text' : 'text-ink'}`}>
                  {t(node.label)}
                </span>
                <span className="block text-[12.5px] text-ink-muted">{t(node.hint)}</span>
              </span>
            </li>
          )
        })}
        <li className="pl-11 font-mono text-[10.5px] text-signal-text">↺ {t(hero.feedback)}</li>
      </ol>

      {/* Tablet & desktop: interactive schematic */}
      <svg
        viewBox="0 0 680 180"
        role="group"
        aria-label={t(hero.figure)}
        className="hidden h-auto w-full select-none overflow-visible sm:block"
      >
        <defs>
          <marker id="sig-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--signal)" />
          </marker>
          <marker id="ink-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--ink)" />
          </marker>
        </defs>

        {/* Drafting baseline */}
        <line x1="12" y1={CY} x2="668" y2={CY} stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 4" />

        {/* Connectors (uniform 1.5 stroke; the guarded segment runs in the accent) */}
        {[0, 1, 2, 3].map((i) => {
          const x1 = XS[i] + halfWidth(i) + 4
          const x2 = XS[i + 1] - halfWidth(i + 1) - 4
          const hot = i === 1 || i === 2
          return (
            <path
              key={i}
              pathLength={1}
              d={`M ${x1} ${CY} L ${x2} ${CY}`}
              fill="none"
              stroke={hot ? 'var(--signal)' : 'var(--ink)'}
              strokeWidth="1.5"
              markerEnd={hot ? 'url(#sig-arrow)' : 'url(#ink-arrow)'}
              className="signal-line"
              style={{ animationDelay: `${0.08 * i}s` }}
            />
          )
        })}

        {/* Feedback loop: human gate → model */}
        <path
          pathLength={1}
          d={`M ${XS[3]} ${CY + GATE_R + 4} L ${XS[3]} ${LOOP_Y} L ${XS[1]} ${LOOP_Y} L ${XS[1]} ${CY + 24 + 4}`}
          fill="none"
          stroke="var(--signal)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          markerEnd="url(#sig-arrow)"
          className="signal-line"
          style={{ animationDelay: '0.35s' }}
        />
        <rect x="276" y={LOOP_Y - 11} width="128" height="22" rx="3" fill="var(--surface)" stroke="var(--rule-strong)" />
        <text x="340" y={LOOP_Y + 3.5} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--signal-text)">
          {t(hero.feedback)}
        </text>

        {/* Nodes */}
        {nodes.map((node, i) => {
          const isGate = node.id === 'human'
          const isGuard = node.id === 'guard'
          const isSel = active === node.id
          const words = t(node.label).split(' ')

          return (
            <g
              key={node.id}
              transform={`translate(${XS[i]}, ${CY})`}
              onMouseEnter={() => setActive(node.id)}
              onFocus={() => setActive(node.id)}
              onClick={() => setActive(node.id)}
              tabIndex={0}
              role="button"
              aria-pressed={isSel}
              aria-label={`${String(i + 1).padStart(2, '0')} ${t(node.label)} — ${t(node.hint)}`}
              className="cursor-pointer outline-none"
            >
              <text
                y={INDEX_Y}
                textAnchor="middle"
                fontSize="10"
                fontFamily="var(--font-mono)"
                fontWeight={isSel ? 600 : 400}
                fill={isSel ? 'var(--signal-text)' : 'var(--ink-muted)'}
              >
                {String(i + 1).padStart(2, '0')}
              </text>

              {isGate ? (
                <polygon
                  points={`0,${-GATE_R} ${GATE_R},0 0,${GATE_R} ${-GATE_R},0`}
                  fill={isSel ? 'var(--signal-soft)' : 'var(--surface)'}
                  stroke={isSel ? 'var(--signal-text)' : 'var(--ink)'}
                  strokeWidth={isSel ? 2 : 1.5}
                />
              ) : (
                <rect
                  x={-BOX_HALF}
                  y="-24"
                  width={BOX_HALF * 2}
                  height="48"
                  rx="4"
                  fill={isGuard ? 'var(--signal-text)' : isSel ? 'var(--ink)' : 'var(--paper)'}
                  stroke={isGuard ? 'var(--signal-text)' : 'var(--ink)'}
                  strokeWidth={isSel ? 2 : 1.5}
                />
              )}

              {/* Selection tick under rectangular nodes (gate already has the feedback stem below it) */}
              {isSel && !isGate && (
                <line
                  x1="-14"
                  x2="14"
                  y1="33"
                  y2="33"
                  stroke="var(--signal)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}

              <text
                textAnchor="middle"
                fontSize={isGate ? 10.5 : 12}
                fontWeight="600"
                fontFamily="var(--font-sans)"
                fill={isGate ? 'var(--ink)' : isGuard || isSel ? 'var(--paper)' : 'var(--ink)'}
              >
                {isGate && words.length === 2 ? (
                  <>
                    <tspan x="0" y="-2.5">{words[0]}</tspan>
                    <tspan x="0" y="11.5">{words[1]}</tspan>
                  </>
                ) : (
                  <tspan x="0" y="4.5">{t(node.label)}</tspan>
                )}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Active stage caption (tablet & desktop) */}
      <div className="mt-3 hidden items-center justify-between gap-3 border-t border-rule pt-2.5 text-[12.5px] sm:flex" aria-live="polite">
        <p className="flex items-baseline gap-2">
          <span className="font-mono font-semibold text-signal-text">{String(activeIdx + 1).padStart(2, '0')}</span>
          <span className="font-semibold text-ink">{t(activeNode.label)}</span>
          <span className="text-ink-muted">— {t(activeNode.hint)}</span>
        </p>
        <span className="font-mono text-[10.5px] text-ink-muted">{t(hero.figureHint)}</span>
      </div>
    </figure>
  )
}
