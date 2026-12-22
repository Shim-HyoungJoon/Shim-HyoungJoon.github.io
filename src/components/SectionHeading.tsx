import type { ReactNode } from 'react'

type Props = {
  /** Drafting-sheet section number, e.g. "02". */
  index: string
  kicker: string
  title: string
  intro?: string
  /** Optional element aligned to the right of the heading on wide screens. */
  aside?: ReactNode
  id?: string
}

/** Shared section header so every section keeps the same rhythm and hierarchy. */
export function SectionHeading({ index, kicker, title, intro, aside, id }: Props) {
  return (
    <div className="flex flex-col justify-between gap-5 border-b border-rule pb-7 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        <p className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-signal-text">
          <span className="text-ink">§{index}</span>
          <span aria-hidden="true" className="h-px w-6 bg-rule-strong" />
          <span>{kicker}</span>
        </p>
        <h2
          id={id}
          className="mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.2] tracking-[-0.025em] text-ink"
        >
          {title}
        </h2>
        {intro && <p className="mt-3 text-[15px] leading-[1.7] text-ink-muted">{intro}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  )
}
