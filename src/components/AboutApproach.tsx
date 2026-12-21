import { ArrowUpRight } from 'lucide-react'
import { about, principles, ui } from '../content/site'
import { projectById } from '../content/projects'
import type { ProjectId } from '../content/types'
import { useLang } from '../lib/i18n'

type Props = { onOpenProject: (id: ProjectId) => void }

export function AboutApproach({ onOpenProject }: Props) {
  const { t } = useLang()

  return (
    <section id="approach" className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Header + Bio */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-signal-text">
              {t(about.kicker)}
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.2] tracking-[-0.025em] text-ink">
              {t(about.title)}
            </h2>
            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-ink-muted">
              {about.bio.map((p, i) => (
                <p key={i}>{t(p)}</p>
              ))}
            </div>
          </div>

          {/* Education & Training spec sheet */}
          <div className="lg:col-span-5">
            <div className="crop-frame border border-rule-strong bg-surface p-5 sm:p-6">
              <p className="mb-4 border-b border-rule pb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                SPEC · PROFILE
              </p>
              <dl className="divide-y divide-rule">
                {about.facts.map((fact, i) => (
                  <div key={i} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[11px] font-medium text-signal-text">
                      {t(fact.label)}
                    </dt>
                    <dd className="mt-1 text-[14.5px] font-semibold leading-[1.45] text-ink">
                      {t(fact.value)}
                    </dd>
                    {fact.detail && (
                      <dd className="mt-1 text-[13px] leading-[1.5] text-ink-muted">
                        {t(fact.detail)}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* 4 AX Principles */}
        <div className="mt-14 border-t border-rule pt-10">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="text-lg font-bold tracking-tight text-ink">
              {t(about.principlesTitle)}
            </h3>
            <span className="font-mono text-[11px] text-ink-muted">P1 – P4</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {principles.map((p) => (
              <article
                key={p.id}
                className="flex flex-col justify-between border border-rule-strong bg-surface p-5"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-6 items-center rounded-[2px] bg-ink px-2 font-mono text-[11px] font-semibold text-paper">
                      {p.index}
                    </span>
                    <h4 className="text-[16.5px] font-bold tracking-tight text-ink">
                      {t(p.title)}
                    </h4>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-muted">
                    {t(p.body)}
                  </p>
                </div>

                <div className="mt-5 border-t border-rule pt-3.5">
                  <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
                    {t(ui.evidence)}
                  </p>
                  <ul className="space-y-2">
                    {p.evidence.map((ev, i) => {
                      const proj = projectById(ev.project)
                      return (
                        <li key={i} className="text-[13px] leading-[1.5]">
                          <button
                            type="button"
                            onClick={() => onOpenProject(ev.project)}
                            className="group inline-flex cursor-pointer items-center gap-1 font-mono text-[11.5px] font-semibold text-signal-text underline decoration-signal/40 underline-offset-2 transition-colors hover:decoration-signal-text"
                          >
                            {proj ? t(proj.title) : ev.project}
                            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </button>
                          <span className="ml-2 text-ink-muted">{t(ev.text)}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
