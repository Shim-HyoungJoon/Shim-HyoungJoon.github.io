import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react'
import { projectById, projectOrder } from '../content/projects'
import { contact, profile, ui } from '../content/site'
import type { ProjectId, ProjectImage } from '../content/types'
import { useLang } from '../lib/i18n'
import { asset } from '../lib/url'
import { MiniPipeline } from './MiniPipeline'
import { CueCraftSchematic, OrbitA04Schematic } from './Schematics'

type Props = {
  projectId: ProjectId
  onBack: () => void
  onSelect: (id: ProjectId) => void
}

function FramedScreenshot({
  img,
  onZoom,
  priority = false,
  label,
}: {
  img: ProjectImage
  onZoom: (img: ProjectImage) => void
  priority?: boolean
  label?: string
}) {
  const { t } = useLang()

  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs">
      {/* Subtle window chrome bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
        </div>
        {label && (
          <span className="truncate font-mono text-[10.5px] font-medium text-slate-500">
            {label}
          </span>
        )}
        <button
          type="button"
          onClick={() => onZoom(img)}
          aria-label={`${t(ui.zoomImage)}: ${t(img.alt)}`}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <Maximize2 className="h-3 w-3" />
          <span className="hidden sm:inline">{t(ui.zoomImage)}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={() => onZoom(img)}
        className={`group relative block w-full cursor-zoom-in overflow-hidden bg-white text-left ${
          img.tall ? 'max-h-[520px] overflow-y-auto' : ''
        }`}
      >
        <img
          src={asset(img.src)}
          alt={t(img.alt)}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`w-full transition-transform duration-300 group-hover:scale-[1.01] ${
            img.tall
              ? 'h-auto object-cover object-top'
              : img.fit === 'contain'
                ? 'h-auto max-h-[640px] object-contain p-2'
                : 'h-auto object-contain'
          }`}
        />
      </button>

      <figcaption className="border-t border-slate-200/70 bg-slate-50 px-4 py-2.5 text-[12.5px] leading-[1.55] text-slate-600">
        {t(img.caption)}
      </figcaption>
    </figure>
  )
}

/**
 * Dedicated full-page case study view (?project=:id).
 * Real running screenshots are woven directly into the narrative sections they prove.
 */
export function ProjectDetailPage({ projectId, onBack, onSelect }: Props) {
  const { t } = useLang()
  const [lightboxImg, setLightboxImg] = useState<ProjectImage | null>(null)
  const lightboxCloseRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  const project = projectById(projectId)
  const idx = project ? projectOrder.indexOf(project.id) : -1
  const prevProject =
    idx >= 0 ? projectById(projectOrder[(idx - 1 + projectOrder.length) % projectOrder.length]) : undefined
  const nextProject =
    idx >= 0 ? projectById(projectOrder[(idx + 1) % projectOrder.length]) : undefined

  // Close lightbox on Esc, lock scroll, focus close button and restore focus on exit
  useEffect(() => {
    if (!lightboxImg) return
    prevFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => lightboxCloseRef.current?.focus(), 0)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setLightboxImg(null)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      prevFocusRef.current?.focus?.()
    }
  }, [lightboxImg])

  if (!project) return null

  const story = project.storyImages ?? []
  const builtImages = story.filter((img) => img.placement === 'built')
  const archImages = story.filter((img) => img.placement === 'architecture')
  const resultImages = story.filter((img) => img.placement === 'results')
  const hasSchematic = project.schematic === 'cuecraft-ui' || project.schematic === 'orbit-a04'

  return (
    <div className="bg-white">
      {/* Sticky sub-header utility bar */}
      <div className="sticky top-14 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-12 max-w-[1400px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t(ui.backToProjects)}</span>
          </button>

          <div className="flex items-center gap-1.5">
            {prevProject && (
              <button
                type="button"
                onClick={() => onSelect(prevProject.id)}
                title={t(prevProject.title)}
                aria-label={`${t(ui.prev)}: ${t(prevProject.title)}`}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            {nextProject && (
              <button
                type="button"
                onClick={() => onSelect(nextProject.id)}
                title={t(nextProject.title)}
                aria-label={`${t(ui.next)}: ${t(nextProject.title)}`}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent-text"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-[1400px] px-5 pb-16 pt-10 sm:px-8 sm:pt-12 lg:px-12">
        {/* Hero Header */}
        <header className="border-b border-slate-100 pb-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md px-2.5 py-0.5 text-[11.5px] font-semibold ${
                    project.team.solo
                      ? 'bg-accent-soft text-accent-text'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {project.team.solo ? t(ui.solo) : t(ui.team(project.team.size))}
                </span>
                {project.refactorPlanned && (
                  <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[11.5px] font-medium text-slate-500">
                    {t(ui.refactor)}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-3.5">
                {project.icon && project.id === 'cuecraft' && (
                  <img
                    src={asset(project.icon)}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover sm:h-14 sm:w-14"
                  />
                )}
                <h1 className="text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.03em] text-slate-900">
                  {t(project.title)}
                </h1>
              </div>

              <p className="mt-4 max-w-[60ch] text-[16.5px] leading-[1.7] text-slate-600 sm:text-[17.5px]">
                {t(project.oneLiner)}
              </p>

              <div className="mt-5 inline-flex flex-wrap items-baseline gap-2 rounded-xl bg-slate-50 px-4 py-2.5 text-[14px]">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-accent-text">
                  {t(ui.myRole)}
                </span>
                <span className="font-semibold text-slate-900">{t(project.role)}</span>
              </div>
            </div>

            {/* Right: Stack & Top Metric Summary */}
            <div className="space-y-4 lg:col-span-5">
              {project.metrics.length > 0 && (
                <div
                  className={`grid grid-cols-2 gap-3 ${
                    project.metrics.length === 3 ? 'sm:grid-cols-3' : ''
                  }`}
                >
                  {project.metrics.slice(0, 4).map((m, i) => (
                    <div
                      key={i}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-1">
                        <span className="tnum font-mono text-lg font-bold text-slate-900">
                          {m.value}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                            m.scope === 'personal'
                              ? 'bg-accent-soft text-accent-text'
                              : 'bg-slate-200/80 text-slate-600'
                          }`}
                        >
                          {m.scope === 'personal' ? t(ui.personalResult) : t(ui.teamResult)}
                        </span>
                      </div>
                      <span className="mt-1 text-[12px] leading-[1.35] text-slate-600">
                        {t(m.label)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {t(ui.sections.stack)}
                </p>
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
              </div>
            </div>
          </div>

          {/* Large Hero Real Running Screenshot */}
          {project.heroImage && (
            <div className="mt-9">
              <FramedScreenshot
                img={project.heroImage}
                onZoom={setLightboxImg}
                priority
                label={`${t(project.title)} · ${t(ui.liveCapture)}`}
              />
            </div>
          )}
        </header>

        {/* Section 01 · Problem & What I Built (woven with 'built' running screenshot) */}
        <section className="border-b border-slate-100 py-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className={builtImages.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'}>
              <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900">
                {t(ui.storySections.problemBuilt)}
              </h2>

              <div className="mt-5">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                  {t(ui.sections.problem)}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.8] text-slate-700">
                  {t(project.problem)}
                </p>
              </div>

              <div className="mt-7">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                  {t(ui.sections.built)}
                </h3>
                <ul className="mt-3 space-y-3">
                  {project.built.map((item, i) => (
                    <li key={i} className="flex gap-3 text-[14.5px] leading-[1.7] text-slate-700">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {builtImages.length > 0 && (
              <div className="space-y-5 lg:col-span-7">
                {builtImages.map((img) => (
                  <FramedScreenshot
                    key={img.src}
                    img={img}
                    onZoom={setLightboxImg}
                    label={t(ui.liveCapture)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 02 · Architecture & Guardrails (woven with Schematic / 'architecture' image) */}
        <section className="border-b border-slate-100 py-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className={archImages.length > 0 || hasSchematic ? 'lg:col-span-5' : 'lg:col-span-12'}>
              <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900">
                {t(ui.storySections.archGuardrails)}
              </h2>

              <div className="mt-5">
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
              </div>

              <p className="mt-5 text-[15px] leading-[1.8] text-slate-600">
                {t(project.architecture)}
              </p>

              <div className="mt-7">
                <h3 className="mb-3 text-[12px] font-bold uppercase tracking-[0.06em] text-accent-text">
                  {t(ui.sections.guardrails)}
                </h3>
                <ul className="space-y-2.5">
                  {project.guardrails.map((g, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[14px] leading-[1.6] text-slate-700"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                      <span>{t(g)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {(archImages.length > 0 || hasSchematic) && (
              <div className="space-y-5 lg:col-span-7">
                {project.schematic === 'cuecraft-ui' && <CueCraftSchematic />}
                {project.schematic === 'orbit-a04' && <OrbitA04Schematic />}
                {archImages.map((img) => (
                  <FramedScreenshot
                    key={img.src}
                    img={img}
                    onZoom={setLightboxImg}
                    label={t(ui.sections.architecture)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 03 · Verified Results & Evaluation Charts */}
        {(project.metrics.length > 0 || resultImages.length > 0) && (
          <section className="border-b border-slate-100 py-12">
            <h2 className="text-[1.35rem] font-bold tracking-tight text-slate-900">
              {t(ui.storySections.results)}
            </h2>

            {project.metrics.length > 0 && (
              <div
                className={`mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 ${
                  project.metrics.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                }`}
              >
                {project.metrics.map((m, i) => (
                  <div
                    key={i}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="tnum font-mono text-2xl font-bold text-slate-900">
                        {m.value}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${
                          m.scope === 'personal'
                            ? 'bg-accent-soft text-accent-text'
                            : 'bg-slate-200/80 text-slate-600'
                        }`}
                      >
                        {m.scope === 'personal' ? t(ui.personalResult) : t(ui.teamResult)}
                      </span>
                    </div>
                    <p className="mt-2 text-[13.5px] font-medium text-slate-800">{t(m.label)}</p>
                    {m.note && (
                      <p className="mt-1 font-mono text-[11px] text-slate-500">{t(m.note)}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {resultImages.length > 0 && (
              <div
                className={`mt-7 grid grid-cols-1 gap-6 ${
                  resultImages.length > 1 ? 'lg:grid-cols-2' : ''
                }`}
              >
                {resultImages.map((img) => (
                  <FramedScreenshot
                    key={img.src}
                    img={img}
                    onZoom={setLightboxImg}
                    label={t(ui.sections.results)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Bottom Prev / Next Case Study Navigation */}
        <nav
          aria-label="Case study navigation"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {prevProject && (
            <button
              type="button"
              onClick={() => onSelect(prevProject.id)}
              className="group flex cursor-pointer flex-col items-start rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-left transition-all hover:border-slate-300 hover:bg-white hover:shadow-xs"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-slate-500">
                <ChevronLeft className="h-3.5 w-3.5" />
                {t(ui.prev)}
              </span>
              <span className="mt-1.5 text-lg font-bold text-slate-900 group-hover:text-accent-text">
                {t(prevProject.title)}
              </span>
              <span className="mt-1 text-[13px] text-slate-600">{t(prevProject.tabTag)}</span>
            </button>
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelect(nextProject.id)}
              className="group flex cursor-pointer flex-col items-end rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-right transition-all hover:border-slate-300 hover:bg-white hover:shadow-xs"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-slate-500">
                {t(ui.next)}
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1.5 text-lg font-bold text-slate-900 group-hover:text-accent-text">
                {t(nextProject.title)}
              </span>
              <span className="mt-1 text-[13px] text-slate-600">{t(nextProject.tabTag)}</span>
            </button>
          )}
        </nav>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            {t(ui.backToPortfolio)}
          </button>
        </div>

        <footer className="mt-14 flex flex-col justify-between gap-2 border-t border-slate-100 pt-6 text-[12px] text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {t(profile.name)} ({t(profile.altName)}) · {profile.role}
          </p>
          <p>{t(contact.footer)}</p>
        </footer>
      </article>

      {/* Full-size Image Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={t(lightboxImg.alt)}
        >
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs"
            onClick={() => setLightboxImg(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex max-h-[92vh] max-w-[1320px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-2.5">
              <p className="truncate text-[13px] font-medium text-slate-700">
                {t(lightboxImg.caption)}
              </p>
              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={() => setLightboxImg(null)}
                aria-label={t(ui.close)}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-auto bg-slate-50 p-2 sm:p-4">
              <img
                src={asset(lightboxImg.src)}
                alt={t(lightboxImg.alt)}
                className="mx-auto h-auto max-h-[78vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
