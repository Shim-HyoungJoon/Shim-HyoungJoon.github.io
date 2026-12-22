import { useRef, type KeyboardEvent } from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { projectById, projects } from '../content/projects'
import { projectsSection, ui } from '../content/site'
import type { Project, ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'

type Props = {
  activeProjectId: ProjectId
  onSelectProject: (id: ProjectId) => void
  onOpenDetail: (id: ProjectId) => void
}

const aiProjects = projects.filter((p) => p.category === 'ai')
const fullstackProjects = projects.filter((p) => p.category === 'fullstack')
const orderedIds = projects.map((p) => p.id)

export function ProjectsSection({
  activeProjectId,
  onSelectProject,
  onOpenDetail,
}: Props) {
  const { t } = useLang()
  const active = projectById(activeProjectId) ?? projects[0]
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentId: ProjectId) => {
    const idx = orderedIds.indexOf(currentId)
    let nextIdx = -1
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIdx = (idx + 1) % orderedIds.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + orderedIds.length) % orderedIds.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = orderedIds.length - 1
    if (nextIdx >= 0) {
      e.preventDefault()
      const nextId = orderedIds[nextIdx]
      onSelectProject(nextId)
      tabRefs.current[nextId]?.focus()
    }
  }

  const renderDesktopTab = (p: Project) => {
    const isActive = p.id === active.id
    return (
      <button
        key={p.id}
        ref={(el) => {
          tabRefs.current[p.id] = el
        }}
        id={`proj-tab-${p.id}`}
        type="button"
        role="tab"
        aria-selected={isActive}
        aria-controls="proj-showcase-panel"
        tabIndex={isActive ? 0 : -1}
        onClick={() => onSelectProject(p.id)}
        onKeyDown={(e) => handleTabKeyDown(e, p.id)}
        className={`relative flex w-full cursor-pointer flex-col items-start rounded-xl border px-4 py-3 text-left transition-all ${
          isActive
            ? 'border-accent/40 bg-accent-soft/80 ring-1 ring-accent/20'
            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
        }`}
      >
        {isActive && (
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 left-0 top-2.5 w-1 rounded-r-full bg-accent"
          />
        )}
        <span
          className={`text-[14.5px] leading-snug tracking-tight ${
            isActive ? 'font-bold text-slate-900' : 'font-semibold text-slate-800'
          }`}
        >
          {t(p.title)}
        </span>
        <span
          className={`mt-1 text-[12px] leading-tight ${
            isActive ? 'font-medium text-accent-text' : 'text-slate-500'
          }`}
        >
          {t(p.tabTag)}
        </span>
      </button>
    )
  }

  return (
    <section id="projects" className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="mb-6">
          <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900 sm:text-[1.5rem]">
            {t(projectsSection.title)}
          </h2>
          <p className="mt-1 text-[13.5px] text-slate-500">
            {t(projectsSection.subtitle)}
          </p>
        </div>

        {/* Mobile / Tablet horizontal scrollable tab strip (<lg) */}
        <div
          role="tablist"
          aria-label={t(projectsSection.title)}
          className="mb-4 flex gap-2 overflow-x-auto pb-2 lg:hidden"
        >
          {projects.map((p) => {
            const isActive = p.id === active.id
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="proj-showcase-panel"
                onClick={() => onSelectProject(p.id)}
                className={`shrink-0 cursor-pointer rounded-xl border px-3.5 py-2 text-left transition-colors ${
                  isActive
                    ? 'border-accent/40 bg-accent-soft/80 text-accent-text ring-1 ring-accent/20'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="block text-[13px] font-bold leading-tight text-slate-900">
                  {t(p.title)}
                </span>
                <span
                  className={`mt-0.5 block text-[11px] leading-tight ${
                    isActive ? 'font-medium text-accent-text' : 'text-slate-500'
                  }`}
                >
                  {t(p.tabTag)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Desktop split: Left 6-project tab list + Right active showcase panel */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column (desktop only) */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={t(projectsSection.title)}
            className="hidden space-y-5 lg:col-span-4 lg:block xl:col-span-3"
          >
            <div>
              <p className="mb-2 px-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {t(projectsSection.filters.ai)} ({aiProjects.length})
              </p>
              <div className="space-y-2">{aiProjects.map(renderDesktopTab)}</div>
            </div>

            <div>
              <p className="mb-2 px-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {t(projectsSection.filters.fullstack)} ({fullstackProjects.length})
              </p>
              <div className="space-y-2">{fullstackProjects.map(renderDesktopTab)}</div>
            </div>
          </div>

          {/* Right Column: Active Project Live Showcase */}
          <div
            id="proj-showcase-panel"
            role="tabpanel"
            aria-labelledby={`proj-tab-${active.id}`}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-8 xl:col-span-9"
          >
            {/* Top wide real running screenshot (clickable to open dedicated detail page) */}
            <button
              type="button"
              onClick={() => onOpenDetail(active.id)}
              aria-label={`${t(active.title)} — ${t(projectsSection.viewFull)}`}
              className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-slate-100 bg-slate-50 text-left lg:aspect-auto lg:h-[340px] xl:h-[380px]"
            >
              {active.heroImage && (
                <img
                  key={active.heroImage.src}
                  src={asset(active.heroImage.src)}
                  alt={t(active.heroImage.alt)}
                  loading="eager"
                  decoding="async"
                  className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.015] ${
                    active.heroImage.fit === 'contain'
                      ? 'object-contain bg-white p-2'
                      : 'object-cover object-top'
                  }`}
                />
              )}
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-900/85 px-3 py-1.5 text-[11.5px] font-semibold text-white opacity-0 shadow-sm backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {t(projectsSection.viewFull)}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>

            {/* Body */}
            <div className="p-5 sm:p-6">
              {/* Meta row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded-md px-2.5 py-0.5 text-[11px] font-semibold ${
                      active.team.solo
                        ? 'bg-accent-soft text-accent-text'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {active.team.solo ? t(ui.solo) : t(ui.team(active.team.size))}
                  </span>
                  {active.refactorPlanned && (
                    <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                      {t(ui.refactor)}
                    </span>
                  )}
                </div>

                <a
                  href={active.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[12px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                >
                  GitHub
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Title & concise summary */}
              <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {t(active.title)}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.65] text-slate-600">
                {t(active.oneLiner)}
              </p>

              {/* Role callout */}
              <div className="mt-4 rounded-xl bg-slate-50 px-3.5 py-2.5 text-[13.5px] leading-[1.5]">
                <span className="mr-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-accent-text">
                  {t(ui.myRole)}
                </span>
                <span className="font-semibold text-slate-900">{t(active.role)}</span>
              </div>

              {/* Verified metrics strip (omitted cleanly when empty) */}
              {active.metrics.length > 0 && (
                <div
                  className={`mt-4 grid grid-cols-2 gap-2.5 ${
                    active.metrics.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
                  }`}
                >
                  {active.metrics.slice(0, 4).map((m, i) => (
                    <div
                      key={i}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <span className="tnum font-mono text-[15px] font-bold text-slate-900">
                          {m.value}
                        </span>
                        {m.scope === 'team' && (
                          <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                            {t(ui.teamResult)}
                          </span>
                        )}
                      </div>
                      <span className="mt-1 text-[11.5px] leading-[1.35] text-slate-600">
                        {t(m.label)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech stack + Primary Case Study CTA */}
              <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {active.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11.5px] font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                  {active.stack.length > 5 && (
                    <span className="px-1 py-0.5 font-mono text-[11px] text-slate-500">
                      +{active.stack.length - 5}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDetail(active.id)}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-accent-text"
                >
                  <span>{t(projectsSection.viewFull)}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
