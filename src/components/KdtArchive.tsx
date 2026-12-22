import { ExternalLink } from 'lucide-react'
import { KDT_REPO, kdtFolderUrl, kdtPhases, learningSection } from '../content/kdt'
import { useLang } from '../lib/i18n'

type Props = {
  activePhase: string
  onSelectPhase: (id: string) => void
  highlightedModule: number | null
}

/** Compact KDT 14-module archive with 4-phase pill tabs (default: AI Agents 14). */
export function KdtArchive({ activePhase, onSelectPhase, highlightedModule }: Props) {
  const { lang, t } = useLang()
  const phase = kdtPhases.find((p) => p.id === activePhase) ?? kdtPhases[3]

  const shortLabel = (id: string, range: string, title: string) =>
    lang === 'ko'
      ? `${id === 'agents' ? 'AI 에이전트' : title} ${range}`
      : `${title} ${range}`

  return (
    <section id="learning" className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900">
              {t(learningSection.title)}
              <span className="ml-2 font-mono text-[12.5px] font-medium text-slate-500">
                KDT · 14
              </span>
            </h2>
            <p className="mt-1 max-w-[60ch] text-[13.5px] text-slate-500">
              {t(learningSection.intro)}
            </p>
          </div>

          <a
            href={KDT_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            {t(learningSection.repoLink)}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 4-phase pill tabs */}
        <div
          role="tablist"
          aria-label={t(learningSection.title)}
          className="mt-6 flex flex-wrap gap-2"
        >
          {kdtPhases.map((p) => {
            const active = p.id === phase.id
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectPhase(p.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  active
                    ? 'border-accent-text bg-accent-text text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {shortLabel(p.id, p.range, t(p.title))}
              </button>
            )
          })}
        </div>

        {/* Compact module grid for active phase */}
        <div
          role="tabpanel"
          className={`mt-5 grid grid-cols-1 gap-3.5 ${
            phase.modules.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {phase.modules.map((mod) => {
            const isHi = highlightedModule === mod.n
            return (
              <article
                key={mod.n}
                id={`kdt-mod-${mod.n}`}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                  isHi
                    ? 'border-blue-300 bg-accent-soft'
                    : 'border-slate-200 bg-slate-50/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-accent-text">
                      {String(mod.n).padStart(2, '0')} · {mod.folder}
                    </span>
                    <a
                      href={kdtFolderUrl(mod.folder)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${mod.folder} — ${t(learningSection.folderLink)}`}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white hover:text-slate-900"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <h3 className="mt-1 text-[15px] font-bold text-slate-900">
                    {t(mod.title)}
                  </h3>
                  {mod.highlight && (
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-slate-600">
                      {t(mod.highlight)}
                    </p>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {mod.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-4 text-[13px] leading-[1.6] text-slate-500">
          {t(learningSection.bridge)}
        </p>
      </div>
    </section>
  )
}
