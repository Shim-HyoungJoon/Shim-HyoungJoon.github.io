import { ArrowUpRight, ExternalLink, Wrench } from 'lucide-react'
import { projects } from '../content/projects'
import { ui, workSection } from '../content/site'
import type { Project, ProjectId, Tier } from '../content/types'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { MiniPipeline } from './MiniPipeline'

type Props = { onOpenProject: (id: ProjectId) => void }

const TIERS: Tier[] = ['flagship', 'applied', 'foundation']

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { t } = useLang()
  const isFlagship = project.tier === 'flagship'

  return (
    <article
      className={`crop-frame group flex h-full flex-col border border-rule-strong bg-surface transition-colors hover:border-ink ${
        isFlagship ? 'p-6' : 'p-5'
      }`}
    >
      {/* Top badges */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-[2px] border px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
              project.team.solo
                ? 'border-signal-text bg-signal-text text-paper'
                : 'border-ink/25 bg-tint text-ink'
            }`}
          >
            {project.team.solo ? t(ui.solo) : t(ui.team(project.team.size))}
          </span>
          {project.refactorPlanned && (
            <span className="inline-flex items-center gap-1 rounded-[2px] border border-rule-strong bg-paper px-2 py-0.5 font-mono text-[10.5px] font-medium text-ink-muted">
              <Wrench className="h-3 w-3" />
              {t(ui.refactor)}
            </span>
          )}
        </div>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t(project.title)} — ${t(ui.viewRepo)}`}
          className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-signal-text"
        >
          GitHub
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Title + optional mark */}
      <div className="mt-4 flex items-start gap-3">
        {project.icon && project.id === 'cuecraft' && (
          <img
            src={asset(project.icon)}
            alt=""
            className="mt-0.5 h-10 w-10 shrink-0 rounded-[4px] border border-rule object-cover"
            loading="lazy"
          />
        )}
        <div className="min-w-0">
          <h4
            className={`font-bold tracking-tight text-ink ${
              isFlagship ? 'text-[1.45rem] leading-[1.2]' : 'text-[1.25rem] leading-[1.25]'
            }`}
          >
            <button
              type="button"
              onClick={onOpen}
              className="cursor-pointer text-left transition-colors group-hover:text-signal-text"
            >
              {t(project.title)}
            </button>
          </h4>
          {project.id === 'malware' && project.icon && (
            <img
              src={asset(project.icon)}
              alt=""
              className="mt-2 h-6 w-auto max-w-[140px] object-contain opacity-90"
              loading="lazy"
            />
          )}
        </div>
      </div>

      {/* One-liner */}
      <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-muted">
        {t(project.oneLiner)}
      </p>

      {/* My role callout */}
      <div className="mt-4 border-l-2 border-signal bg-paper/75 px-3 py-2 text-[13px] leading-[1.5]">
        <span className="mr-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wide text-signal-text">
          {t(ui.myRole)}
        </span>
        <span className="font-medium text-ink">{t(project.role)}</span>
      </div>

      {/* Highlight metric pill for flagship/applied if present */}
      {project.metrics.length > 0 && isFlagship && (
        <div
          className={`mt-4 grid grid-cols-2 gap-2 ${
            project.metrics.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
          }`}
        >
          {project.metrics.slice(0, 4).map((m, i) => (
            <div key={i} className="border border-rule bg-paper px-2.5 py-2">
              <div className="flex items-baseline justify-between gap-1">
                <div className="tnum font-mono text-sm font-semibold text-ink">{m.value}</div>
                {m.scope === 'team' && (
                  <span className="rounded-[2px] bg-tint px-1 py-0.5 font-mono text-[9.5px] font-medium text-ink-muted">
                    {t(ui.teamResult)}
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-[11px] leading-[1.3] text-ink-muted">{t(m.label)}</div>
            </div>
          ))}
        </div>
      )}

      {project.id === 'malware' && project.metrics.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {project.metrics.slice(0, 3).map((m, i) => (
            <div key={i} className="border border-rule bg-paper px-2.5 py-2">
              <div className="tnum font-mono text-sm font-semibold text-ink">{m.value}</div>
              <div className="mt-0.5 text-[10.5px] leading-[1.3] text-ink-muted">{t(m.label)}</div>
            </div>
          ))}
        </div>
      )}

      {/* Mini pipeline */}
      <div className="mt-5">
        <MiniPipeline nodes={project.pipeline} compact />
      </div>

      {/* Stack chips */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, isFlagship ? 6 : 5).map((tech) => (
          <span
            key={tech}
            className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
          >
            {tech}
          </span>
        ))}
        {project.stack.length > (isFlagship ? 6 : 5) && (
          <span className="px-1 py-0.5 font-mono text-[10.5px] text-ink-muted">
            +{project.stack.length - (isFlagship ? 6 : 5)}
          </span>
        )}
      </div>

      {/* Footer action */}
      <div className="mt-auto pt-5">
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex w-full cursor-pointer items-center justify-between border-t border-rule pt-3.5 text-[13.5px] font-semibold text-ink transition-colors hover:text-signal-text"
        >
          <span>{t(ui.viewDetails)}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  )
}

export function ProjectsSection({ onOpenProject }: Props) {
  const { t } = useLang()

  return (
    <section id="work" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-signal-text">
              {t(workSection.kicker)}
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.2] tracking-[-0.025em] text-ink">
              {t(workSection.title)}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.65] text-ink-muted">
              {t(workSection.intro)}
            </p>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-signal" />
              {t(ui.ownedLegend)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] border border-rule-strong bg-paper" />
              {t(ui.teamLegend)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rotate-45 border border-ink" />
              {t(ui.gateLegend)}
            </span>
          </div>
        </div>

        <div className="mt-12 space-y-12">
          {TIERS.map((tier, tierIdx) => {
            const items = projects.filter((p) => p.tier === tier)
            return (
              <div key={tier}>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-2.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-signal-text">
                      0{tierIdx + 1}
                    </span>
                    <h3 className="text-base font-bold tracking-tight text-ink">
                      {t(workSection.tiers[tier])}
                    </h3>
                  </div>
                  <p className="text-[13px] text-ink-muted">{t(workSection.tierNotes[tier])}</p>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  {items.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onOpen={() => onOpenProject(project.id)}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
