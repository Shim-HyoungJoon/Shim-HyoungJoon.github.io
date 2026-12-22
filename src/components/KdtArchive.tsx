import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react'
import { KDT_REPO, kdtFolderUrl, kdtPhases, learningSection } from '../content/kdt'
import type { ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'

type Props = {
  activePhase: string
  onSelectPhase: (id: string) => void
  highlightedModule: number | null
  onJumpToProject: (id: ProjectId) => void
}

/** Visual 4-stage connected KDT learning roadmap with interactive stage detail panel. */
export function KdtArchive({
  activePhase,
  onSelectPhase,
  highlightedModule,
  onJumpToProject,
}: Props) {
  const { lang, t } = useLang()
  const phase = kdtPhases.find((p) => p.id === activePhase) ?? kdtPhases[3]

  return (
    <section id="learning" className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900 sm:text-[1.5rem]">
              {t(learningSection.title)}
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slate-600">
              {t(learningSection.subtitle)}
            </p>
          </div>

          <a
            href={KDT_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            {t(learningSection.repoLink)}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 4-Stage Connected Stepper */}
        <div
          role="tablist"
          aria-label={t(learningSection.title)}
          className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {kdtPhases.map((p, i) => {
            const active = p.id === phase.id
            return (
              <div key={p.id} className="relative flex items-stretch">
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectPhase(p.id)}
                  className={`flex w-full cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-accent/45 bg-accent-soft/80 ring-1 ring-accent/20'
                      : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 font-mono text-[11px] font-bold ${
                        active
                          ? 'bg-accent-text text-white'
                          : 'bg-white text-slate-700 ring-1 ring-slate-200'
                      }`}
                    >
                      {p.step}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-medium ${
                        active ? 'text-accent-text' : 'text-slate-500'
                      }`}
                    >
                      {learningSection.modulesLabel[lang](p.range)}
                    </span>
                  </div>

                  <span className="mt-3 text-[15px] font-bold tracking-tight text-slate-900">
                    {t(p.title)}
                  </span>
                  <span className="mt-1 text-[12px] leading-[1.45] text-slate-600">
                    {t(p.keywords)}
                  </span>
                </button>

                {/* Directional connector arrow between stages on desktop */}
                {i < kdtPhases.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[11px] top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 lg:flex"
                  >
                    <ChevronRight className="h-3 w-3" />
                  </span>
                )}
              </div>
            )
          })}
        </div>

        {/* Selected Stage Detail Panel */}
        <div
          role="tabpanel"
          className={`mt-5 grid grid-cols-1 gap-4 ${
            phase.modules.length === 1
              ? 'md:grid-cols-1'
              : phase.modules.length >= 3
                ? 'md:grid-cols-2 xl:grid-cols-3'
                : 'md:grid-cols-2'
          }`}
        >
          {phase.modules.map((mod) => {
            const isHi = highlightedModule === mod.n
            const isAgentHero = mod.n === 14
            return (
              <article
                key={mod.n}
                id={`kdt-mod-${mod.n}`}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  isHi
                    ? 'border-blue-300 bg-accent-soft'
                    : isAgentHero
                      ? 'border-slate-200 bg-slate-50/80'
                      : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11.5px] font-semibold text-accent-text">
                      {String(mod.n).padStart(2, '0')} · {mod.folder}
                    </span>
                    <a
                      href={kdtFolderUrl(mod.folder)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${mod.folder} — ${t(learningSection.folderLink)}`}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                    >
                      <span className="hidden sm:inline">{t(learningSection.folderLink)}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <h3 className={`mt-1.5 font-bold text-slate-900 ${isAgentHero ? 'text-lg' : 'text-[15.5px]'}`}>
                    {t(mod.title)}
                  </h3>

                  {mod.highlight && (
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slate-600">
                      {t(mod.highlight)}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {mod.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[11.5px] font-medium text-slate-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>

        {/* Bottom Bridge Banner: Study -> Shipped Projects */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-blue-200/80 bg-accent-soft/60 px-5 py-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-accent-text">
              {t(learningSection.bridgeLabel)}
            </p>
            <p className="mt-1 text-[13.5px] leading-[1.55] text-slate-700">
              {t(learningSection.bridge)}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {(
              [
                { id: 'orbit', label: 'Orbit' },
                { id: 'cuecraft', label: 'CueCraft Studio' },
              ] as const
            ).map((target) => (
              <button
                key={target.id}
                type="button"
                onClick={() => onJumpToProject(target.id)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-accent-text transition-colors hover:border-accent-text hover:bg-accent-text hover:text-white"
              >
                {target.label}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
