import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { projects } from '../content/projects'
import { projectsSection, ui } from '../content/site'
import type { Category, ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'
import { ProjectCardVisual } from './ProjectCardVisual'

type Props = { onOpenProject: (id: ProjectId) => void }
type Filter = 'all' | Category

export function ProjectsSection({ onOpenProject }: Props) {
  const { t } = useLang()
  const [filter, setFilter] = useState<Filter>('all')

  const counts = {
    all: projects.length,
    ai: projects.filter((p) => p.category === 'ai').length,
    fullstack: projects.filter((p) => p.category === 'fullstack').length,
  }

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-12">
        {/* Header & clean filter tabs */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900 sm:text-[1.5rem]">
              {t(projectsSection.title)}
            </h2>
            <p className="mt-1 text-[13.5px] text-slate-500">
              {t(projectsSection.subtitle)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t(projectsSection.title)}
            className="inline-flex w-fit rounded-xl border border-slate-200 bg-slate-50 p-1"
          >
            {(['all', 'ai', 'fullstack'] as const).map((key) => {
              const active = filter === key
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t(projectsSection.filters[key])}
                  <span className={`ml-1 font-mono text-[11px] ${active ? 'text-accent-text' : 'text-slate-500'}`}>
                    ({counts[key]})
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean 2-column visual card grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <article
              key={project.id}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-300 hover:shadow-md focus-within:border-blue-300 focus-within:shadow-md"
            >
              {/* 16:10 visual thumbnail */}
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100">
                <ProjectCardVisual id={project.id} />
              </div>

              {/* Clean uncluttered body */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                {/* Meta row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        project.team.solo
                          ? 'bg-accent-soft text-accent-text'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {project.team.solo ? t(ui.solo) : t(ui.team(project.team.size))}
                    </span>
                    {project.refactorPlanned && (
                      <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-500">
                        {t(ui.refactor)}
                      </span>
                    )}
                  </div>

                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t(project.title)} — ${t(ui.viewRepo)}`}
                    className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Title (stretched button makes the entire card clickable without nesting controls) */}
                <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-accent-text sm:text-xl">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="cursor-pointer text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-accent-text"
                  >
                    {t(project.title)}
                  </button>
                </h3>

                {/* Plain-language summary (2 lines max) */}
                <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.6] text-slate-600">
                  {t(project.oneLiner)}
                </p>

                {/* Single clean highlight line */}
                <p className="mt-3.5 flex items-center gap-2 text-[13px] font-medium text-slate-800">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{t(project.cardHighlight)}</span>
                </p>

                {/* 3–4 light tech chips */}
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11.5px] font-medium text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
