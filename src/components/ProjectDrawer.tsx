import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, ShieldCheck, X } from 'lucide-react'
import { projectById, projectOrder } from '../content/projects'
import { ui } from '../content/site'
import type { ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { MiniPipeline } from './MiniPipeline'
import { CueCraftSchematic, OrbitA04Schematic } from './Schematics'

type Props = {
  projectId: ProjectId | null
  onClose: () => void
  onSelect: (id: ProjectId) => void
}

export function ProjectDrawer({ projectId, onClose, onSelect }: Props) {
  const { t } = useLang()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  const project = projectById(projectId)
  const isOpen = Boolean(project)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const idx = project ? projectOrder.indexOf(project.id) : -1
  const prevId = idx >= 0 ? projectOrder[(idx - 1 + projectOrder.length) % projectOrder.length] : null
  const nextId = idx >= 0 ? projectOrder[(idx + 1) % projectOrder.length] : null

  useEffect(() => {
    if (!isOpen) return
    prevFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 0)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
      prevFocusRef.current?.focus?.()
    }
  }, [isOpen])

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 })
  }, [projectId])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <div
        className="drawer-backdrop fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="drawer-panel relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl"
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-5 py-3.5 backdrop-blur-sm sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md px-2.5 py-0.5 text-[11px] font-semibold ${
                project.team.solo
                  ? 'bg-accent-soft text-accent-text'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {project.team.solo ? t(ui.solo) : t(ui.team(project.team.size))}
            </span>
            {project.refactorPlanned && (
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                {t(ui.refactor)}
              </span>
            )}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t(ui.close)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 px-5 py-7 sm:px-7 sm:py-8">
          <header className="border-b border-slate-100 pb-6">
            <div className="flex items-start gap-3.5">
              {project.icon && project.id === 'cuecraft' && (
                <img
                  src={asset(project.icon)}
                  alt=""
                  className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover"
                />
              )}
              <div className="min-w-0">
                <h2
                  id="drawer-title"
                  className="text-[clamp(1.5rem,3vw,2rem)] font-bold leading-[1.2] tracking-[-0.025em] text-slate-900"
                >
                  {t(project.title)}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.65] text-slate-600">
                  {t(project.oneLiner)}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="rounded-lg bg-slate-50 px-3.5 py-2 text-[13.5px]">
                <span className="mr-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-accent-text">
                  {t(ui.myRole)}
                </span>
                <span className="font-semibold text-slate-900">{t(project.role)}</span>
              </div>
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-text"
              >
                {t(ui.viewRepo)}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </header>

          <div className="mt-7 space-y-8">
            <section>
              <h3 className="mb-2 text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                {t(ui.sections.problem)}
              </h3>
              <p className="text-[15px] leading-[1.75] text-slate-700">{t(project.problem)}</p>
            </section>

            <section>
              <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                {t(ui.sections.built)}
              </h3>
              <ul className="space-y-2.5">
                {project.built.map((item, i) => (
                  <li key={i} className="flex gap-3 text-[14.5px] leading-[1.65] text-slate-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                {t(ui.sections.architecture)}
              </h3>
              <MiniPipeline nodes={project.pipeline} />
              <div className="mt-2 flex flex-wrap items-center gap-3 text-[11.5px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-accent-text" />
                  {t(ui.ownedLegend)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-slate-300 bg-white" />
                  {t(ui.teamLegend)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rotate-45 border border-slate-500" />
                  {t(ui.gateLegend)}
                </span>
              </div>
              <p className="mt-4 text-[14.5px] leading-[1.75] text-slate-600">
                {t(project.architecture)}
              </p>

              {project.schematic === 'cuecraft-ui' && (
                <div className="mt-4">
                  <CueCraftSchematic />
                </div>
              )}
              {project.schematic === 'orbit-a04' && (
                <div className="mt-4">
                  <OrbitA04Schematic />
                </div>
              )}
            </section>

            <section>
              <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                {t(ui.sections.guardrails)}
              </h3>
              <ul className="space-y-2">
                {project.guardrails.map((g, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[14px] leading-[1.6] text-slate-700"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                    <span>{t(g)}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.metrics.length > 0 && (
              <section>
                <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                  {t(ui.sections.results)}
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.metrics.map((m, i) => (
                    <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="tnum font-mono text-xl font-bold text-slate-900">
                          {m.value}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${
                            m.scope === 'personal'
                              ? 'bg-accent-soft text-accent-text'
                              : 'bg-slate-200/70 text-slate-600'
                          }`}
                        >
                          {m.scope === 'personal' ? t(ui.personalResult) : t(ui.teamResult)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13px] font-medium text-slate-800">{t(m.label)}</p>
                      {m.note && (
                        <p className="mt-1 font-mono text-[11px] text-slate-500">{t(m.note)}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {project.images.length > 0 && (
              <section>
                <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                  {t(ui.sections.gallery)}
                </h3>
                <div className="space-y-4">
                  {project.images.map((img) => (
                    <figure
                      key={img.src}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2.5"
                    >
                      <div
                        className={`overflow-hidden rounded-lg bg-white ${
                          img.tall ? 'max-h-[440px] overflow-y-auto border border-slate-200' : ''
                        }`}
                      >
                        <img
                          src={asset(img.src)}
                          alt={t(img.alt)}
                          loading="lazy"
                          decoding="async"
                          className={`w-full ${
                            img.tall
                              ? 'h-auto object-cover object-top'
                              : img.fit === 'contain'
                                ? 'h-auto object-contain p-1'
                                : 'h-auto max-h-[420px] object-cover'
                          }`}
                        />
                      </div>
                      <figcaption className="mt-2 px-1 text-[12.5px] leading-[1.55] text-slate-500">
                        {t(img.caption)}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                {t(ui.sections.stack)}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-[12px] font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Prev / Next footer */}
        <div className="sticky bottom-0 flex items-center justify-between gap-2 border-t border-slate-100 bg-white/95 px-5 py-3 backdrop-blur-sm sm:px-7">
          {prevId && (
            <button
              type="button"
              onClick={() => onSelect(prevId)}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-accent-text"
            >
              <ChevronLeft className="h-4 w-4" />
              {t(ui.prev)}
            </button>
          )}
          {nextId && (
            <button
              type="button"
              onClick={() => onSelect(nextId)}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-accent-text"
            >
              {t(ui.next)}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
