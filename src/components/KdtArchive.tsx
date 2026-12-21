import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react'
import { KDT_REPO, kdtFolderUrl, kdtPhases, learningSection } from '../content/kdt'
import { useLang } from '../lib/i18n'

type Props = {
  openPhases: Record<string, boolean>
  onTogglePhase: (id: string) => void
  highlightedModule: number | null
}

export function KdtArchive({ openPhases, onTogglePhase, highlightedModule }: Props) {
  const { lang, t } = useLang()

  return (
    <section id="learning" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-signal-text">
              {t(learningSection.kicker)}
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.2] tracking-[-0.025em] text-ink">
              {t(learningSection.title)}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.65] text-ink-muted">
              {t(learningSection.intro)}
            </p>
          </div>

          <a
            href={KDT_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] border border-rule-strong bg-surface px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-ink"
          >
            {t(learningSection.repoLink)}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Visual 4-phase progression strip */}
        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {kdtPhases.map((phase, i) => {
            const open = !!openPhases[phase.id]
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => onTogglePhase(phase.id)}
                className={`flex cursor-pointer flex-col items-start border p-3 text-left transition-colors ${
                  open
                    ? 'border-signal bg-signal-soft'
                    : 'border-rule-strong bg-surface hover:border-ink'
                }`}
              >
                <span className="font-mono text-[10.5px] font-semibold text-signal-text">
                  PHASE 0{i + 1} · {phase.range}
                </span>
                <span className="mt-1 text-sm font-bold text-ink">{t(phase.title)}</span>
                <span className="mt-0.5 font-mono text-[10.5px] text-ink-muted">
                  {learningSection.modulesCount[lang](phase.modules.length)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Accordion timeline */}
        <div className="mt-6 space-y-3">
          {kdtPhases.map((phase, phaseIdx) => {
            const isOpen = !!openPhases[phase.id]
            return (
              <div
                key={phase.id}
                className="border border-rule-strong bg-surface"
              >
                <button
                  type="button"
                  onClick={() => onTogglePhase(phase.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-paper/60"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-xs font-semibold text-signal-text">
                      0{phaseIdx + 1} · [{phase.range}]
                    </span>
                    <span className="text-[16px] font-bold text-ink">{t(phase.title)}</span>
                    <span className="text-[13.5px] text-ink-muted">{t(phase.summary)}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <span className="hidden sm:inline">
                      {isOpen ? t(learningSection.collapse) : t(learningSection.expand)}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180 text-signal-text' : ''}`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-rule px-5 py-5">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {phase.modules.map((mod) => {
                        const isHi = highlightedModule === mod.n
                        return (
                          <article
                            key={mod.n}
                            id={`kdt-mod-${mod.n}`}
                            className={`flex flex-col justify-between border p-4 transition-colors ${
                              isHi
                                ? 'border-signal bg-signal-soft'
                                : 'border-rule bg-paper/75'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] font-semibold text-signal-text">
                                  M{String(mod.n).padStart(2, '0')} · {mod.folder}
                                </span>
                                <a
                                  href={kdtFolderUrl(mod.folder)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${mod.folder} — ${t(learningSection.folderLink)}`}
                                  className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-ink-muted hover:text-signal-text"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              </div>
                              <h3 className="mt-1.5 text-[15px] font-bold text-ink">
                                {t(mod.title)}
                              </h3>
                              {mod.highlight && (
                                <p className="mt-2 text-[12.5px] leading-[1.55] text-ink">
                                  {t(mod.highlight)}
                                </p>
                              )}
                            </div>

                            <div className="mt-3 flex flex-wrap gap-1">
                              {mod.topics.map((topic) => (
                                <span
                                  key={topic}
                                  className="rounded-[2px] border border-rule bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bridge callout connecting KDT -> Orbit / CueCraft */}
        <div className="mt-6 flex items-start gap-3 border-l-2 border-signal bg-surface px-4 py-3.5 text-[14px] leading-[1.6] text-ink">
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-signal-text" />
          <p>{t(learningSection.bridge)}</p>
        </div>
      </div>
    </section>
  )
}
